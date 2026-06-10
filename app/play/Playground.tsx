"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

const DEFAULT_PROMPT = `// app/dashboard/page.tsx
import { db } from "@/lib/db";
import { users } from "@/lib/schema";

export default async function DashboardPage() {
  const allUsers = await db.select().from(users);
  return (
`;

export function Playground() {
  const [prompt, setPrompt] = useState(DEFAULT_PROMPT);
  const [completion, setCompletion] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleGenerate() {
    setError(null);
    setCompletion(null);
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `HTTP ${res.status}`);
      }
      const data = (await res.json()) as { completion?: string };
      setCompletion(data.completion ?? "");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="pb-16">
      <div className="container-baab">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border rounded-lg overflow-hidden border border-border">
          {/* Editor */}
          <div className="bg-surface">
            <div className="px-5 py-3 border-b border-border flex items-center justify-between">
              <p className="text-xs uppercase tracking-wider text-muted font-medium">
                Your code
              </p>
              <p className="text-xs text-muted font-mono">
                {prompt.length} chars
              </p>
            </div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              spellCheck={false}
              autoComplete="off"
              className="w-full h-[420px] p-5 bg-surface text-foreground font-mono text-sm leading-relaxed resize-none focus:outline-none"
              aria-label="Code prompt"
            />
          </div>

          {/* Output */}
          <div className="bg-surface">
            <div className="px-5 py-3 border-b border-border flex items-center justify-between">
              <p className="text-xs uppercase tracking-wider text-muted font-medium">
                BaaB Next completes
              </p>
              <p className="text-xs text-muted font-mono">
                {completion ? `${completion.length} chars` : "—"}
              </p>
            </div>
            <div
              className="w-full h-[420px] p-5 font-mono text-sm leading-relaxed overflow-y-auto whitespace-pre-wrap"
              aria-live="polite"
              aria-busy={loading}
            >
              {loading && (
                <span className="text-muted inline-flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Thinking…
                </span>
              )}
              {!loading && error && (
                <span className="text-warning">{error}</span>
              )}
              {!loading && !error && completion === null && (
                <span className="text-muted">
                  Output appears here once you hit Complete.
                </span>
              )}
              {!loading && !error && completion !== null && (
                <>
                  <span className="text-muted opacity-50">{prompt}</span>
                  <span className="text-foreground">{completion}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-muted">
            Inference server is still being wired up — Complete may say
            &quot;backend not configured&quot; until launch day. Layout and
            telemetry are live.
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                setPrompt(DEFAULT_PROMPT);
                setCompletion(null);
                setError(null);
              }}
              className="px-5 py-3 rounded-md border border-border hover:border-foreground transition-colors text-foreground font-medium text-sm"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={handleGenerate}
              disabled={loading || prompt.trim().length === 0}
              className="px-6 py-3 rounded-md bg-accent hover:bg-accent-hover transition-colors text-foreground font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Generating…" : "Complete"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
