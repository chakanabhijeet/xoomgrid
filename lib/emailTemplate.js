const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function whatsappLink(phone) {
  let digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 10) digits = "91" + digits; // assume India
  return `https://wa.me/${digits}`;
}

function button(href, label, bg, color = "#ffffff", border = bg) {
  return `
    <td style="padding:0 8px 8px 0">
      <a href="${href}" target="_blank"
         style="display:inline-block;padding:11px 20px;background:${bg};color:${color};
                border:1px solid ${border};border-radius:8px;font-size:13px;font-weight:700;
                text-decoration:none;font-family:Arial,Helvetica,sans-serif">
        ${label}
      </a>
    </td>`;
}

function infoCard(label, value, accent = "#dc2626") {
  return `
    <td width="50%" valign="top" style="padding:0 6px">
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid ${accent};
                  border-radius:10px;padding:14px 16px">
        <div style="font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#64748b;font-weight:700">${label}</div>
        <div style="margin-top:6px;font-size:15px;font-weight:700;color:#0f172a">${value}</div>
      </div>
    </td>`;
}

function detailRow(label, value) {
  return `
    <tr>
      <td style="padding:12px 0;border-bottom:1px solid #eef2f7;font-size:13px;color:#64748b;width:110px;vertical-align:top">${label}</td>
      <td style="padding:12px 0;border-bottom:1px solid #eef2f7;font-size:14px;color:#0f172a;font-weight:600">${value}</td>
    </tr>`;
}

