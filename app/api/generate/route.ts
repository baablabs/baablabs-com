import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Proxy to the inference server. Wire INFERENCE_URL up post-launch — until then
// the route returns a 503 so the playground UI surfaces a friendly message.
const INFERENCE_URL = process.env.INFERENCE_URL;
const INFERENCE_KEY = process.env.INFERENCE_KEY;

const MAX_PROMPT_CHARS = 8000;
const MAX_TOKENS = 256;

export async function POST(req: Request) {
  let body: { prompt?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const prompt = typeof body.prompt === "string" ? body.prompt : "";
  if (!prompt.trim()) {
    return NextResponse.json({ error: "Prompt is empty" }, { status: 400 });
  }
  if (prompt.length > MAX_PROMPT_CHARS) {
    return NextResponse.json(
      { error: `Prompt is too long. Max ${MAX_PROMPT_CHARS} chars.` },
      { status: 413 },
    );
  }

  if (!INFERENCE_URL) {
    return NextResponse.json(
      {
        error:
          "Inference backend not configured yet. The playground UI is live; we're connecting the model server next.",
      },
      { status: 503 },
    );
  }

  try {
    const upstream = await fetch(INFERENCE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(INFERENCE_KEY ? { Authorization: `Bearer ${INFERENCE_KEY}` } : {}),
      },
      body: JSON.stringify({
        prompt,
        max_tokens: MAX_TOKENS,
        temperature: 0.2,
        top_k: 40,
        stop: ["\n\n\n"],
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: `Upstream model error (${upstream.status})` },
        { status: 502 },
      );
    }

    const data = (await upstream.json()) as { completion?: string };
    return NextResponse.json({ completion: data.completion ?? "" });
  } catch {
    return NextResponse.json(
      { error: "Upstream not reachable. Try again in a moment." },
      { status: 502 },
    );
  }
}
