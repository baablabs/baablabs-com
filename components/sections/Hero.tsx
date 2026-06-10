import Link from "next/link";
import { ArrowRight } from "lucide-react";

const SUPPORTING_STATS = [
  { value: "1B", label: "parameter Next.js model" },
  { value: "34B", label: "tokens trained from scratch" },
  { value: "84.2%", label: "on NextBench v0.2" },
  { value: "2.3 GB", label: "checkpoint — fits anywhere" },
];

export function Hero() {
  return (
    <section className="section hairline">
      <div className="container-baab">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <p className="text-sm text-muted mb-8 tracking-wider uppercase">
            BaaB Labs
          </p>

          {/* Headline — concrete, not abstract */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.05] text-foreground">
            The best Next.js model
            <br />
            under 10B parameters.
          </h1>

          {/* Subheadline — the bet, in plain words */}
          <p className="mt-8 text-xl md:text-2xl text-muted max-w-2xl leading-relaxed">
            BaaB Next 1B is the top-ranked sub-10B coding model on NextBench
            v0.2 — ahead of qwen2.5-coder 7B, granite-code 8B, and every other
            model in its size class. We picked one job — Next.js completion —
            and trained a 1B model to do it well. Then we built the benchmark
            to prove it.
          </p>

          {/* CTAs */}
          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <Link
              href="/play"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-accent hover:bg-accent-hover transition-colors text-foreground font-medium"
            >
              Try the playground
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/nextbench"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-border hover:border-foreground transition-colors text-foreground font-medium"
            >
              Read about NextBench
            </Link>
          </div>
        </div>

        {/* Supporting numbers — show, don't tell */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-8 max-w-4xl">
          {SUPPORTING_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground tabular-figures">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted leading-snug">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
