import { parseContactMessage, sendContactMessage } from "@/server/contact";

/**
 * POST /api/contact with JSON { name, email, subject?, message }.
 * Responds 200 { id } when sent, 400 { error } for bad input, 502 { error } if Resend fails.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = parseContactMessage(body);
  if (!parsed.ok) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  const result = await sendContactMessage(parsed.value);
  if (!result.ok) {
    console.error("[contact]", result.error);
    return Response.json(
      { error: "Your message couldn't be sent. Please try again or email me directly." },
      { status: 502 },
    );
  }

  return Response.json({ id: result.id });
}
