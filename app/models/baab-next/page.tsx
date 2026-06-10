import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "BaaB Next 1B — the best Next.js coding model under 10B parameters",
  description:
    "BaaB Next 1B is the highest-scoring Next.js code-completion model under 10B parameters on NextBench v0.2 — 84.2%, ahead of qwen2.5-coder 7B, codegemma 2B, granite-code 8B, starcoder2 3B and every other sub-10B coding model on the public 12-model leaderboard.",
  alternates: { canonical: "/models/baab-next" },
  openGraph: {
    title: "BaaB Next 1B — the best sub-10B Next.js coding model",
    description:
      "1B params. 34B tokens. 84.2% on NextBench v0.2 — top of the sub-10B leaderboard. Fits on commodity hardware.",
    url: "https://baablabs.com/models/baab-next",
  },
};

const CHECKPOINTS = [
  {
    name: "Pretrain 2K",
    slug: "baab-next-1b-pretrain-2k",
    context: "2K",
    valLoss: "0.584",
    nextbench: "84.2%",
    state: "Available",
    note: "The clean pretrain checkpoint. Best NextBench score in the family.",
    hf: "https://huggingface.co/baablabs/baab-next-1b-pretrain-2k",
  },
  {
    name: "Pretrain 4K",
    slug: "baab-next-1b-pretrain-4k",
    context: "4K",
    valLoss: "0.373",
    nextbench: "83.1%",
    state: "Available",
    note: "Continued pretraining to 4K context. 1.3B more tokens, ~19h on a single RTX 5090.",
    hf: "https://huggingface.co/baablabs/baab-next-1b-pretrain-4k",
  },
  {
    name: "SFT v1",
    slug: "baab-next-1b-sft-v1",
    context: "4K",
    valLoss: "—",
    nextbench: "—",
    state: "Coming",
    note: "Instruction-tuned on top of Pretrain 4K. Will become the default playground checkpoint.",
    hf: null,
  },
];

const SPECS = [
  { label: "Architecture", value: "Llama-style dense transformer" },
  { label: "Parameters", value: "1.04B" },
  { label: "Layers", value: "22" },
  { label: "Hidden dim", value: "2048" },
  { label: "Attention", value: "GQA (4 KV groups)" },
  { label: "Position encoding", value: "RoPE" },
  { label: "Norm", value: "RMSNorm" },
  { label: "Activation", value: "SwiGLU" },
  { label: "Vocab", value: "32k BPE (tiktoken cl100k subset)" },
  { label: "Training tokens", value: "34B (pretrain) + 1.3B (CPT 4K)" },
  { label: "Hardware", value: "2× RTX 5090 (pretrain) · 1× RTX 5090 (CPT)" },
  { label: "Framework", value: "litgpt + custom data pipeline" },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the best LLM for Next.js?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "On the NextBench v0.2 leaderboard, qwen3-coder:30b is the top scorer at 88.7%, but it has 30 billion parameters. The best Next.js coding model under 10 billion parameters is BaaB Next 1B, which leads the sub-10B band at 84.2%, ahead of qwen2.5-coder 7B (84.1%) and every other model in that size range.",
      },
    },
    {
      "@type": "Question",
      name: "Can I run a Next.js coding model locally?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. BaaB Next 1B is a 2.3 GB checkpoint and runs on CPU via llama.cpp, Ollama, or vLLM, including on a laptop. It's specifically designed to be small enough to self-host on commodity hardware.",
      },
    },
    {
      "@type": "Question",
      name: "How does BaaB Next 1B compare to GitHub Copilot or Cursor?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "BaaB Next is openly licensed model weights you run anywhere. Copilot and Cursor are hosted products with editor integrations. BaaB Next scores 84.2% on raw completion on NextBench v0.2 — a score reproducible from outputs committed to the public repo. Copilot and Cursor do not publish comparable raw eval outputs.",
      },
    },
    {
      "@type": "Question",
      name: "Is BaaB Next free for commercial use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. BaaB Next model weights are released under the Apache 2.0 license, free for commercial use, derivatives, and internal tools with attribution.",
      },
    },
  ],
};

