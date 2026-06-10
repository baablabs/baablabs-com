import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "About — How a 1B model got built without a CS degree",
  description:
    "The origin story of BaaB Labs and BaaB Next, written by Syed Asif Sultan after the model finished training at 3:25am on May 9, 2026.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "No CS degree. No team. No budget. I trained a 1B model that outperformed models 22× its size.",
    description:
      "The origin story of BaaB Next 1B, written by Syed Asif Sultan after the model finished training at 3:25am on May 9, 2026.",
    url: "https://baablabs.com/about",
  },
};

const V01_LEADERBOARD = [
  { rank: 1, model: "qwen3-coder:30b", params: "30B", score: 93.1 },
  { rank: 2, model: "BaaB Next 1B (Pretrain 2K)", params: "1B", score: 91.4, highlight: true },
  { rank: 3, model: "codestral:22b", params: "22B", score: 90.0 },
  { rank: 4, model: "qwen2.5-coder:7b", params: "7B", score: 89.2 },
  { rank: 5, model: "qwen2.5-coder:3b", params: "3B", score: 88.5 },
  { rank: 6, model: "codegemma:2b", params: "2B", score: 85.4 },
  { rank: 7, model: "qwen2.5-coder:1.5b", params: "1.5B", score: 85.4 },
  { rank: 8, model: "starcoder2:3b", params: "3B", score: 83.8 },
  { rank: 9, model: "granite-code:8b", params: "8B", score: 83.1 },
  { rank: 10, model: "granite-code:3b", params: "3B", score: 82.4 },
  { rank: 11, model: "deepseek-coder:1.3b", params: "1.3B", score: 73.0 },
];

const V01_CATEGORY = [
  { name: "route handlers", baab: 96, qwen30: 97, codestral: 95 },
  { name: "server actions", baab: 93, qwen30: 93, codestral: 91 },
  { name: "auth", baab: 94, qwen30: 94, codestral: 92 },
  { name: "react / hooks", baab: 97, qwen30: 96, codestral: 93 },
  { name: "tailwind", baab: 87, qwen30: 90, codestral: 88 },
  { name: "typescript", baab: 86, qwen30: 91, codestral: 89 },
];

