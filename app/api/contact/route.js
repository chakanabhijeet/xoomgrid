import { NextResponse } from "next/server";
import { Resend } from "resend";
import { buildEnquiryEmail, buildEnquiryText } from "@/lib/emailTemplate";
import {
  MAX_COMPANY,
  MAX_EMAIL,
  MAX_MSG,
  MAX_NAME,
  MAX_PHONE,
  validateContactForm,
} from "@/lib/contactValidation";

// Resend's built-in test sender. Works without a domain, but only delivers
// to the email address you signed up to Resend with.
const FROM = "XoomGrid Website <onboarding@resend.dev>";

const isDev = process.env.NODE_ENV !== "production";

/* ---------- Simple rate limit (5 requests / 10 min / IP, production only) ---------- */
const hits = new Map();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;

function rateLimited(ip) {
  if (isDev) return false;
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

/* ---------- Helpers ---------- */
const oneLine = (s = "") => String(s).replace(/[\r\n]+/g, " ").trim();

function getConfig() {
  const apiKey = (process.env.RESEND_API_KEY || "").trim();
  const to = (process.env.CONTACT_TO_EMAIL || "").trim();
  return { apiKey, to };
}

/* ---------- DEV ONLY: open http://localhost:3000/api/contact in your browser
   to send a sample enquiry email and see exactly what Resend says ---------- */
export async function GET() {
  if (!isDev) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const { apiKey, to } = getConfig();
  const problems = [];
  if (!apiKey) problems.push("RESEND_API_KEY is missing in .env.local");
  if (!to) problems.push("CONTACT_TO_EMAIL is missing in .env.local");
  if (problems.length) {
    return NextResponse.json({ ok: false, problems });
  }

  const sample = {
    name: "Rahul Sharma",
    email: "rahul@example.com",
    phone: "+91 98765 43210",
    company: "Sharma Engineering",
    services: ["Industrial IoT", "Custom Software", "UI/UX Design"],
    budget: "₹1L – ₹5L",
    timeline: "As soon as possible",
    message:
      "We run a small manufacturing unit and want to monitor machine uptime and production count on a live dashboard.\n\nCan you also build a mobile view for the supervisors?",
  };

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from: FROM,
    to: [to],
    subject: "🔔 New enquiry: Sample Client — Industrial IoT",
    html: buildEnquiryEmail(sample),
    text: buildEnquiryText(sample),
  });

  if (error) {
    return NextResponse.json({
      ok: false,
      sentTo: to,
      resendError: error,
      hint:
        "With onboarding@resend.dev, CONTACT_TO_EMAIL must be the email you signed up to Resend with.",
    });
  }

  return NextResponse.json({
    ok: true,
    sentTo: to,
    emailId: data?.id,
    note: "Sent. Check inbox and spam, and Resend dashboard → Emails.",
  });
}

/* ---------- Contact form submit ---------- */
export async function POST(request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

    if (rateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot: bots fill this hidden field. Pretend success, send nothing.
    if (body.website) return NextResponse.json({ ok: true });

    const name = oneLine(body.name).slice(0, MAX_NAME);
    const email = oneLine(body.email).slice(0, MAX_EMAIL);
    const phone = oneLine(body.phone).slice(0, MAX_PHONE);
    const company = oneLine(body.company).slice(0, MAX_COMPANY);
    const budget = oneLine(body.budget).slice(0, 60);
    const timeline = oneLine(body.timeline).slice(0, 60);
    const message = String(body.message || "").trim().slice(0, MAX_MSG);
    const services = Array.isArray(body.services)
      ? body.services.map((s) => oneLine(s).slice(0, 60)).slice(0, 12)
      : [];

    const validationErrors = validateContactForm(
      { name, email, phone, company, budget, timeline, message },
      services
    );
    if (Object.keys(validationErrors).length) {
      const firstError = Object.values(validationErrors)[0];
      return NextResponse.json(
        { error: firstError, errors: validationErrors },
        { status: 400 }
      );
    }

    const { apiKey, to } = getConfig();
    if (!apiKey || !to) {
      console.error(
        "[contact] Missing RESEND_API_KEY or CONTACT_TO_EMAIL in .env.local (restart the server after editing it)"
      );
      return NextResponse.json(
        { error: "Email service is not configured yet." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const payload = { name, email, phone, company, services, budget, timeline, message };

    const { data, error } = await resend.emails.send({
      from: FROM,
      to: [to],
      replyTo: email,
      subject: `🔔 New enquiry: ${name} — ${services[0] || "General"}`,
      html: buildEnquiryEmail(payload),
      text: buildEnquiryText(payload),
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      return NextResponse.json(
        {
          error: isDev
            ? `Resend: ${error.message || "send failed"}`
            : "We could not send your message. Please try again or email us directly.",
        },
        { status: 502 }
      );
    }

    console.log("[contact] Email sent, id:", data?.id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}