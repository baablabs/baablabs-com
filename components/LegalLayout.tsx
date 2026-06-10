import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/sections/Footer";

type LegalLayoutProps = {
  eyebrow: string;
  title: string;
  effectiveDate: string;
  intro: React.ReactNode;
  children: React.ReactNode;
  siblings?: { label: string; href: string }[];
};

export function LegalLayout({
  eyebrow,
  title,
  effectiveDate,
  intro,
  children,
  siblings,
}: LegalLayoutProps) {
  return (
    <>
      <Header />
      <main className="flex-1">
        <article className="section">
          <div className="container-baab">
            <div className="max-w-3xl">
              <p className="text-sm text-muted mb-6 tracking-wider uppercase">
                {eyebrow}
              </p>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.05] text-foreground">
                {title}
              </h1>
              <p className="mt-4 text-sm text-muted font-mono">
                Effective {effectiveDate}
              </p>

              <div className="mt-10 text-lg text-muted leading-relaxed">
                {intro}
              </div>

              <div className="mt-12 space-y-12 text-base text-muted leading-relaxed [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground [&_h2]:mb-4 [&_h2]:mt-0 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-foreground [&_h3]:mb-2 [&_h3]:mt-6 [&_a]:text-accent [&_a:hover]:text-foreground [&_strong]:text-foreground [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul]:space-y-2 [&_li]:marker:text-muted">
                {children}
              </div>

              {siblings && siblings.length > 0 && (
                <div className="mt-20 pt-8 border-t border-border">
                  <p className="text-xs uppercase tracking-wider text-muted mb-4">
                    Other legal documents
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {siblings.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        className="text-sm text-foreground hover:text-accent transition-colors border border-border hover:border-foreground px-4 py-2 rounded-md"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
