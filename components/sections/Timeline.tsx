/**
 * Research timeline: condensed from CONTEXT.md.
 * Each entry should be one short, factual line — no marketing.
 */
const MILESTONES = [
  {
    label: "Run 1",
    date: "2025",
    title: "Pipeline validated",
    detail: "30M parameters · 74M tokens · val loss 1.38.",
  },
  {
    label: "Run 3",
    date: "2025",
    title: "Scale established",
    detail: "200M parameters · 5B tokens · val loss 1.19.",
  },
  {
    label: "Run 5",
    date: "2025",
    title: "Baseline established",
    detail: "200M · 5B tokens · 60% on internal 45-prompt eval.",
  },
  {
    label: "Run 7",
    date: "Early 2026",
    title: "Specialist viability proven",
    detail: "354M · 7B tokens · 83% eval — matched 22B–30B general code models.",
  },
  {
    label: "Run 8",
    date: "May 2026",
    title: "BaaB Next 1B base",
    detail:
      "1B parameters · 34B tokens · val loss 0.584 · 95.5% on internal eval, 91.4% on NextBench.",
    accent: true,
  },
  {
    label: "CPT 4K",
    date: "May 2026",
    title: "Context extension",
    detail: "2K → 4K context · 1.31B tokens · val loss 0.373.",
    accent: true,
  },
  {
    label: "SFT v1",
    date: "Planned",
    title: "Instruction tuning",
    detail: "Built on the CPT 4K base. Coming next.",
    upcoming: true,
  },
];

export function Timeline() {
  return (
    <section id="timeline" className="section hairline">
      <div className="container-baab">
        <div className="max-w-3xl mb-16">
          <p className="text-sm text-muted mb-4 tracking-wider uppercase">
            How we got here
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
            Eight runs. One year.
            <br />
            Loss curve at the bottom.
          </h2>
          <p className="mt-6 text-lg text-muted leading-relaxed">
            We didn&apos;t arrive at a 1B specialist by accident. Eight
            pretraining runs over a year, each one cheaper to mess up than the
            last, each one a little better than the previous. Here&apos;s the
            ladder.
          </p>
        </div>

        <ol className="relative border-l border-border ml-2 max-w-3xl">
          {MILESTONES.map((m) => (
            <li key={m.label} className="ml-8 mb-12 last:mb-0">
              <span
                className={`absolute -left-[7px] mt-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                  m.upcoming
                    ? "bg-bg border-border"
                    : m.accent
                    ? "bg-accent border-accent"
                    : "bg-foreground border-foreground"
                }`}
              />
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-muted">
                  {m.label}
                </span>
                <span className="text-xs text-muted">·</span>
                <span className="text-xs text-muted">{m.date}</span>
              </div>
              <h3
                className={`text-xl font-medium mb-2 ${
                  m.upcoming ? "text-muted" : "text-foreground"
                }`}
              >
                {m.title}
              </h3>
              <p className="text-muted leading-relaxed font-mono text-sm tabular-figures">
                {m.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
