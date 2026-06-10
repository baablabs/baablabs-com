import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const RESEARCH_POSTS = [
  {
    title: "Building NextBench",
    excerpt:
      "Why we built it, why scoring is deterministic, why there's no LLM judge. The choices that make a small benchmark trustworthy.",
    href: "/nextbench",
    tag: "Live",
    external: false,
  },
  {
    title: "Training a 1B Next.js model",
    excerpt:
      "What it actually takes to pretrain a domain-specialist on a single 5090. The runs, the loss curves, the parts that didn't work.",
    href: "/about",
    tag: "Story",
    external: false,
  },
  {
    title: "The 2K → 4K context extension",
    excerpt:
      "1.3B tokens of continued pretraining, 19 hours on one GPU, and the hidden cost of longer context windows for small models.",
    href: "/models/baab-next",
    tag: "Inside the model",
    external: false,
  },
];

export function LatestResearch() {
  return (
    <section className="section hairline">
      <div className="container-baab">
        <div className="max-w-3xl mb-16">
          <p className="text-sm text-muted mb-4 tracking-wider uppercase">
            Writing
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
            What we&apos;ve learned
            <br />
            along the way.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RESEARCH_POSTS.map((post) => (
            <Link
              key={post.title}
              href={post.href}
              className="group block bg-surface border border-border rounded-lg p-8 hover:border-foreground transition-colors"
              {...(post.external ? { target: "_blank", rel: "noopener" } : {})}
            >
              <div className="flex items-center justify-between mb-6">
                <span
                  className={`text-xs font-mono tracking-wider uppercase ${
                    post.tag === "Live" ? "text-success" : "text-muted"
                  }`}
                >
                  {post.tag}
                </span>
                <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-medium text-foreground mb-3 group-hover:text-accent transition-colors leading-snug">
                {post.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {post.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
