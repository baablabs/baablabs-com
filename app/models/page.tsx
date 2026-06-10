import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Models",
  description:
    "BaaB Labs small specialist language models. Currently shipping: BaaB Next — a 1B parameter Next.js code-completion model that fits on a CPU.",
  alternates: { canonical: "/models" },
};

const FAMILIES = [
  {
    name: "BaaB Next",
    href: "/models/baab-next",
    tagline: "A 1B Next.js completion model.",
    summary:
      "Pretrained from scratch on 34B tokens of Next.js, React, and TypeScript. Extended to 4K context. Scores 84.2% on NextBench v0.2 — statistically tied with a 22B general code model in the top-3 cluster.",
    metrics: [
      { value: "1B", label: "parameters" },
      { value: "34B", label: "tokens trained" },
      { value: "4K", label: "context" },
      { value: "84.2%", label: "NextBench v0.2" },
    ],
    status: "Available",
    checkpoints: ["pretrain-2k", "pretrain-4k"],
  },
];

const ROADMAP = [
  {
    name: "BaaB Next SFT v1",
    detail: "Instruction-tuned on top of the 4K base. The headline model gets warmer.",
    eta: "Next",
  },
  {
    name: "BaaB Next 3B",
    detail: "Same recipe, more parameters. Only ships if NextBench tells us it's worth it.",
    eta: "Later",
  },
];

export default function ModelsIndexPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="section hairline">
          <div className="container-baab">
            <div className="max-w-3xl">
              <p className="text-sm text-muted mb-6 tracking-wider uppercase">
                Models
              </p>
              <h1 className="text-5xl md:text-6xl font-bold tracking-tighter leading-[1.05] text-foreground">
                One family.
                <br />
                For now.
              </h1>
              <p className="mt-8 text-xl text-muted leading-relaxed">
                We&apos;d rather ship one model that does one thing well than
                a catalog of half-finished generalists. This page lists what&apos;s
                live, what&apos;s coming, and what we&apos;ve decided not to build.
              </p>
            </div>

            {/* Families */}
            <div className="mt-16 space-y-6">
              {FAMILIES.map((f) => (
                <Link
                  key={f.name}
                  href={f.href}
                  className="group block bg-surface border border-border rounded-lg p-10 hover:border-foreground transition-colors"
                >
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-success mb-3">
                        {f.status}
                      </p>
                      <h2 className="text-3xl font-semibold text-foreground tracking-tight">
                        {f.name}
                      </h2>
                      <p className="mt-2 text-lg text-foreground">{f.tagline}</p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                  </div>

                  <p className="text-muted leading-relaxed max-w-3xl mb-8">
                    {f.summary}
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-border">
                    {f.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="text-2xl font-semibold text-foreground tabular-figures">
                          {m.value}
                        </p>
                        <p className="mt-1 text-xs text-muted">{m.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-2 text-xs text-muted font-mono">
                    Checkpoints:
                    {f.checkpoints.map((c) => (
                      <span key={c} className="px-2 py-0.5 bg-bg border border-border rounded">
                        {c}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Roadmap */}
        <section className="section">
          <div className="container-baab">
            <div className="max-w-3xl mb-10">
              <p className="text-sm text-muted mb-4 tracking-wider uppercase">
                Roadmap
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground leading-tight">
                What we&apos;re thinking about next.
              </h2>
              <p className="mt-6 text-muted leading-relaxed">
                Loose plans, not commitments. If you have opinions about what
                BaaB Next 2 should be, tell us.
              </p>
            </div>

            <div className="space-y-4">
              {ROADMAP.map((r) => (
                <div
                  key={r.name}
                  className="bg-surface border border-border rounded-lg p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                >
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted font-mono mb-1">
                      {r.eta}
                    </p>
                    <h3 className="text-xl font-medium text-foreground">{r.name}</h3>
                    <p className="text-muted text-sm mt-1">{r.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
