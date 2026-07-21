"use client";

import { useRef, useState } from "react";
import { content } from "@/data/content";

type Msg = { role: "user" | "assistant"; content: string };

export default function AskEngine() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const logRef = useRef<HTMLDivElement | null>(null);

  async function ask(raw?: string) {
    const q = (raw ?? input).trim();
    if (!q || busy) return;
    setInput("");

    const history = [...messages, { role: "user", content: q } as Msg];
    setMessages([...history, { role: "assistant", content: "" }]);
    setBusy(true);

    const setLast = (content: string) =>
      setMessages((m) => {
        const c = [...m];
        c[c.length - 1] = { role: "assistant", content };
        return c;
      });

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });

      if (!res.ok || !res.body) {
        const txt = await res.text().catch(() => "");
        setLast(txt || `Something went wrong — email Gaby at ${content.email}.`);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setLast(acc);
        requestAnimationFrame(() => {
          if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
        });
      }
    } catch {
      setLast("Network hiccup — try again in a moment.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-3xl border border-line bg-surface p-3">
      {messages.length > 0 && (
        <div
          ref={logRef}
          className="max-h-80 overflow-y-auto px-3 pb-1 pt-3"
          aria-live="polite"
        >
          {messages.map((m, i) => (
            <div key={i} className="mb-5 last:mb-2">
              <p className="text-xs font-medium uppercase tracking-wider text-faint">
                {m.role === "user" ? "You" : "Gaby"}
              </p>
              <p className="mt-1.5 whitespace-pre-wrap font-light leading-relaxed text-fg">
                {m.content ||
                  (busy && i === messages.length - 1 ? (
                    <span className="inline-flex gap-1 align-middle">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted [animation-delay:150ms]" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted [animation-delay:300ms]" />
                    </span>
                  ) : (
                    ""
                  ))}
              </p>
            </div>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask();
        }}
        className="flex items-center gap-2 rounded-full border border-line-strong bg-bg py-2 pl-5 pr-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={content.ask.placeholder}
          aria-label="Ask a question about Gaby's fit for Riskified"
          className="flex-1 bg-transparent text-base font-light text-fg outline-none placeholder:text-faint"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="shrink-0 rounded-full bg-btn px-5 py-2 text-sm text-btn-ink transition-opacity hover:opacity-90 disabled:opacity-40"
        >
          Ask
        </button>
      </form>

      {messages.length === 0 && (
        <div className="flex flex-wrap gap-2 px-1 pb-1 pt-3">
          {content.ask.suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => ask(s)}
              className="rounded-full border border-line px-4 py-2 text-sm font-light text-muted transition-colors hover:border-line-strong hover:text-fg"
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
