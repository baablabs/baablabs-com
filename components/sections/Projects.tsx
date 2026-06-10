import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    name: "BaaB Next",
    tagline: "A 1B model that knows Next.js.",
    description:
      "Trained from scratch on 34B tokens of Next.js, React, and TypeScript. Small enough to run on a CPU. Sharp enough to tie a 22B general code model on NextBench v0.2.",
    spec: "1B params · 4K context · 2.3 GB checkpoint",
    cta: { label: "See the model", href: "/models/baab-next" },
  },
  {
    name: "NextBench",
    tagline: "The benchmark we wished existed.",
    description:
      "There wasn't a dedicated Next.js benchmark. So we built one. 450 tasks, 16 categories, deterministic scoring, fully reproducible from a laptop.",
    spec: "450 tasks · 16 categories · 12-model leaderboard",
    cta: { label: "Read NextBench", href: "/nextbench" },
  },
  {
    name: "Playground",
    tagline: "Try the model. No signup.",
    description:
      "Paste code. Hit complete. See what the model does. No chat, no agents, no setup — just the model, doing the one thing it was trained for.",
    spec: "Free · No account · Anonymous",
    cta: { label: "Open the playground", href: "/play" },
  },
];

export function Projects() {
  return (
    <section id="projects" className="section hairline">
      <div className="container-baab">
        <div className="max-w-3xl mb-16">
          <p className="text-sm text-muted mb-4 tracking-wider uppercase">
            What we ship
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
            Three things, one bet.
          </h2>
          <p className="mt-6 text-lg text-muted leading-relaxed">
            A model, the benchmark that proves it, and the place you can try it
            yourself. Each one keeps the others honest.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.map((proj) => (
            <Link
              key={proj.name}
              href={proj.cta.href}
              className="group block bg-surface border border-border rounded-lg p-10 hover:border-foreground transition-colors"
            >
              <div className="flex items-start justify-between gap-4 mb-8">
                <h3 className="text-2xl font-semibold text-foreground tracking-tight">
                  {proj.name}
                </h3>
                <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
              </div>

              <p className="text-lg text-foreground mb-3 leading-snug">
                {proj.tagline}
              </p>
              <p className="text-muted text-sm leading-relaxed mb-8">
                {proj.description}
              </p>

              <div className="pt-8 border-t border-border">
                <p className="text-xs font-mono text-muted tabular-figures">
                  {proj.spec}
                </p>
              </div>

              <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-accent group-hover:text-foreground transition-colors">
                {proj.cta.label}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
