import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "NextBench — the open Next.js code-completion benchmark",
  description:
    "NextBench is an open, deterministic benchmark for Next.js code completion. 443 tasks across 16 categories, scored by 4 binary checks per task, fully reproducible from a laptop. 12-model leaderboard.",
  alternates: { canonical: "/nextbench" },
  openGraph: {
    title: "NextBench — open Next.js code-completion benchmark",
    description:
      "443 tasks, 16 categories, 12-model leaderboard, deterministic scoring. Anyone can re-run it.",
    url: "https://baablabs.com/nextbench",
  },
};

const LEADERBOARD = [
  { rank: 1,  model: "qwen3-coder:30b (MoE)",       params: "30B",  score: 88.7 },
  { rank: 2,  model: "codestral:22b",                params: "22B",  score: 84.3 },
  { rank: 3,  model: "BaaB Next 1B (Pretrain 2K)",  params: "1B",   score: 84.2, highlight: true },
  { rank: 4,  model: "qwen2.5-coder:7b",             params: "7B",   score: 84.1 },
  { rank: 5,  model: "BaaB Next 1B (Pretrain 4K)",  params: "1B",   score: 83.1, highlight: true },
  { rank: 6,  model: "qwen2.5-coder:3b",             params: "3B",   score: 82.6 },
  { rank: 7,  model: "codegemma:2b",                 params: "2B",   score: 78.9 },
  { rank: 8,  model: "qwen2.5-coder:1.5b",           params: "1.5B", score: 78.1 },
  { rank: 9,  model: "granite-code:8b",              params: "8B",   score: 75.7 },
  { rank: 10, model: "starcoder2:3b",                params: "3B",   score: 74.9 },
  { rank: 11, model: "granite-code:3b",              params: "3B",   score: 73.5 },
  { rank: 12, model: "deepseek-coder:1.3b",          params: "1.3B", score: 64.3 },
];

const CATEGORY_BREAKDOWN = [
  { name: "react", count: 57 },
  { name: "server-actions", count: 52 },
  { name: "nextjs", count: 52 },
  { name: "api-routes", count: 37 },
  { name: "database", count: 32 },
  { name: "auth", count: 29 },
  { name: "tailwind", count: 25 },
  { name: "hooks", count: 25 },
  { name: "form", count: 23 },
  { name: "typescript", count: 23 },
  { name: "utils", count: 22 },
  { name: "middleware", count: 20 },
  { name: "payments", count: 18 },
  { name: "testing", count: 12, isNew: true },
  { name: "performance", count: 9, isNew: true },
  { name: "typescript-advanced", count: 7, isNew: true },
];

const SIGNALS = [
  {
    name: "pattern_hit",
    body: "Required substrings present in the completion. Case-insensitive. Catches things like 'await params' on the App Router or 'satisfies' on the config type.",
  },
  {
    name: "no_forbidden",
    body: "Anti-pattern substrings absent. Catches deprecated APIs (e.g. 'getStaticProps' in App Router code) or known wrong shapes.",
  },
  {
    name: "regex_hit",
    body: "Required structural patterns matched. Multi-line, case-insensitive. Catches things substrings can't — e.g. an async function signature returning a typed Response.",
  },
  {
    name: "length_ok",
    body: "Completion line count is within a per-task min/max window. Catches runaway generation and one-line stubs.",
  },
];

