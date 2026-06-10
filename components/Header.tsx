import Link from "next/link";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { label: "Models", href: "/models" },
  { label: "NextBench", href: "/nextbench" },
  { label: "Playground", href: "/play" },
  { label: "About", href: "/about" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-bg/80 border-b border-border">
      <div className="container-baab flex items-center justify-between h-16">
        <Link href="/" aria-label="BaaB Labs home" className="flex items-center">
          <Logo height={26} priority />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm text-muted"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile compact nav: lead with the playground (the single thing
            a curious dev wants to click). GitHub stays in the footer. */}
        <nav aria-label="Primary mobile" className="md:hidden flex items-center gap-5 text-sm text-muted">
          <Link href="/nextbench" className="hover:text-foreground transition-colors">
            NextBench
          </Link>
          <Link href="/play" className="hover:text-foreground transition-colors">
            Try it
          </Link>
        </nav>
      </div>
    </header>
  );
}
