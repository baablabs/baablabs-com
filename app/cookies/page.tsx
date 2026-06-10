import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Cookies",
  description:
    "What cookies and similar technologies baablabs.com uses, why, and how to opt out. Short by design.",
  alternates: { canonical: "/cookies" },
};

const SIBLINGS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export default function CookiesPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Cookies"
      effectiveDate="June 10, 2026"
      siblings={SIBLINGS}
      intro={
        <p>
          We use as few cookies as we can get away with. This page lists
          everything baablabs.com sets in your browser, what each one does,
          and how to disable it.
        </p>
      }
    >
      <section>
        <h2>1. What &quot;cookies&quot; means here</h2>
        <p>
          A &quot;cookie&quot; is a small file a website stores in your
          browser. Other similar technologies include localStorage and
          sessionStorage. Throughout this page, &quot;cookies&quot; covers all
          of these.
        </p>
      </section>

      <section>
        <h2>2. What we currently set</h2>

        <h3>2.1 Essential</h3>
        <p>
          We do not set any essential cookies at this stage. The site has no
          accounts or sessions; the Playground does not require login.
        </p>

        <h3>2.2 Preferences</h3>
        <p>
          We do not currently store preferences in your browser. Dark mode is
          the only theme. If we add a theme switcher later, the chosen theme
          will be stored in <code>localStorage</code> on your device only,
          and never sent to our servers.
        </p>

        <h3>2.3 Analytics</h3>
        <p>
          If we have an analytics provider enabled, it is a
          privacy-respecting one. Specifically:
        </p>
        <ul>
          <li>No third-party advertising cookies.</li>
          <li>No cross-site tracking, no fingerprinting.</li>
          <li>
            Reports are aggregated — &quot;200 visitors read /nextbench this
            week&quot; — not personal profiles.
          </li>
        </ul>
        <p>
          Our current analytics provider, if active, is named in our{" "}
          <Link href="/privacy">Privacy Policy</Link> under
          &quot;Who we share it with&quot;.
        </p>

        <h3>2.4 Hosting cookies</h3>
        <p>
          Our hosting provider (Vercel) may set technical cookies to route
          requests, balance load, or protect against bot abuse. These are
          part of running a modern website, are tied to the request and not
          to you personally, and are not used for advertising.
        </p>
      </section>

      <section>
        <h2>3. What we do not set</h2>
        <ul>
          <li>Advertising or marketing cookies.</li>
          <li>Social-media tracking pixels.</li>
          <li>Cross-site identifiers or fingerprints.</li>
          <li>Anything you would call &quot;tracking you around the web&quot;.</li>
        </ul>
      </section>

      <section>
        <h2>4. How to disable cookies</h2>
        <p>
          You can disable cookies in your browser settings — search your
          browser&apos;s help for &quot;cookies&quot; or &quot;site data&quot;.
          Doing so should not affect the informational pages on baablabs.com.
          It may affect the Playground if we later add session-based features.
        </p>
      </section>

      <section>
        <h2>5. Changes</h2>
        <p>
          If we add or remove a category of cookie, we&apos;ll update this
          page with a new effective date. If the change is material — say,
          if we ever start using a non-privacy-respecting analytics
          provider — we&apos;ll surface that in the footer for at least
          thirty (30) days.
        </p>
      </section>

      <section>
        <h2>6. Contact</h2>
        <p>
          Questions about cookies:{" "}
          <Link href="mailto:hello@baablabs.com">hello@baablabs.com</Link>.
        </p>
      </section>
    </LegalLayout>
  );
}