export function buildEnquiryEmail({
  name,
  email,
  phone,
  company,
  services = [],
  budget,
  timeline,
  message,
}) {
  const initial = esc((name || "?").trim().charAt(0).toUpperCase());
  const urgent = timeline === "As soon as possible";
  const received = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const preheader = `${name} · ${services.join(", ") || "General enquiry"} · ${budget || "Budget not set"}`;

  const subjectRe = encodeURIComponent(`Re: Your enquiry to XoomGrid`);
  const wa = whatsappLink(phone);

  const chips = services.length
    ? services
        .map(
          (s) =>
            `<span style="display:inline-block;margin:0 6px 6px 0;padding:6px 12px;background:#fef2f2;color:#b91c1c;border:1px solid #fecaca;border-radius:999px;font-size:12px;font-weight:700">${esc(s)}</span>`
        )
        .join("")
    : `<span style="font-size:13px;color:#94a3b8">No specific service selected</span>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="color-scheme" content="light only" />
  <title>New enquiry</title>
</head>
<body style="margin:0;padding:0;background:#eef2f7;font-family:Arial,Helvetica,sans-serif">

  <!-- Preheader (inbox preview text) -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">
    ${esc(preheader)}
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef2f7;padding:28px 12px">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px">

          <!-- HEADER -->
          <tr>
            <td bgcolor="#0f172a"
                style="background:#0f172a;background-image:linear-gradient(135deg,#0f172a 0%,#991b1b 100%);
                       border-radius:18px 18px 0 0;padding:30px 32px">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="font-size:20px;font-weight:800;color:#ffffff;letter-spacing:.5px">
                    XOOM<span style="color:#f87171">GRID</span>
                  </td>
                  <td align="right">
                    <span style="display:inline-block;padding:6px 12px;background:rgba(255,255,255,.16);border-radius:999px;font-size:11px;font-weight:700;color:#ffffff;letter-spacing:1px">
                      NEW ENQUIRY
                    </span>
                  </td>
                </tr>
              </table>
              <h1 style="margin:22px 0 4px;font-size:26px;line-height:1.25;color:#ffffff">
                You have a new project enquiry 🎉
              </h1>
              <p style="margin:0;font-size:13px;color:#fecaca">Received ${esc(received)} (IST) via the website contact form</p>
            </td>
          </tr>

          <!-- BODY -->
          <tr>
            <td style="background:#ffffff;padding:30px 32px;border-left:1px solid #e2e8f0;border-right:1px solid #e2e8f0">

              <!-- Sender card -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td width="64" valign="top">
                    <div style="width:56px;height:56px;line-height:56px;border-radius:50%;background:#dc2626;color:#ffffff;text-align:center;font-size:24px;font-weight:800">
                      ${initial}
                    </div>
                  </td>
                  <td valign="middle">
                    <div style="font-size:20px;font-weight:800;color:#0f172a">${esc(name)}</div>
                    <div style="margin-top:2px;font-size:14px;color:#64748b">
                      ${company ? `${esc(company)} · ` : ""}<a href="mailto:${esc(email)}" style="color:#dc2626;text-decoration:none">${esc(email)}</a>
                    </div>
                  </td>
                  ${
                    urgent
                      ? `<td align="right" valign="top">
                           <span style="display:inline-block;padding:6px 12px;background:#fff1f2;color:#be123c;border:1px solid #fecdd3;border-radius:999px;font-size:11px;font-weight:800">⚡ URGENT</span>
                         </td>`
                      : ""
                  }
                </tr>
              </table>

              <!-- Action buttons -->
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:22px">
                <tr>
                  ${button(`mailto:${esc(email)}?subject=${subjectRe}`, "✉️ Reply by email", "#dc2626")}
                  ${phone ? button(`tel:${esc(phone.replace(/[^\d+]/g, ""))}`, "📞 Call", "#ffffff", "#dc2626", "#fecaca") : ""}
                  ${wa ? button(wa, "💬 WhatsApp", "#16a34a") : ""}
                </tr>
              </table>

              <!-- Budget + Timeline -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:18px -6px 0;width:calc(100% + 12px)">
                <tr>
                  ${infoCard("Budget", esc(budget) || "Not specified", "#dc2626")}
                  ${infoCard("Timeline", esc(timeline) || "Not specified", urgent ? "#e11d48" : "#0f172a")}
                </tr>
              </table>

              <!-- Services -->
              <div style="margin-top:28px;font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#64748b;font-weight:700">
                Services requested
              </div>
              <div style="margin-top:10px">${chips}</div>

              <!-- Contact details -->
              <div style="margin-top:26px;font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#64748b;font-weight:700">
                Contact details
              </div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:4px">
                ${detailRow("Name", esc(name))}
                ${detailRow("Email", `<a href="mailto:${esc(email)}" style="color:#dc2626;text-decoration:none">${esc(email)}</a>`)}
                ${detailRow("Phone", phone ? `<a href="tel:${esc(phone.replace(/[^\d+]/g, ""))}" style="color:#dc2626;text-decoration:none">${esc(phone)}</a>` : "—")}
                ${detailRow("Company", esc(company) || "—")}
              </table>

              <!-- Message -->
              <div style="margin-top:28px;font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#64748b;font-weight:700">
                Project details
              </div>
              <div style="margin-top:10px;padding:18px 20px;background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #dc2626;border-radius:10px;font-size:15px;line-height:1.7;color:#1e293b;white-space:pre-wrap">${esc(message)}</div>

              <p style="margin:24px 0 0;font-size:13px;color:#64748b;line-height:1.6">
                💡 <strong>Tip:</strong> hit <em>Reply</em> on this email to answer ${esc(name)} directly. Their address is already set as the reply-to.
              </p>
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="background:#0f172a;border-radius:0 0 18px 18px;padding:22px 32px;text-align:center">
              <div style="font-size:13px;font-weight:700;color:#ffffff">XoomGrid</div>
              <div style="margin-top:4px;font-size:12px;color:#94a3b8">
                Connecting dots, creating values &nbsp;|&nbsp; IoT · Software · Web · Design &nbsp;|&nbsp; Pune, India
              </div>
              <div style="margin-top:10px;font-size:11px;color:#64748b">
                This is an automated notification from your website contact form.
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildEnquiryText({
  name,
  email,
  phone,
  company,
  services = [],
  budget,
  timeline,
  message,
}) {
  return [
    "NEW ENQUIRY - XOOMGRID",
    "=======================",
    `Name:     ${name}`,
    `Email:    ${email}`,
    `Phone:    ${phone || "-"}`,
    `Company:  ${company || "-"}`,
    `Services: ${services.join(", ") || "-"}`,
    `Budget:   ${budget || "-"}`,
    `Timeline: ${timeline || "-"}`,
    "",
    "PROJECT DETAILS",
    "---------------",
    message,
    "",
    "Reply to this email to answer the sender directly.",
  ].join("\n");
}