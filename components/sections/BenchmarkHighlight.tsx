import Link from "next/link";

/**
 * NextBench v0.2 (443 tasks, 12-model panel). The top-3 sit inside a 0.22pp
 * cluster: codestral 22B at 84.31, BaaB 1B at 84.20, qwen2.5-coder 7B at
 * 84.09. The parameter ratio is the headline; the rank ordering inside the
 * cluster is noise.
 */
const LEADERBOARD = [
  { rank: 1, model: "qwen3-coder:30b (MoE)", params: "30B", score: 88.7 },
  { rank: 2, model: "codestral:22b", params: "22B", score: 84.3 },
  { rank: 3, model: "BaaB Next 1B (Pretrain 2K)", params: "1B", score: 84.2, highlight: true },
  { rank: 4, model: "qwen2.5-coder:7b", params: "7B", score: 84.1 },
  { rank: 5, model: "BaaB Next 1B (Pretrain 4K)", params: "1B", score: 83.1, highlight: true },
];

export function BenchmarkHighlight() {
  return (
    <section className="section hairline">
      <div className="container-baab">
        <div className="max-w-3xl mb-16">
          <p className="text-sm text-muted mb-4 tracking-wider uppercase">
            Benchmark
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
            We had to build the
            <br />
            benchmark too.
          </h2>
          <p className="mt-6 text-lg text-muted leading-relaxed">
            We couldn&apos;t find a Next.js-specific benchmark anywhere, so we
            wrote one — 443 tasks at v0.2, scored by deterministic checks
            anyone can re-run. Then we ran it against twelve models. Here&apos;s
            where ours landed, statistically tied with a 22B general code
            model.
          </p>
        </div>

        {/* Hero metric */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-16">
          <div>
            <p className="text-sm text-muted mb-4 tracking-wider uppercase">
              NextBench v0.2 Score
            </p>
            <div className="flex items-baseline gap-3">
              <span className="text-[120px] md:text-[160px] font-bold tracking-tighter leading-none text-foreground tabular-figures">
                84.2
              </span>
              <span className="text-3xl text-muted font-medium tabular-figures">
                %
              </span>
            </div>
            <p className="mt-4 text-lg text-foreground">
              BaaB Next 1B <span className="text-muted">(Pretrain 2K)</span>
            </p>
            <p className="text-sm text-muted mt-1">
              Top-3 of 12 · tied within 0.22pp of a 22B general code model.
            </p>
          </div>

          {/* Mini leaderboard */}
          <div className="bg-surface border border-border rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <p className="text-xs text-muted tracking-wider uppercase font-medium">
                Top 5 · NextBench v0.2
              </p>
              <p className="text-xs text-muted font-mono">temp=0 · raw</p>
            </div>
            <table className="w-full text-sm tabular-figures">
              <thead className="text-muted">
                <tr className="text-xs uppercase tracking-wider">
                  <th className="text-left px-6 py-3 font-medium">#</th>
                  <th className="text-left px-6 py-3 font-medium">Model</th>
                  <th className="text-right px-6 py-3 font-medium">Params</th>
                  <th className="text-right px-6 py-3 font-medium">Score</th>
                </tr>
              </thead>
              <tbody>
                {LEADERBOARD.map((row) => (
                  <tr
                    key={row.rank}
                    className={`border-t border-border ${
                      row.highlight ? "bg-accent/[0.06]" : ""
                    }`}
                  >
                    <td className="px-6 py-4 text-muted font-mono">{row.rank}</td>
                    <td className={`px-6 py-4 ${row.highlight ? "text-foreground font-medium" : "text-foreground"}`}>
                      {row.model}
                    </td>
                    <td className="px-6 py-4 text-right text-muted font-mono">
                      {row.params}
                    </td>
                    <td className={`px-6 py-4 text-right font-mono ${row.highlight ? "text-foreground font-medium" : "text-foreground"}`}>
                      {row.score.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <Link
          href="/nextbench"
          className="inline-flex items-center gap-2 text-accent hover:text-foreground transition-colors text-sm"
        >
          See the full leaderboard and methodology →
        </Link>
      </div>
    </section>
  );
}
