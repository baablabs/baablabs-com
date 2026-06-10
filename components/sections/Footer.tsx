import Link from "next/link";
import { Logo } from "../Logo";

const LINK_GROUPS = [
  {
    title: "Products",
    links: [
      { label: "BaaB Next", href: "/models/baab-next" },
      { label: "NextBench", href: "/nextbench" },
      { label: "Playground", href: "/play" },
    ],
  },
  {
    title: "Open source",
    links: [
      { label: "GitHub", href: "https://github.com/baablabs", external: true },
      { label: "Hugging Face", href: "https://huggingface.co/baablabs", external: true },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/baablabs", external: true },
      { label: "Contact", href: "mailto:hello@baablabs.com" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Cookies", href: "/cookies" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="container-baab py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand column */}
          <div className="md:col-span-4">
            <Logo height={28} />
            <p className="mt-6 text-foreground font-medium">
              A small team. A specific bet.
            </p>
            <p className="mt-3 text-sm text-muted max-w-sm leading-relaxed">
              We build small specialist language models and the benchmarks that
              prove they work. If that sounds interesting, the door is open.
            </p>
          </div>

          {/* Link columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {LINK_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-xs uppercase tracking-wider text-muted font-medium mb-4">
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-foreground hover:text-accent transition-colors"
                        {...("external" in link && link.external
                          ? { target: "_blank", rel: "noopener" }
                          : {})}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} BaaB Labs. Operated as a sole
            proprietorship by Syed Asif Sultan, India.
          </p>
          <p className="text-xs text-muted">
            Open weights. Open benchmark. No catch.
          </p>
        </div>
      </div>
    </footer>
  );
}