const V01_SIGNALS = [
  { name: "regex_hit", baab: 99.7, qwen30: 99.5 },
  { name: "no_forbidden", baab: 98.6, qwen30: 98.9 },
  { name: "pattern_hit", baab: 72.0, qwen30: 78.0 },
  { name: "length_ok", baab: 95.4, qwen30: 95.7 },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* HERO */}
        <section className="section">
          <div className="container-baab">
            <div className="max-w-3xl">
              <p className="text-sm text-muted mb-6 tracking-wider uppercase">
                Origin story · written May 9, 2026
              </p>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter leading-[1.05] text-foreground">
                No CS degree. No team. No budget.
                <br />
                <span className="text-muted">
                  I trained a 1B language model that outperformed models 22× its size.
                </span>
              </h1>

              <p className="mt-8 text-lg text-muted leading-relaxed">
                Originally published on{" "}
                <Link
                  href="https://www.linkedin.com/in/syedasifsultan"
                  className="text-accent hover:text-foreground"
                  target="_blank"
                  rel="noopener"
                >
                  LinkedIn
                </Link>{" "}
                a few hours after the final checkpoint saved. Reproduced here
                verbatim. A short update on what&apos;s changed since (BaaB Labs
                as an entity, NextBench v0.2, where the model sits now) sits at
                the bottom.
              </p>

              <p className="mt-4 text-sm text-muted">
                — Syed Asif Sultan
              </p>
            </div>
          </div>
        </section>

        {/* ARTICLE — verbatim */}
        <article className="section hairline">
          <div className="container-baab">
            <div className="max-w-3xl text-lg text-muted leading-relaxed [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground [&_h2]:mt-12 [&_h2]:mb-5 [&_p]:mb-5 [&_strong]:text-foreground [&_a]:text-accent [&_a:hover]:text-foreground">

              <p className="text-foreground">
                I build tools for vibe coders. Starting with the one that stops
                your AI code from embarrassing you in production.
              </p>

              <p>I don&apos;t even know where to start with this.</p>

              <p>
                It&apos;s been a long night. The final checkpoint saved at 3:25am
                and I&apos;ve been running evaluations since then and I genuinely
                cannot sleep because of what I&apos;m looking at right now and I
                just need to tell someone.
              </p>

              <p>So. Hey. Let me tell you what just happened.</p>

              <h2>A little bit about me first</h2>

              <p>
                I&apos;m 40. I work a regular remote job. I have never written a
                line of code from scratch in my life. What I have done, for
                years before anyone had a name for it, is describe what I want
                to AI, take the generated code, paste it into Notepad, and make
                things work through sheer stubbornness. WordPress plugins,
                Chrome extensions, tools for my own use. One of those plugins
                made it onto AppSumo as a select product about two years ago. I
                built the whole thing that way.
              </p>

              <p>That&apos;s my entire technical background. That&apos;s where I&apos;m coming from.</p>

              <p>
                About a year ago I got completely obsessed with how language
                models actually work. Not using them. Understanding them.
                Building one. I wanted to know if someone like me could
                actually do it.
              </p>

              <p>
                So I started learning. Reading everything I could find. Running
                experiments. Breaking things. Figuring out why they broke.
              </p>

              <h2>Seven practice runs</h2>

              <p>
                I want to be honest about what the early phase looked like
                because I think people gloss over this part.
              </p>

              <p>
                I ran seven practice experiments on my M1 MacBook Air just to
                understand what I was looking at. Not seven failures. Seven
                runs where I was genuinely asking basic questions like: what
                does training loss actually mean? Why is it exploding? What&apos;s
                a tokenizer? What is a learning rate, actually?
              </p>

              <p>
                Each run taught me something. I broke things on purpose. I
                broke things by accident. I read papers I barely understood. I
                asked Claude and ChatGPT to explain concepts to me at 2am. I
                kept going.
              </p>

              <p>
                By the time I felt ready to do a real training run, I needed
                real hardware. Two RTX 5090 GPUs, rented on a cloud service
                called Vast.ai at $0.856 an hour.
              </p>

              <h2>Getting the hardware</h2>

              <p>
                To generate training data locally I needed a machine powerful
                enough to run AI models overnight. I&apos;d been doing
                everything on an M1 MacBook Air. That wasn&apos;t going to cut
                it anymore.
              </p>

              <p>
                I decided on a MacBook Pro M5 Pro — 48GB unified memory, 1TB
                storage, the machine that could actually run local models fast
                enough to matter. The price tag was 3.39 lakh rupees.
              </p>

              <p>
                I couldn&apos;t afford that on my own. So I figured it out the
                way you figure things out when you really want something.
              </p>

              <p>
                I found a college ID discount and saved 34,000. My boss, who I
                genuinely need to thank here because he didn&apos;t have to do
                this, contributed around 1 lakh. My wife put in 50,000 from
                her savings. I got the rest on installments.
              </p>

              <p>
                I want to sit with that for a second. My boss believed in this
                enough to put money behind it. My wife believed in this enough
                to put our family savings behind it. I felt that weight every
                single day of this process. Still feel it. The least I could
                do was make it work.
              </p>

              <h2>What I actually built</h2>

              <p>
                The model is 1 billion parameters, trained specifically for
                modern web development. Next.js, React, TypeScript, Tailwind
                CSS, Prisma, authentication systems, Stripe payments. Real
                production patterns that real developers write every day, not
                toy examples.
              </p>

              <p>
                The training data was 34 billion tokens, curated specifically
                for these workflows. Generating that data was its own
                adventure. I ran local AI models on my Mac overnight, batch by
                batch, to create training examples. Uploading the data from my
                home internet took hours. Every single bottleneck in this
                process was a money problem, not a methodology problem. More
                budget, more speed. But I was working with what I had.
              </p>

              <p>
                Then I started the main training run. 35,000 steps. 313
                milliseconds per step. Thirteen days of continuous training
                on those two GPUs.
              </p>

              <p>
                The whole thing, GPUs plus data generation, cost under a
                thousand dollars.
              </p>

              <h2>3:25am</h2>

              <p>I&apos;ve been staring at this screenshot since it happened.</p>

              {/* Training screenshot — terminal-styled */}
              <div className="my-8 rounded-lg overflow-hidden border border-border bg-bg/50">
                <div className="px-4 py-2 border-b border-border bg-surface text-xs font-mono text-muted flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-warning/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-warning/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-success/60" />
                  <span className="ml-3">run8_1b · training terminal · 3:25am</span>
                </div>
                <div className="p-5 font-mono text-sm text-foreground/85 leading-relaxed">
                  <div>iter 34,580 (3.13e-04 lr) | loss 0.584 | val 0.584 | ppl 1.794</div>
                  <div className="text-muted">  step 34579/34580 · 313ms/step · 13d 2h 14m elapsed</div>
                  <div className="mt-3 text-success">
                    Saving checkpoint to /workspace/checkpoints/run8_1b/final/lit_model.pth
                  </div>
                  <div className="mt-3 text-muted">DONE.</div>
                </div>
              </div>

              <p>
                That&apos;s 34,580 steps. Over 4 billion iterations of the
                training loop. 33,999,994,880 tokens processed. 1,143,770
                seconds of continuous training across 13 days on two GPUs.
                Every single step took about 313 milliseconds. I watched
                thousands of those steps go by, day after day, checking in
                between work, checking before bed, waking up and checking
                again.
              </p>

              <p>And then at 3:25am the last one finished.</p>

              <p className="text-foreground">
                &quot;Saving checkpoint to /workspace/checkpoints/run8_1b/final/lit_model.pth&quot;
              </p>

              <p>
                I took multiple photos of the terminal on my phone. I don&apos;t
                know why exactly. It felt like something I needed a souvenir
                of. Like when you finish something you weren&apos;t sure you
                could finish and you just need to hold the moment for a
                second before it becomes normal.
              </p>

              <p>Is it really done? Did I actually pull this off? Am I reading this right?</p>

              <p>
                Val loss: 0.584. Perplexity: 1.794. I didn&apos;t fully know
                what those numbers meant for real-world performance. The only
                way to find out was to run the evaluation.
              </p>

              <p>So I did.</p>

              <h2>The evaluation</h2>

              <p>This is the part I keep staring at.</p>

              <p>
                I ran the model against 355 prompts covering every major
                category of modern web development. Route handlers, server
                actions, authentication, forms, React hooks, Next.js pages,
                Stripe webhooks, Prisma database queries, TypeScript types,
                Tailwind components. Each prompt evaluated automatically with
                the same script and the same rules for every model. No special
                treatment for anyone.
              </p>

              <p>
                I compared it against 10 other models ranging from 1.3 billion
                to 30 billion parameters, including production models from
                major AI labs that have gone through full fine-tuning
                pipelines. My model has had none of that. This is raw
                pretraining. No instruction tuning. No fine-tuning. No RLHF.
                Nothing.
              </p>

              <p>Here&apos;s what came back.</p>

              {/* EVIDENCE 1 — v0.1 leaderboard */}
              <div className="my-10 bg-surface border border-border rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-border flex items-center justify-between">
                  <p className="text-xs text-muted tracking-wider uppercase font-medium">
                    NextBench v0.1 · 11-model ranking · May 2026
                  </p>
                  <p className="text-xs text-muted font-mono">temp=0 · top_k=1 · raw</p>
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
                    {V01_LEADERBOARD.map((row) => (
                      <tr
                        key={row.rank}
                        className={`border-t border-border ${row.highlight ? "bg-accent/[0.10]" : ""}`}
                      >
                        <td className="px-6 py-3 text-muted font-mono">{row.rank}</td>
                        <td className={`px-6 py-3 ${row.highlight ? "text-foreground font-medium" : "text-foreground"}`}>
                          {row.model}
                        </td>
                        <td className="px-6 py-3 text-right text-muted font-mono">{row.params}</td>
                        <td className={`px-6 py-3 text-right font-mono ${row.highlight ? "text-foreground font-medium" : "text-foreground"}`}>
                          {row.score.toFixed(1)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p>
                <strong>2nd out of 11.</strong>
              </p>

              <p>
                91.4% on 1,298 out of 1,420 checks. Beaten only by
                qwen3-coder 30B, a 30 billion parameter model, which is 30
                times the size of mine. Everything else is below it. Codestral
                22B from Mistral at 90%. qwen2.5-coder 7B at 89.2%. Nine
                models in total sitting below a 1 billion parameter model that
                hasn&apos;t been fine-tuned yet.
              </p>

              {/* EVIDENCE 2 — parameter efficiency */}
              <div className="my-10 bg-surface border border-border rounded-lg p-6">
                <p className="text-xs text-muted tracking-wider uppercase font-medium mb-4">
                  Parameter efficiency — score vs size
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {[
                    { name: "BaaB Next 1B (us)", params: "1B", score: 91.4, hl: true },
                    { name: "qwen3-coder 30B", params: "30B", score: 93.1 },
                    { name: "codestral 22B", params: "22B", score: 90.0 },
                    { name: "qwen2.5-coder 7B", params: "7B", score: 89.2 },
                    { name: "qwen2.5-coder 3B", params: "3B", score: 88.5 },
                    { name: "starcoder2 3B", params: "3B", score: 83.8 },
                  ].map((m) => (
                    <div key={m.name} className={`p-4 rounded-md ${m.hl ? "bg-accent/[0.10] border border-accent/30" : "border border-border"}`}>
                      <div className="flex justify-between items-baseline">
                        <span className={`text-sm ${m.hl ? "text-foreground font-medium" : "text-foreground"}`}>{m.name}</span>
                        <span className="text-xs text-muted font-mono">{m.params}</span>
                      </div>
                      <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-2xl font-semibold text-foreground tabular-figures">{m.score.toFixed(1)}%</span>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-sm text-muted leading-relaxed">
                  Each card is a model. The blue card is ours: 1B parameters,
                  91.4%. Every model with more parameters scores lower except
                  the 30B model. The gap between our 1B and the nearest
                  comparable model is not small.
                </p>
              </div>

              <p>
                That chart tells the real story. That blue card on the left is
                my model. One billion parameters, 91.4%. Everything else with
                more parameters is scoring lower except the 30 billion
                parameter model. The gap between my 1B and the nearest
                comparable model is not small.
              </p>

              <p>Now look at the category breakdown.</p>

              {/* EVIDENCE 3 — category breakdown */}
              <div className="my-10 bg-surface border border-border rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-border">
                  <p className="text-xs text-muted tracking-wider uppercase font-medium">
                    Per-category · BaaB Next 1B vs codestral 22B vs qwen3-coder 30B
                  </p>
                </div>
                <table className="w-full text-sm tabular-figures">
                  <thead className="text-muted">
                    <tr className="text-xs uppercase tracking-wider">
                      <th className="text-left px-6 py-3 font-medium">Category</th>
                      <th className="text-right px-6 py-3 font-medium">BaaB 1B</th>
                      <th className="text-right px-6 py-3 font-medium">codestral 22B</th>
                      <th className="text-right px-6 py-3 font-medium">qwen3-coder 30B</th>
                    </tr>
                  </thead>
                  <tbody>
                    {V01_CATEGORY.map((row) => (
                      <tr key={row.name} className="border-t border-border">
                        <td className="px-6 py-3 text-foreground">{row.name}</td>
                        <td className="px-6 py-3 text-right text-foreground font-medium font-mono">{row.baab}%</td>
                        <td className="px-6 py-3 text-right text-muted font-mono">{row.codestral}%</td>
                        <td className="px-6 py-3 text-right text-muted font-mono">{row.qwen30}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p>
                Route handler tasks, which are essentially the API endpoints
                that power a Next.js application, my model leads every single
                model in the comparison at 96%. Server actions, which is the
                modern way Next.js handles form submissions and data
                mutations without writing separate API routes, it ties with
                the 30B model at 93% and beats everything else. Authentication
                patterns, same thing, tied with the 30B at 94%.
              </p>

              <p>
                The categories where the 30B pulls ahead are general coding
                patterns that any large model has seen billions of times.
                Those gaps close with fine-tuning, which is the next phase of
                training.
              </p>

              {/* EVIDENCE 4 — signal breakdown */}
              <div className="my-10 bg-surface border border-border rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-border">
                  <p className="text-xs text-muted tracking-wider uppercase font-medium">
                    Signal breakdown · where the gap is
                  </p>
                </div>
                <table className="w-full text-sm tabular-figures">
                  <thead className="text-muted">
                    <tr className="text-xs uppercase tracking-wider">
                      <th className="text-left px-6 py-3 font-medium">Signal</th>
                      <th className="text-right px-6 py-3 font-medium">BaaB 1B</th>
                      <th className="text-right px-6 py-3 font-medium">qwen3-coder 30B</th>
                      <th className="text-right px-6 py-3 font-medium">Gap</th>
                    </tr>
                  </thead>
                  <tbody>
                    {V01_SIGNALS.map((s) => (
                      <tr key={s.name} className="border-t border-border">
                        <td className="px-6 py-3 text-foreground font-mono">{s.name}</td>
                        <td className="px-6 py-3 text-right text-foreground font-medium font-mono">{s.baab.toFixed(1)}%</td>
                        <td className="px-6 py-3 text-right text-muted font-mono">{s.qwen30.toFixed(1)}%</td>
                        <td className={`px-6 py-3 text-right font-mono ${(s.baab - s.qwen30) >= 0 ? "text-success" : "text-warning"}`}>
                          {(s.baab - s.qwen30) >= 0 ? "+" : ""}
                          {(s.baab - s.qwen30).toFixed(1)}pp
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p>
                This one matters because it shows where the gap actually is.
                The model structure is almost perfect, 99.7% on regex hit
                which means the code it generates has the right shape. It
                avoids bad patterns 98.6% of the time. The only meaningful
                gap to the 30B model is on pattern hit, whether it includes
                every specific required term in its output, 72% versus 78%.
                That specific thing is exactly what the next training phase,
                called supervised fine-tuning, is designed to fix. After that
                the projection is 95% or higher overall.
              </p>

              <p>
                I&apos;ll write a full technical breakdown once the complete
                training is done. There&apos;s still more to do.
              </p>

              <h2>What this means</h2>

              <p>I&apos;m still processing it honestly.</p>

              <p>
                Someone with no CS degree, no data science background, no
                formal training of any kind, working from a home office, using
                AI tools to write code he doesn&apos;t fully understand, just
                trained a domain-specific language model that ranks above
                production models from major AI labs on the thing it was
                specifically built for.
              </p>

              <p>
                The total compute budget was under a thousand dollars. My
                wife&apos;s savings and installment payments on a Mac.
              </p>

              <p>
                This isn&apos;t a story about being exceptional. I want to be
                really clear about that. I am not exceptional at this. I just
                could not stop being curious about it, and the tools that
                exist right now made it possible to keep going even when I
                didn&apos;t know what I was doing.
              </p>

              <p>
                I ran seven practice experiments to understand the basics. I
                broke things constantly. I asked AI to explain things to me
                at 2am. I kept going.
              </p>

              <p>
                If you&apos;ve been putting something off because you don&apos;t
                have the right background or the right resources or you think
                it&apos;s too late, I genuinely don&apos;t know what to tell
                you except that I&apos;m sitting here at whatever time this
                is, looking at these results, and it still doesn&apos;t feel
                real.
              </p>

              <p className="text-foreground">
                Something is coming. Stay tuned.
              </p>
            </div>
          </div>
        </article>

        {/* POSTSCRIPT — what's changed since May */}
        <section className="section hairline bg-surface/40">
          <div className="container-baab">
            <div className="max-w-3xl">
              <p className="text-sm text-muted mb-4 tracking-wider uppercase">
                Postscript · June 2026
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-tight">
                What&apos;s happened since.
              </h2>

              <div className="mt-10 space-y-6 text-lg text-muted leading-relaxed">
                <p>
                  A few things changed in the month after that post. The
                  important ones:
                </p>

                <p>
                  <strong>BaaB Labs is now a thing.</strong> It started as a
                  byline; it&apos;s now the organisation behind the model, the
                  benchmark, and the playground. Same person. Same one
                  computer. Just a name to put on the work.
                </p>

                <p>
                  <strong>NextBench is now public.</strong> The 355-prompt
                  evaluation suite from May became a public, open-source,
                  open-licensed benchmark — sitting at{" "}
                  <Link href="/nextbench">baablabs.com/nextbench</Link>,{" "}
                  <Link
                    href="https://github.com/baablabs/nextbench"
                    target="_blank"
                    rel="noopener"
                    className="text-accent hover:text-foreground"
                  >
                    github.com/baablabs/nextbench
                  </Link>
                  , and{" "}
                  <Link
                    href="https://huggingface.co/datasets/baablabs/nextbench"
                    target="_blank"
                    rel="noopener"
                    className="text-accent hover:text-foreground"
                  >
                    huggingface.co/datasets/baablabs/nextbench
                  </Link>
                  . v0.2 ships with 443 tasks across 16 categories.
                </p>

                <p>
                  <strong>The leaderboard moved.</strong> v0.2 added three new
                  categories — testing, performance, and TypeScript edge cases —
                  that the model hadn&apos;t seen during pretraining. On the
                  harder corpus and with one more model added to the panel,
                  BaaB Next 1B sits at #3 of 12, clustered inside a 0.22-point
                  band with codestral 22B (#2) and qwen2.5-coder 7B (#4).
                  Honest reading: a 1B specialist is statistically tied with a
                  22B general code model at the top. <strong>And among models
                  under 10 billion parameters, BaaB Next 1B is the top scorer
                  on the benchmark</strong> — ahead of qwen2.5-coder 7B,
                  granite-code 8B, and every other coding model in that size
                  range. That&apos;s the framing the homepage now leads with.
                </p>

                <p>
                  <strong>SFT is the next step.</strong> The pattern-hit
                  signal — the one closing 6pp with the 30B model — is what
                  supervised fine-tuning is designed to fix. That run is
                  underway. Whether it pulls BaaB back into #2 on v0.2 is
                  the experiment we&apos;re running next.
                </p>

                <p>
                  Everything else from the article — the seven practice runs,
                  the M1 MacBook Air, the 3.39 lakh M5 Pro, the wife&apos;s
                  savings, the boss who chipped in, the 3:25am moment — is
                  the same. None of it gets edited because the world
                  shifted.
                </p>
              </div>

              <div className="mt-12 flex flex-wrap gap-3">
                <Link
                  href="/models/baab-next"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-accent hover:bg-accent-hover transition-colors text-foreground font-medium text-sm"
                >
                  See the model spec
                </Link>
                <Link
                  href="/nextbench"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-border hover:border-foreground transition-colors text-foreground font-medium text-sm"
                >
                  See current leaderboard
                </Link>
                <Link
                  href="/play"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-border hover:border-foreground transition-colors text-foreground font-medium text-sm"
                >
                  Try the model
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