export default function NextBenchPage() {
  return (
    <>
      <Header />
      <main className="flex-1">

        {/* HERO — human angle + headline numbers */}
        <section className="section hairline">
          <div className="container-baab">
            <div className="max-w-4xl">
              <p className="text-sm text-muted mb-6 tracking-wider uppercase">
                NextBench v0.2
              </p>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.05] text-foreground">
                The Next.js benchmark
                <br />
                that didn&apos;t exist.
              </h1>

              <p className="mt-8 text-xl text-muted leading-relaxed max-w-3xl">
                We needed a way to prove our coding model could actually write
                modern Next.js — App Router, server actions, async APIs, the
                whole current surface. There wasn&apos;t one. So we built it,
                and we built it the way we wished other benchmarks were built:
                deterministic, reproducible from a laptop, and entirely open.
                v0.2 — 443 tasks, 12 models, 16 categories — is live below.
              </p>

              {/* Headline numbers */}
              <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8">
                <div>
                  <p className="text-3xl md:text-4xl font-semibold text-foreground tabular-figures">443</p>
                  <p className="mt-1 text-sm text-muted">tasks at v0.2</p>
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-semibold text-foreground tabular-figures">16</p>
                  <p className="mt-1 text-sm text-muted">categories</p>
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-semibold text-foreground tabular-figures">12</p>
                  <p className="mt-1 text-sm text-muted">models on the leaderboard</p>
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-semibold text-foreground tabular-figures">0</p>
                  <p className="mt-1 text-sm text-muted">LLM judges in the loop</p>
                </div>
              </div>

              <div className="mt-14 flex flex-wrap gap-3">
                <Link
                  href="https://github.com/baablabs/nextbench"
                  target="_blank" rel="noopener"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-accent hover:bg-accent-hover transition-colors text-foreground font-medium text-sm"
                >
                  Repo on GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="https://huggingface.co/datasets/baablabs/nextbench"
                  target="_blank" rel="noopener"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-border hover:border-foreground transition-colors text-foreground font-medium text-sm"
                >
                  Dataset on Hugging Face
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
                </Link>
                <Link
                  href="https://github.com/baablabs/nextbench/blob/main/REPORT.md"
                  target="_blank" rel="noopener"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-border hover:border-foreground transition-colors text-foreground font-medium text-sm"
                >
                  Full report
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* LEADERBOARD */}
        <section className="section hairline">
          <div className="container-baab">
            <div className="max-w-3xl mb-12">
              <p className="text-sm text-muted mb-4 tracking-wider uppercase">
                Leaderboard
              </p>
              <h2 className="text-4xl font-semibold tracking-tight text-foreground leading-tight">
                Twelve models, one ranking.
              </h2>
              <p className="mt-6 text-lg text-muted leading-relaxed">
                Same prompt, same settings, same grader. Raw completion mode —
                no chat template, no system prompt, no agentic scaffolding.
                Reported numbers are pass rates on the 4-signal deterministic
                grader, averaged over the corpus.
              </p>
              <p className="mt-3 text-sm text-muted font-mono">
                settings: temperature=0 · top_k=1 · max_tokens=500 · num_ctx=4096
              </p>
            </div>

            <div className="bg-surface border border-border rounded-lg overflow-hidden">
              <table className="w-full text-sm tabular-figures">
                <thead className="text-muted">
                  <tr className="text-xs uppercase tracking-wider">
                    <th className="text-left px-6 py-4 font-medium w-12">#</th>
                    <th className="text-left px-6 py-4 font-medium">Model</th>
                    <th className="text-right px-6 py-4 font-medium">Params</th>
                    <th className="text-right px-6 py-4 font-medium">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {LEADERBOARD.map((row) => (
                    <tr
                      key={row.rank}
                      className={`border-t border-border ${row.highlight ? "bg-accent/[0.06]" : ""}`}
                    >
                      <td className="px-6 py-4 text-muted font-mono">{row.rank}</td>
                      <td className={`px-6 py-4 ${row.highlight ? "text-foreground font-medium" : "text-foreground"}`}>
                        {row.model}
                      </td>
                      <td className="px-6 py-4 text-right text-muted font-mono">{row.params}</td>
                      <td className={`px-6 py-4 text-right font-mono ${row.highlight ? "text-foreground font-medium" : "text-foreground"}`}>
                        {row.score.toFixed(1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-6 text-sm text-muted leading-relaxed max-w-3xl">
              The headline: a 1B specialist sits inside a top-3 cluster with a
              22B general code model and a 7B specialist, all within 0.22pp at
              the 84% mark. <span className="text-foreground">Among models
              under 10 billion parameters, BaaB Next 1B is first</span> — ahead
              of qwen2.5-coder 7B (84.1%), granite-code 8B (75.7%), starcoder2
              3B (74.9%), and every other sub-10B coding model on the board.
            </p>
          </div>
        </section>

        {/* METHODOLOGY */}
        <section className="section hairline">
          <div className="container-baab">
            <div className="max-w-3xl mb-12">
              <p className="text-sm text-muted mb-4 tracking-wider uppercase">
                Methodology
              </p>
              <h2 className="text-4xl font-semibold tracking-tight text-foreground leading-tight">
                Four signals. No judge.
              </h2>
              <p className="mt-6 text-lg text-muted leading-relaxed">
                Each task is a partial Next.js or TypeScript file with the
                cursor at the end. The model autocompletes from there. The
                grader runs four binary checks on the completion. All four
                must pass for the task to count. No model-graded scoring, no
                semantic similarity, no LLM judge anywhere in the loop.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-lg overflow-hidden">
              {SIGNALS.map((s) => (
                <div key={s.name} className="bg-surface p-8">
                  <p className="text-xs font-mono uppercase tracking-wider text-accent mb-3">
                    {s.name}
                  </p>
                  <p className="text-muted leading-relaxed text-sm">{s.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-surface border border-border rounded-lg p-6">
                <h3 className="text-sm uppercase tracking-wider text-muted mb-3 font-medium">
                  Why no LLM judge
                </h3>
                <p className="text-sm text-foreground leading-relaxed">
                  Judges drift with the judging model. Deterministic checks
                  produce the same answer in five years. We want NextBench
                  to age well.
                </p>
              </div>
              <div className="bg-surface border border-border rounded-lg p-6">
                <h3 className="text-sm uppercase tracking-wider text-muted mb-3 font-medium">
                  Why raw completion
                </h3>
                <p className="text-sm text-foreground leading-relaxed">
                  Chat templates inject system prompts the model wasn&apos;t
                  trained on, especially smaller models. Raw mode measures the
                  model, not the wrapper.
                </p>
              </div>
              <div className="bg-surface border border-border rounded-lg p-6">
                <h3 className="text-sm uppercase tracking-wider text-muted mb-3 font-medium">
                  Why reproducible
                </h3>
                <p className="text-sm text-foreground leading-relaxed">
                  Every leaderboard row can be re-graded from raw outputs
                  committed to the repo. You don&apos;t have to trust us —
                  you can verify.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CORPUS BREAKDOWN */}
        <section className="section hairline">
          <div className="container-baab">
            <div className="max-w-3xl mb-12">
              <p className="text-sm text-muted mb-4 tracking-wider uppercase">
                Corpus
              </p>
              <h2 className="text-4xl font-semibold tracking-tight text-foreground leading-tight">
                443 tasks. 16 categories.
              </h2>
              <p className="mt-6 text-lg text-muted leading-relaxed">
                Every task is a real Next.js / React / TypeScript pattern.
                Drafted by hand, reviewed by a second-pass rubric, smoke-tested
                against the grader to make sure the ideal answer scores 4/4
                before it ships.
              </p>
            </div>

            <div className="bg-surface border border-border rounded-lg overflow-hidden">
              <table className="w-full text-sm tabular-figures">
                <thead className="text-muted">
                  <tr className="text-xs uppercase tracking-wider border-b border-border">
                    <th className="text-left px-6 py-4 font-medium">Category</th>
                    <th className="text-right px-6 py-4 font-medium">Tasks</th>
                    <th className="text-right px-6 py-4 font-medium">Share</th>
                    <th className="text-right px-6 py-4 font-medium">New in v0.2</th>
                  </tr>
                </thead>
                <tbody>
                  {CATEGORY_BREAKDOWN.map((c) => (
                    <tr key={c.name} className="border-t border-border">
                      <td className="px-6 py-3 text-foreground font-mono">{c.name}</td>
                      <td className="px-6 py-3 text-right text-foreground font-mono">{c.count}</td>
                      <td className="px-6 py-3 text-right text-muted font-mono">
                        {((c.count / 443) * 100).toFixed(1)}%
                      </td>
                      <td className="px-6 py-3 text-right text-muted">
                        {c.isNew ? <span className="text-success">new</span> : ""}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t-2 border-border bg-bg/40">
                  <tr>
                    <td className="px-6 py-3 text-foreground font-mono font-medium">total</td>
                    <td className="px-6 py-3 text-right text-foreground font-mono font-medium">443</td>
                    <td className="px-6 py-3 text-right text-muted font-mono">100%</td>
                    <td />
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </section>

        {/* REPRODUCING */}
        <section className="section hairline">
          <div className="container-baab">
            <div className="max-w-3xl mb-10">
              <p className="text-sm text-muted mb-4 tracking-wider uppercase">
                Reproduce it
              </p>
              <h2 className="text-4xl font-semibold tracking-tight text-foreground leading-tight">
                Run the whole benchmark.
                <br />
                Yes, you. On your laptop.
              </h2>
              <p className="mt-6 text-lg text-muted leading-relaxed">
                Five lines of shell. Pulls the corpus, runs an Ollama model
                against it, scores the outputs, prints the leaderboard row.
              </p>
            </div>

            <pre className="bg-surface border border-border rounded-lg p-6 overflow-x-auto text-sm font-mono leading-relaxed">
{`git clone https://github.com/baablabs/nextbench && cd nextbench
ollama pull qwen2.5-coder:7b
python run_eval.py --backend ollama --model qwen2.5-coder:7b
python grade.py outputs/qwen25-coder_7b.jsonl
# Compare your row against LEADERBOARD.md`}
            </pre>

            <p className="mt-8 text-sm text-muted leading-relaxed max-w-3xl">
              Want to submit your model to the public leaderboard? Open a PR
              with the raw outputs and a brief README. We&apos;ll regrade and
              merge. No private infrastructure, no exclusive partnerships.
            </p>
          </div>
        </section>

        {/* ORIGIN-STORY CALLOUT */}
        <section className="section hairline">
          <div className="container-baab">
            <div className="max-w-3xl bg-surface border border-border rounded-lg p-8 md:p-10">
              <p className="text-xs text-muted tracking-wider uppercase font-medium mb-3">
                Why this benchmark exists
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground leading-tight">
                NextBench started as one person&apos;s eval script.
              </h2>
              <p className="mt-5 text-lg text-muted leading-relaxed">
                The 355-prompt suite at the heart of v0.1 was built by Syed
                Asif Sultan in May 2026 to evaluate his own 1B Next.js model
                against 10 production code models. The model came in second.
                The 355 became 443. The script became a benchmark.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-2 text-accent hover:text-foreground transition-colors text-sm font-medium"
              >
                Read how it started
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="section">
          <div className="container-baab">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground leading-tight">
                Try the model
                <br />
                that built the benchmark.
              </h2>
              <p className="mt-6 text-lg text-muted leading-relaxed">
                BaaB Next 1B is the model whose performance NextBench was
                designed to measure. Open the playground, paste some code,
                see what it does with it. It runs in your browser via our
                inference server — no signup, no chat, no setup.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/play"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-accent hover:bg-accent-hover transition-colors text-foreground font-medium text-sm"
                >
                  Open the playground
                </Link>
                <Link
                  href="/models/baab-next"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-border hover:border-foreground transition-colors text-foreground font-medium text-sm"
                >
                  See the model
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
