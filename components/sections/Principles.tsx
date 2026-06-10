const PRINCIPLES = [
  {
    n: "01",
    title: "Publish what you find",
    body: "Every eval run, every leaderboard, every checkpoint. If we can't show our work, we don't trust the result either.",
  },
  {
    n: "02",
    title: "Measure before you ship",
    body: "Deterministic checks first. If we can't write a test that catches it, we don't claim it.",
  },
  {
    n: "03",
    title: "Build it in the open",
    body: "Real commits on GitHub. Real weights on Hugging Face. If the artifacts aren't public, the claim doesn't count.",
  },
  {
    n: "04",
    title: "Useful beats impressive",
    body: "A small model that works is more interesting than a big model that almost works. We optimize for the first thing.",
  },
];

export function Principles() {
  return (
    <section className="section hairline">
      <div className="container-baab">
        <div className="max-w-3xl mb-16">
          <p className="text-sm text-muted mb-4 tracking-wider uppercase">
            How we work
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
            Four rules we
            <br />
            actually follow.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-lg overflow-hidden">
          {PRINCIPLES.map((p) => (
            <div
              key={p.n}
              className="bg-surface p-10 hover:bg-bg transition-colors"
            >
              <span className="text-sm font-mono text-muted">{p.n}</span>
              <h3 className="text-2xl font-medium text-foreground mt-4 mb-3">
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
