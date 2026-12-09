import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { buildSystemPrompt } from "@/lib/chatbotKnowledge";

const isDev = process.env.NODE_ENV !== "production";

/* Model names change often. We try these in order until one works. */
const MODELS = [
  ...new Set(
    [process.env.GEMINI_MODEL, "gemini-flash-latest", "gemini-2.5-flash"]
      .map((m) => (m || "").trim())
      .filter(Boolean)
  ),
];

const MAX_MESSAGES = 12;
const MAX_CHARS = 1000;

/* ---------- Rate limit: 20 requests / 10 min / IP (production only) ---------- */
const hits = new Map();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 20;

function rateLimited(ip) {
  if (isDev) return false;
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

let cachedPrompt = null;
const getPrompt = () => (cachedPrompt ??= buildSystemPrompt());

function getAI() {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

function friendlyError(err) {
  const msg = String(err?.message || err || "");
  if (/429|quota|rate|RESOURCE_EXHAUSTED/i.test(msg))
    return "The assistant is very busy right now. Please try again in a minute, or use the contact form.";
  if (/API key|API_KEY|permission|403|401/i.test(msg))
    return "The assistant is not set up correctly yet. Please use the contact form for now.";
  return "The assistant is unavailable at the moment. Please try again, or use the contact form.";
}

/* Try each model until one starts streaming */
async function startStream(ai, contents) {
  let lastError;
  for (const model of MODELS) {
    try {
      const stream = await ai.models.generateContentStream({
        model,
        contents,
        config: {
          systemInstruction: getPrompt(),
          temperature: 0.5,
          maxOutputTokens: 1500,
        },
      });
      const it = stream[Symbol.asyncIterator]();
      const first = await it.next();
      return { it, first, model };
    } catch (e) {
      lastError = e;
      console.error(`[chat] model "${model}" failed:`, e?.message || e);
    }
  }
  throw lastError || new Error("No model available");
}

/* ---------- DEV ONLY: open http://localhost:3000/api/chat to test key + model ---------- */
export async function GET() {
  if (!isDev) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const ai = getAI();
  if (!ai) {
    return NextResponse.json({
      ok: false,
      problem: "GEMINI_API_KEY is missing in .env.local (restart the server after editing it)",
    });
  }

  const results = [];
  for (const model of MODELS) {
    try {
      const r = await ai.models.generateContent({
        model,
        contents: "Reply with the single word: OK",
      });
      results.push({ model, ok: true, reply: r.text });
      return NextResponse.json({ ok: true, workingModel: model, tried: results });
    } catch (e) {
      results.push({ model, ok: false, error: String(e?.message || e).slice(0, 300) });
    }
  }
  return NextResponse.json({ ok: false, tried: results });
}

/* ---------- Chat ---------- */
export async function POST(request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

    if (rateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const ai = getAI();
    if (!ai) {
      console.error("[chat] GEMINI_API_KEY is missing");
      return NextResponse.json(
        { error: "The assistant is not set up yet. Please use the contact form." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const incoming = Array.isArray(body.messages) ? body.messages : [];

    // Clean and limit the history
    let cleaned = incoming
      .filter(
        (m) =>
          m &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim()
      )
      .map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        content: m.content.trim().slice(0, MAX_CHARS),
      }))
      .slice(-MAX_MESSAGES);

    // Gemini conversations must start with a user message
    while (cleaned.length && cleaned[0].role !== "user") cleaned.shift();

    if (!cleaned.length || cleaned[cleaned.length - 1].role !== "user") {
      return NextResponse.json({ error: "Please type a message." }, { status: 400 });
    }

    const contents = cleaned.map((m) => ({
      role: m.role,
      parts: [{ text: m.content }],
    }));

    const { it, first, model } = await startStream(ai, contents);
    console.log("[chat] streaming with model:", model);

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          if (!first.done && first.value?.text) {
            controller.enqueue(encoder.encode(first.value.text));
          }
          if (!first.done) {
            while (true) {
              const { value, done } = await it.next();
              if (done) break;
              if (value?.text) controller.enqueue(encoder.encode(value.text));
            }
          }
        } catch (e) {
          console.error("[chat] stream error:", e?.message || e);
          controller.enqueue(encoder.encode("\n\n[[ERROR]]"));
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (err) {
    console.error("[chat] Error:", err?.message || err);
    return NextResponse.json({ error: friendlyError(err) }, { status: 502 });
  }
}