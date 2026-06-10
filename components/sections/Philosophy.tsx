const PRINCIPLES = [
  {
    title: "Small enough to understand",
    body: "A 1B model is something one person can train, inspect, and ship. Bigger isn't always better — it's sometimes just bigger.",
  },
  {
    title: "Narrow enough to measure",
    body: "Next.js completion is a real, falsifiable target. We can build a benchmark for it. We can tell when we're improving and when we're not.",
  },
  {
    title: "Open enough to trust",
    body: "Weights on Hugging Face. Benchmark on GitHub. Eval outputs in the repo. If you don't believe a number, re-run it on your laptop.",
  },
];

export function Philosophy() {
  return (
    <section className="section hairline">
      <div className="container-baab">
        <div className="max-w-3xl mb-16">
          <p className="text-sm text-muted mb-4 tracking-wider uppercase">
            Why this exists
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
            Smaller. Sharper.
            <br />
            More honest.
          </h2>
          <div className="mt-8 space-y-4 text-lg text-muted leading-relaxed">
            <p>
              Most language models are trained to do everything, and graded by
              benchmarks that grade everything in general and nothing in
              particular.
            </p>
            <p>
              We're trying the other thing — picking one job, training a model
              to do it, and building the measurement that catches us if we&apos;re
              fooling ourselves.
            </p>
            <p className="text-foreground">
              The current job is Next.js completion. The current model is BaaB
              Next 1B. The measurement is NextBench.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border rounded-lg overflow-hidden">
          {PRINCIPLES.map((p) => (
            <div
              key={p.title}
              className="bg-surface p-8 hover:bg-bg transition-colors"
            >
              <h3 className="text-xl font-medium text-foreground mb-3">
                {p.title}
              </h3>
              <p className="text-muted leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
