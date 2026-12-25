import "server-only";
import axios, { isAxiosError } from "axios";

/**
 * Minimal Resend client over its REST API (https://resend.com/docs/api-reference).
 * Reads RESEND_API_KEY from the server environment; never import this from a
 * Client Component (the `server-only` import above makes that a build error).
 */
const resend = axios.create({
  baseURL: "https://api.resend.com",
  timeout: 10_000,
  headers: { "Content-Type": "application/json" },
});

export type SendEmailInput = {
  from: string;
  to: string | string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
  /** Resend drops a repeat send with the same key within 24 hours. */
  idempotencyKey?: string;
};

export type SendEmailResult = { ok: true; id: string } | { ok: false; error: string };

export async function sendEmail({
  replyTo,
  idempotencyKey,
  ...email
}: SendEmailInput): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { ok: false, error: "RESEND_API_KEY is not set" };
  }

  try {
    const { data } = await resend.post<{ id: string }>(
      "/emails",
      // The REST API uses snake_case field names.
      { ...email, reply_to: replyTo },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          ...(idempotencyKey && { "Idempotency-Key": idempotencyKey }),
        },
      },
    );
    return { ok: true, id: data.id };
  } catch (err) {
    if (isAxiosError(err)) {
      const message = err.response?.data?.message ?? err.message;
      return { ok: false, error: `Resend ${err.response?.status ?? "request"} error: ${message}` };
    }
    return { ok: false, error: String(err) };
  }
}
