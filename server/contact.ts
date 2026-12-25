import "server-only";
import { EMAIL } from "@/app/data/site";
import { sendEmail } from "./resend";

/**
 * Sender for contact-form emails. onboarding@resend.dev is Resend's test sender:
 * it only delivers to the email on your Resend account. Once you verify a domain
 * in Resend, change this to an address on it (e.g. "Portfolio <contact@yourdomain.com>").
 */
const FROM = "Portfolio Contact <onboarding@resend.dev>";

const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactMessage = { name: string; email: string; subject: string; message: string };

/** Checks an untrusted request body. Returns the cleaned message, or an error to show the visitor. */
export function parseContactMessage(
  body: unknown,
): { ok: true; value: ContactMessage } | { ok: false; error: string } {
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: "Invalid request." };
  }
  const { name, email, subject, message } = body as Record<string, unknown>;
  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
    return { ok: false, error: "Name, email and message are required." };
  }

  // Subject is optional; anything other than a string is treated as missing.
  const value = {
    name: name.trim(),
    email: email.trim(),
    subject: typeof subject === "string" ? subject.trim() : "",
    message: message.trim(),
  };
  if (!value.name || !value.email || !value.message) {
    return { ok: false, error: "Name, email and message are required." };
  }
  if (
    value.name.length > LIMITS.name ||
    value.subject.length > LIMITS.subject ||
    value.message.length > LIMITS.message
  ) {
    return { ok: false, error: "Your name, subject or message is too long." };
  }
  if (value.email.length > LIMITS.email || !EMAIL_PATTERN.test(value.email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  return { ok: true, value };
}

/** Emails a contact-form message to the site owner, with Reply-To set to the visitor. */
export function sendContactMessage({ name, email, subject, message }: ContactMessage) {
  return sendEmail({
    from: FROM,
    to: EMAIL,
    replyTo: email,
    subject: subject || `New message from ${name}`,
    text: `From: ${name} <${email}>\n\n${message}`,
    html: `<p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
  });
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
