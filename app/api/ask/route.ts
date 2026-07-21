import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT } from "@/lib/prompt";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Haiku 4.5 — fast and cost-effective, a good fit for a public FAQ bot.
// Override with ASK_MODEL (e.g. claude-sonnet-5) for more capable answers —
// recommended here, since the whole audience is a handful of recruiters.
// Honor an ASK_MODEL override only when it's a real model id. This guards
// against a misconfigured env var (e.g. an API key mistakenly stored in
// ASK_MODEL) reaching the `model` field and 404ing every request.
const ENV_MODEL = process.env.ASK_MODEL?.trim();
const MODEL =
  ENV_MODEL && ENV_MODEL.startsWith("claude-") ? ENV_MODEL : "claude-haiku-4-5";
const MAX_MESSAGES = 12;
const MAX_CHARS = 2000;

type Msg = { role: "user" | "assistant"; content: string };

// Best-effort in-memory rate limit. Resets per serverless instance — a cheap
// guardrail against casual abuse, not a hard quota.
const hits = new Map<string, { count: number; reset: number }>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const limit = 15;
  const rec = hits.get(ip);
  if (!rec || now > rec.reset) {
    hits.set(ip, { count: 1, reset: now + windowMs });
    return false;
  }
  rec.count += 1;
  return rec.count > limit;
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response(
      "The assistant isn't wired up yet. Reach Gaby directly at gabrielbendersky82@gmail.com.",
      { status: 503 }
    );
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "anon";
  if (rateLimited(ip)) {
    return new Response("Whoa — too many questions at once. Give it a minute?", {
      status: 429,
    });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new Response("Bad request.", { status: 400 });
  }

  const raw = (body as { messages?: unknown })?.messages;
  const messages: Msg[] = (Array.isArray(raw) ? raw : [])
    .filter(
      (m): m is Msg =>
        !!m &&
        ((m as Msg).role === "user" || (m as Msg).role === "assistant") &&
        typeof (m as Msg).content === "string" &&
        (m as Msg).content.trim().length > 0
    )
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return new Response("Ask me something about Gaby's fit for Riskified.", {
      status: 400,
    });
  }

  const client = new Anthropic();
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const s = client.messages.stream({
          model: MODEL,
          max_tokens: 800,
          system: SYSTEM_PROMPT,
          messages,
        });
        s.on("text", (text) => controller.enqueue(encoder.encode(text)));
        await s.finalMessage();
      } catch (err) {
        // Surface the real cause in server logs; the user still gets a friendly message.
        console.error("ask route error:", err);
        controller.enqueue(
          encoder.encode(
            "\n\nSomething went wrong on my end — try again, or just email Gaby at gabrielbendersky82@gmail.com."
          )
        );
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