const SOFTWARE_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "BaaB Next 1B",
  description:
    "BaaB Next 1B is a 1B-parameter language model pretrained from scratch on 34B tokens of Next.js, React, and TypeScript. It is the top-scoring sub-10B coding model on NextBench v0.2.",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Cross-platform",
  url: "https://baablabs.com/models/baab-next",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  softwareVersion: "1.0",
  license: "https://www.apache.org/licenses/LICENSE-2.0",
  author: {
    "@type": "Organization",
    name: "BaaB Labs",
    url: "https://baablabs.com",
  },
};

export default function BaabNextPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SOFTWARE_LD) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />
      <Header />
      <main className="flex-1">

        {/* HERO */}
        <section className="section hairline">
          <div className="container-baab">
            <div className="max-w-4xl">
              <p className="text-sm text-muted mb-6 tracking-wider uppercase">
                BaaB Next · family
              </p>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.05] text-foreground">
                The best Next.js coding model
                <br />
                <span className="text-muted">under 10B parameters.</span>
              </h1>

              <p className="mt-8 text-xl text-muted leading-relaxed max-w-3xl">
                BaaB Next 1B is the top-ranked sub-10B model on NextBench v0.2 —
                <span className="text-foreground"> 84.2%</span>, ahead of
                qwen2.5-coder 7B, granite-code 8B, and every other coding
                model under 10 billion parameters on the public 12-model
                leaderboard. Trained from scratch on 34B tokens of curated
                Next.js, React, and TypeScript.
              </p>

              <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 max-w-3xl">
                <div>
                  <p className="text-3xl md:text-4xl font-semibold text-foreground tabular-figures">1B</p>
                  <p className="mt-1 text-sm text-muted">parameters</p>
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-semibold text-foreground tabular-figures">34B</p>
                  <p className="mt-1 text-sm text-muted">tokens pretrained</p>
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-semibold text-foreground tabular-figures">4K</p>
                  <p className="mt-1 text-sm text-muted">context</p>
                </div>
                <div>
                  <p className="text-3xl md:text-4xl font-semibold text-foreground tabular-figures">2.3 GB</p>
                  <p className="mt-1 text-sm text-muted">on disk (fp16)</p>
                </div>
              </div>

              <div className="mt-14 flex flex-wrap gap-3">
                <Link
                  href="/play"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-accent hover:bg-accent-hover transition-colors text-foreground font-medium text-sm"
                >
                  Try it in the playground
                </Link>
                <Link
                  href="https://huggingface.co/baablabs"
                  target="_blank" rel="noopener"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-border hover:border-foreground transition-colors text-foreground font-medium text-sm"
                >
                  Weights on Hugging Face
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SUB-10B COMPARISON — the SEO-anchored claim with proof */}
        <section className="section hairline">
          <div className="container-baab">
            <div className="max-w-3xl mb-10">
              <p className="text-sm text-muted mb-4 tracking-wider uppercase">
                Why we say &quot;best&quot;
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground leading-tight">
                Top of the sub-10B leaderboard.
              </h2>
              <p className="mt-6 text-lg text-muted leading-relaxed">
                Among the ten coding models with fewer than 10 billion
                parameters on NextBench v0.2, BaaB Next 1B is first. It beats
                qwen2.5-coder 7B (7× its size), codegemma 2B, granite-code 8B,
                and starcoder2 3B. Same prompts. Same settings. Same grader.
              </p>
            </div>

            <div className="bg-surface border border-border rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-border flex items-center justify-between">
                <p className="text-xs text-muted tracking-wider uppercase font-medium">
                  NextBench v0.2 · models under 10B parameters
                </p>
                <p className="text-xs text-muted font-mono">443 tasks · temp=0 · raw</p>
              </div>
              <table className="w-full text-sm tabular-figures">
                <thead className="text-muted">
                  <tr className="text-xs uppercase tracking-wider border-b border-border">
                    <th className="text-left px-6 py-3 font-medium w-12">#</th>
                    <th className="text-left px-6 py-3 font-medium">Model</th>
                    <th className="text-right px-6 py-3 font-medium">Params</th>
                    <th className="text-right px-6 py-3 font-medium">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { rank: 1, model: "BaaB Next 1B (Pretrain 2K)", params: "1B", score: 84.2, hl: true },
                    { rank: 2, model: "qwen2.5-coder:7b", params: "7B", score: 84.1 },
                    { rank: 3, model: "BaaB Next 1B (Pretrain 4K)", params: "1B", score: 83.1, hl: true },
                    { rank: 4, model: "qwen2.5-coder:3b", params: "3B", score: 82.6 },
                    { rank: 5, model: "codegemma:2b", params: "2B", score: 78.9 },
                    { rank: 6, model: "qwen2.5-coder:1.5b", params: "1.5B", score: 78.1 },
                    { rank: 7, model: "granite-code:8b", params: "8B", score: 75.7 },
                    { rank: 8, model: "starcoder2:3b", params: "3B", score: 74.9 },
                    { rank: 9, model: "granite-code:3b", params: "3B", score: 73.5 },
                    { rank: 10, model: "deepseek-coder:1.3b", params: "1.3B", score: 64.3 },
                  ].map((row) => (
                    <tr key={row.rank} className={row.hl ? "bg-accent/[0.10] border-t border-border" : "border-t border-border"}>
                      <td className="px-6 py-3 text-muted font-mono">{row.rank}</td>
                      <td className={`px-6 py-3 ${row.hl ? "text-foreground font-medium" : "text-foreground"}`}>{row.model}</td>
                      <td className="px-6 py-3 text-right text-muted font-mono">{row.params}</td>
                      <td className={`px-6 py-3 text-right font-mono ${row.hl ? "text-foreground font-medium" : "text-foreground"}`}>{row.score.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-5 text-sm text-muted leading-relaxed max-w-3xl">
              See the full 12-model board (including the 22B and 30B
              tier) on{" "}
              <Link href="/nextbench" className="text-accent hover:text-foreground">
                /nextbench
              </Link>
              . Every row reproducible from{" "}
              <Link
                href="https://github.com/baablabs/nextbench"
                target="_blank"
                rel="noopener"
                className="text-accent hover:text-foreground"
              >
                github.com/baablabs/nextbench
              </Link>
              .
            </p>
          </div>
        </section>

        {/* THE STORY */}
        <section className="section hairline">
          <div className="container-baab">
            <div className="max-w-3xl">
              <p className="text-sm text-muted mb-4 tracking-wider uppercase">
                The story
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground leading-tight">
                One person, two GPUs,
                <br />
                thirteen days.
              </h2>

              <div className="mt-8 space-y-5 text-lg text-muted leading-relaxed">
                <p>
                  BaaB Next was pretrained from scratch by{" "}
                  <span className="text-foreground">one person</span>, on a pair
                  of rented RTX 5090s, over thirteen days of continuous
                  training. 34 billion tokens of curated Next.js, React, and
                  TypeScript code. Total compute budget under a thousand
                  dollars. No team. No grant. No CS degree.
                </p>
                <p>
                  The full origin story — the seven practice runs on a
                  MacBook Air, the M5 Pro funded by a family savings + boss +
                  installments, the 3:25am final checkpoint, what came back
                  from the first evaluation — is on the about page, in the
                  founder&apos;s own words.
                </p>
              </div>

              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 text-accent hover:text-foreground transition-colors text-base font-medium"
              >
                Read the full origin story
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* CHECKPOINTS */}
        <section className="section hairline">
          <div className="container-baab">
            <div className="max-w-3xl mb-10">
              <p className="text-sm text-muted mb-4 tracking-wider uppercase">
                Checkpoints
              </p>
              <h2 className="text-4xl font-semibold tracking-tight text-foreground leading-tight">
                Three steps. One model.
              </h2>
              <p className="mt-6 text-lg text-muted leading-relaxed">
                Three checkpoints in the BaaB Next family. Two live, one
                coming. Each one is a different point on the
                quality/context/usability curve.
              </p>
            </div>

            <div className="space-y-4">
              {CHECKPOINTS.map((c) => (
                <div
                  key={c.slug}
                  className="bg-surface border border-border rounded-lg p-8"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div>
                      <p
                        className={`text-xs font-mono uppercase tracking-wider mb-3 ${
                          c.state === "Available" ? "text-success" : "text-muted"
                        }`}
                      >
                        {c.state}
                      </p>
                      <h3 className="text-2xl font-semibold text-foreground tracking-tight">
                        {c.name}
                      </h3>
                      <p className="mt-1 text-sm font-mono text-muted">
                        {c.slug}
                      </p>
                    </div>
                    {c.hf && (
                      <Link
                        href={c.hf}
                        target="_blank" rel="noopener"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-border hover:border-foreground transition-colors text-foreground text-sm font-medium"
                      >
                        Open on Hugging Face
                        <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
                      </Link>
                    )}
                  </div>

                  <p className="text-muted leading-relaxed mb-6 max-w-3xl">
                    {c.note}
                  </p>

                  <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted mb-1">
                        Context
                      </p>
                      <p className="text-lg font-medium text-foreground font-mono tabular-figures">
                        {c.context}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted mb-1">
                        Val loss
                      </p>
                      <p className="text-lg font-medium text-foreground font-mono tabular-figures">
                        {c.valLoss}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted mb-1">
                        NextBench
                      </p>
                      <p className="text-lg font-medium text-foreground font-mono tabular-figures">
                        {c.nextbench}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TECHNICAL SPEC */}
        <section className="section hairline">
          <div className="container-baab">
            <div className="max-w-3xl mb-10">
              <p className="text-sm text-muted mb-4 tracking-wider uppercase">
                Technical
              </p>
              <h2 className="text-4xl font-semibold tracking-tight text-foreground leading-tight">
                For the people who read these.
              </h2>
              <p className="mt-6 text-lg text-muted leading-relaxed">
                Architecture, training setup, what we used. Nothing exotic — a
                deliberately boring Llama-style transformer because the
                interesting bet is the data, not the architecture.
              </p>
            </div>

            <div className="bg-surface border border-border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  {SPECS.map((s, i) => (
                    <tr
                      key={s.label}
                      className={i === 0 ? "" : "border-t border-border"}
                    >
                      <td className="px-6 py-4 text-muted w-1/3">{s.label}</td>
                      <td className="px-6 py-4 text-foreground font-mono tabular-figures">
                        {s.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ — SEO targeted */}
        <section className="section hairline">
          <div className="container-baab">
            <div className="max-w-3xl mb-10">
              <p className="text-sm text-muted mb-4 tracking-wider uppercase">
                Common questions
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground leading-tight">
                FAQ.
              </h2>
            </div>

            <div className="max-w-3xl divide-y divide-border border-y border-border">
              {[
                {
                  q: "What is the best LLM for Next.js?",
                  a: "On the NextBench v0.2 leaderboard, qwen3-coder:30b is the top scorer at 88.7% — but it has 30 billion parameters. If you want the best Next.js coding model under 10B parameters, BaaB Next 1B leads the sub-10B band at 84.2%, ahead of qwen2.5-coder 7B (84.1%), codegemma 2B, granite-code 8B, and every other model in that size range.",
                },
                {
                  q: "Can I run a Next.js coding model locally?",
                  a: "Yes. BaaB Next 1B is a 2.3 GB checkpoint and runs comfortably on CPU via llama.cpp, Ollama, or vLLM — including on a laptop. That's the design intent: a specialist small enough to self-host on commodity hardware, sharp enough on Next.js to compete with much larger general code models.",
                },
                {
                  q: "How does BaaB Next 1B compare to GitHub Copilot or Cursor?",
                  a: "Different products. Copilot and Cursor wrap a hosted model in a polished editor integration; BaaB Next is the raw model weights, openly licensed, run wherever you want. On a public Next.js benchmark BaaB Next 1B scores 84.2% on raw completion — that score is reproducible from outputs we commit to the repo. We can't compare apples-to-apples against Copilot or Cursor because they don't publish raw eval outputs.",
                },
                {
                  q: "Does BaaB Next know modern Next.js (App Router, server actions, async params)?",
                  a: "Yes — that's specifically what it's trained for. The 34B-token training corpus is curated for current Next.js patterns: App Router, server components, server actions, async params/cookies/headers, route handlers, middleware. NextBench v0.2 measures exactly this, and the model leads the sub-10B field on it.",
                },
                {
                  q: "Is BaaB Next free for commercial use?",
                  a: "Yes. The model weights are released on Hugging Face under Apache 2.0. Use them in commercial products, derivatives, internal tools, or anywhere you need. Just keep the attribution.",
                },
                {
                  q: "What hardware do I need to run BaaB Next?",
                  a: "Less than you'd think. 2–3 GB of RAM for the quantized checkpoint, any CPU with reasonable single-thread performance for autocomplete-shaped requests. A $25/month Hetzner VPS handles it. If you want GPU speed, an RTX A5000 or higher gives much faster generation, but it's overkill for a single-user workload.",
                },
              ].map((item, i) => (
                <details
                  key={i}
                  className="group py-6 [&[open]_summary>span:last-child]:rotate-45"
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-foreground hover:text-accent transition-colors">
                    <span className="text-lg font-medium leading-snug">{item.q}</span>
                    <span className="shrink-0 w-5 h-5 inline-flex items-center justify-center text-muted transition-transform">+</span>
                  </summary>
                  <p className="mt-4 text-muted leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* USE / LICENSE */}
        <section className="section hairline">
          <div className="container-baab">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl">
              <div>
                <p className="text-sm text-muted mb-4 tracking-wider uppercase">
                  License
                </p>
                <h3 className="text-2xl font-semibold tracking-tight text-foreground mb-4">
                  Apache 2.0
                </h3>
                <p className="text-muted leading-relaxed">
                  Weights are released under Apache 2.0. Use them in
                  commercial products, derivatives, internal tools — whatever
                  you need. Just keep the attribution.
                </p>
              </div>
              <div>
                <p className="text-sm text-muted mb-4 tracking-wider uppercase">
                  Intended use
                </p>
                <h3 className="text-2xl font-semibold tracking-tight text-foreground mb-4">
                  Next.js code completion.
                </h3>
                <p className="text-muted leading-relaxed">
                  BaaB Next is a specialist. It&apos;s trained for
                  autocomplete-shaped Next.js, React and TypeScript tasks.
                  It is not a chat model. It is not a reasoning model.
                  It will be worse than general models at almost everything
                  else.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section">
          <div className="container-baab">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground leading-tight">
                Three ways to use it.
              </h2>
              <p className="mt-6 text-muted leading-relaxed">
                Try it in the playground without setup. Pull the weights from
                Hugging Face and run it locally. Or wait for the VS Code
                extension we&apos;re building next.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/play"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-accent hover:bg-accent-hover transition-colors text-foreground font-medium text-sm"
                >
                  Open the playground
                </Link>
                <Link
                  href="https://huggingface.co/baablabs"
                  target="_blank" rel="noopener"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-border hover:border-foreground transition-colors text-foreground font-medium text-sm"
                >
                  Pull from Hugging Face
                  <ArrowUpRight className="w-3.5 h-3.5 text-muted" />
                </Link>
                <Link
                  href="/nextbench"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-border hover:border-foreground transition-colors text-foreground font-medium text-sm"
                >
                  See the benchmark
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
