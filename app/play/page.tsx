import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";
import { Playground } from "./Playground";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Try BaaB Next, a 1B Next.js code completion model. Paste code, hit complete, see what comes back. No signup, no chat, no setup.",
  alternates: { canonical: "/play" },
  openGraph: {
    title: "BaaB Next Playground",
    description:
      "Paste code. Complete. Read the output. No signup, no chat history.",
    url: "https://baablabs.com/play",
  },
};

export default function PlayPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="pt-16 pb-12">
          <div className="container-baab">
            <div className="max-w-3xl">
              <p className="text-sm text-muted mb-4 tracking-wider uppercase">
                Playground
              </p>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tighter leading-[1.05] text-foreground">
                Paste code. Hit complete.
              </h1>
              <p className="mt-6 text-lg text-muted leading-relaxed">
                You&apos;re using BaaB Next 1B — the model on the homepage. No
                account, no chat history, no agent loops, no settings to
                figure out. Just the model, doing the one thing it was
                trained for.
              </p>
            </div>
          </div>
        </section>

        <Playground />

        <section className="section hairline">
          <div className="container-baab">
            <div className="max-w-3xl space-y-6">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-foreground mb-3">
                  Tips for getting useful completions
                </h2>
                <ul className="space-y-3 text-muted leading-relaxed">
                  <li>
                    <span className="text-foreground">Give it a real prefix.</span>{" "}
                    Imports, a function signature, a partial JSX block —
                    something a real file would actually look like up to the
                    cursor.
                  </li>
                  <li>
                    <span className="text-foreground">Stop somewhere meaningful.</span>{" "}
                    Mid-statement endings give the cleanest completions
                    (right after <code>return</code>, right after an open
                    brace, right before a missing prop).
                  </li>
                  <li>
                    <span className="text-foreground">Don&apos;t expect chat.</span>{" "}
                    Don&apos;t write &quot;please complete this&quot; — the model
                    is an autocomplete head, not an assistant. Asking it
                    questions gets you confused completions.
                  </li>
                </ul>
              </div>

              <div className="pt-8 border-t border-border">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground mb-3">
                  What we log
                </h2>
                <p className="text-muted leading-relaxed">
                  Prompt length, completion length, latency, and whether you
                  hit complete again. That&apos;s it. No accounts, no IPs
                  retained, no prompt content stored long-term. We use this
                  to figure out what to train next. Full detail in{" "}
                  <Link href="/privacy" className="text-accent hover:text-foreground">
                    Privacy
                  </Link>.
                </p>
              </div>

              <div className="pt-8 border-t border-border">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground mb-3">
                  Want it in your editor instead?
                </h2>
                <p className="text-muted leading-relaxed">
                  A VS Code extension is on the roadmap — same model, same
                  completions, but inside the editor you actually use.{" "}
                  <Link href="/about" className="text-accent hover:text-foreground">
                    Read what&apos;s next
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
