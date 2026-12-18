// Contact form backend: checks the Cloudflare Turnstile token, then emails the message through Resend.
// Mirrors app/api/contact/route.ts of the portfolio (nahiyan.de).

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonError(message: string, status: number) {
  return Response.json({ message }, { status });
}

function field(payload: Record<string, unknown>, key: string) {
  const value = payload[key];
  return typeof value === "string" ? value.trim() : "";
}

async function verifyTurnstile(token: string, secret: string) {
  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token }),
      },
    );
    if (!response.ok) return "unavailable";
    const result = (await response.json()) as { success?: unknown };
    return result.success === true ? "valid" : "invalid";
  } catch {
    return "unavailable";
  }
}

export default async function handler(request: Request) {
  if (request.method !== "POST") return jsonError("Method not allowed.", 405);

  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return jsonError("Invalid request.", 400);
  }
  if (!payload || typeof payload !== "object") return jsonError("Invalid request.", 400);

  const name = field(payload, "name");
  const email = field(payload, "email");
  const message = field(payload, "message");
  const turnstileToken = field(payload, "turnstileToken");

  if (!name || name.length > 100) return jsonError("Please enter your name.", 400);
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return jsonError("Please enter a valid email address.", 400);
  }
  if (message.length < 10 || message.length > 5000) {
    return jsonError("Please write between 10 and 5000 characters.", 400);
  }
  if (!turnstileToken) return jsonError("Please complete the verification.", 400);

  const { RESEND_API_KEY, CONTACT_EMAIL, RESEND_FROM_EMAIL, TURNSTILE_SECRET_KEY } = process.env;
  if (!RESEND_API_KEY || !CONTACT_EMAIL || !RESEND_FROM_EMAIL || !TURNSTILE_SECRET_KEY) {
    return jsonError("Contact service is not configured.", 503);
  }

  const verification = await verifyTurnstile(turnstileToken, TURNSTILE_SECRET_KEY);
  if (verification === "unavailable") {
    return jsonError("Verification service is unavailable. Please try again.", 502);
  }
  if (verification !== "valid") return jsonError("Verification failed. Please try again.", 400);

  // Plain text only, so nothing the sender types is rendered as HTML.
  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: RESEND_FROM_EMAIL,
      to: [CONTACT_EMAIL],
      reply_to: email,
      subject: `Console Table Printer docs contact: ${name.replace(/\s+/g, " ")}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}\n\nReply to this email to answer the sender.`,
    }),
  });
  if (!resendResponse.ok) return jsonError("Message delivery failed. Please try again later.", 502);

  return Response.json({ message: "Message sent." });
}

export const config = { path: "/api/contact", method: "POST" };
