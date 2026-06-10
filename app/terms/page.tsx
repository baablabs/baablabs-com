import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing your use of baablabs.com, the BaaB Next playground, NextBench, and BaaB Labs models. Plain-language terms under Indian law.",
  alternates: { canonical: "/terms" },
};

const SIBLINGS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookies", href: "/cookies" },
];

export default function TermsPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Terms of Service"
      effectiveDate="June 10, 2026"
      siblings={SIBLINGS}
      intro={
        <>
          <p>
            These Terms of Service (&quot;Terms&quot;) govern your use of
            baablabs.com, the BaaB Next playground at baablabs.com/play, the
            NextBench documentation pages, and any model weights, datasets, or
            code we publish under the BaaB Labs name (collectively, the
            &quot;Services&quot;). They&apos;re written in plain language; the
            terms underneath comply with the Indian Information Technology
            Act, 2000 and the Indian Contract Act, 1872.
          </p>
          <p>
            By using the Services, you agree to these Terms. If you don&apos;t
            agree, please don&apos;t use the Services.
          </p>
        </>
      }
    >
      <section>
        <h2>1. Who we are</h2>
        <p>
          The Services are operated by <strong>BaaB Labs</strong>, a sole
          proprietorship operated by <strong>Syed Asif Sultan</strong>, India
          (&quot;BaaB Labs&quot;, &quot;we&quot;, &quot;us&quot;,
          &quot;our&quot;). Contact:{" "}
          <Link href="mailto:hello@baablabs.com">hello@baablabs.com</Link>.
        </p>
      </section>

      <section>
        <h2>2. What the Services are</h2>
        <ul>
          <li>
            <strong>The website</strong> at baablabs.com — informational
            content about our work.
          </li>
          <li>
            <strong>NextBench</strong> — an open code-generation benchmark,
            with corpus, runner, and leaderboard published on GitHub and
            Hugging Face. Licensed under the MIT License unless individual
            files state otherwise.
          </li>
          <li>
            <strong>BaaB Next model weights</strong> — released on Hugging
            Face under the Apache 2.0 License unless the model card states
            otherwise.
          </li>
          <li>
            <strong>The Playground</strong> at baablabs.com/play — a free,
            no-account interface to try BaaB Next online. Provided
            &quot;as-is&quot; for evaluation purposes.
          </li>
        </ul>
        <p>
          The Services are offered free of charge. We may change, suspend, or
          discontinue any part of the Services at any time, with or without
          notice.
        </p>
      </section>

      <section>
        <h2>3. Acceptable use</h2>
        <p>When using the Services, you agree not to:</p>
        <ul>
          <li>
            Use the Playground in a way that would constitute abuse — for
            example, automated high-volume scraping, brute-force scripts, or
            attempts to overwhelm our inference infrastructure.
          </li>
          <li>
            Use the Services to generate content that is illegal under Indian
            law or the law of your jurisdiction — including content that
            infringes intellectual property, defames a person, harasses,
            depicts child sexual abuse material, or facilitates fraud or
            malware.
          </li>
          <li>
            Attempt to extract, reverse-engineer, or otherwise obtain the
            model weights through the Playground (the weights are already
            published openly on Hugging Face — use the official release).
          </li>
          <li>
            Misrepresent that BaaB Labs endorses or has produced content that
            it has not, including by misrepresenting model output as
            BaaB Labs&apos; official position.
          </li>
          <li>
            Interfere with security features, rate limits, or access controls.
          </li>
        </ul>
        <p>
          We may rate-limit, block, or terminate access for any user who, in
          our reasonable judgement, breaches these terms or otherwise abuses
          the Services.
        </p>
      </section>

      <section>
        <h2>4. Model output disclaimer</h2>
        <p>
          BaaB Next is a language model. Like all language models, it can
          produce output that is incorrect, incomplete, insecure, or
          misleading — sometimes confidently so. You are responsible for
          reviewing, validating, and deciding what to do with anything the
          model returns. <strong>Do not</strong> use BaaB Next output in
          production systems, security-critical decisions, legal advice,
          medical advice, financial advice, or any context where errors would
          cause harm, without independently verifying the output.
        </p>
        <p>
          BaaB Labs makes no representations or warranties about the
          accuracy, fitness for purpose, or non-infringement of any model
          output.
        </p>
      </section>

      <section>
        <h2>5. Intellectual property</h2>

        <h3>5.1 Site content</h3>
        <p>
          The website&apos;s prose, design, and original visuals are
          copyright © BaaB Labs and may not be republished without
          permission, except in the usual way the web works (links, fair
          use, short quotations with attribution).
        </p>

        <h3>5.2 Open source artifacts</h3>
        <p>
          NextBench, the eval runner, and supporting scripts are released
          under the MIT License at{" "}
          <Link
            href="https://github.com/baablabs/nextbench"
            target="_blank"
            rel="noopener"
          >
            github.com/baablabs/nextbench
          </Link>
          . BaaB Next model weights are released under the Apache 2.0
          License unless the model card states otherwise. You are bound by
          the license attached to the artifact you use, not by these Terms,
          for the artifact itself.
        </p>

        <h3>5.3 Your inputs and outputs</h3>
        <p>
          You retain ownership of the code or text you paste into the
          Playground. By submitting a prompt, you grant BaaB Labs a limited,
          non-exclusive licence to process that prompt to generate a
          completion and to record aggregated, non-identifying usage
          statistics as described in our{" "}
          <Link href="/privacy">Privacy Policy</Link>. The completion that
          comes back is yours to use, subject to the model-output disclaimer
          in section&nbsp;4.
        </p>
      </section>

      <section>
        <h2>6. Free service, no SLA</h2>
        <p>
          The Playground and other hosted services are offered free of
          charge. There is no service-level agreement, no uptime guarantee,
          and no commitment to availability. We may interrupt service for
          maintenance, capacity reasons, abuse mitigation, or any other
          reason, with or without notice.
        </p>
      </section>

      <section>
        <h2>7. Disclaimers and limitation of liability</h2>
        <p>
          The Services are provided <strong>&quot;as is&quot;</strong> and{" "}
          <strong>&quot;as available&quot;</strong> without any warranty of
          any kind, whether express, implied, statutory, or otherwise — to
          the maximum extent permitted by Indian law.
        </p>
        <p>
          To the maximum extent permitted by law, BaaB Labs and its
          proprietor will not be liable for any indirect, incidental,
          special, consequential, exemplary, or punitive damages, or for any
          loss of profits, revenue, data, goodwill, or business opportunity
          arising out of or related to your use of the Services — even if
          BaaB Labs has been advised of the possibility of such damages.
        </p>
        <p>
          To the extent any liability cannot be excluded by law, BaaB
          Labs&apos; total aggregate liability arising out of or related to
          the Services is limited to the greater of (a) the amount you have
          paid us in the twelve (12) months preceding the claim (which, for
          free services, will be zero), and (b) ₹500.
        </p>
        <p>
          Nothing in these Terms excludes or limits liability that cannot
          lawfully be excluded under Indian consumer-protection or
          data-protection legislation.
        </p>
      </section>

      <section>
        <h2>8. Indemnity</h2>
        <p>
          You agree to indemnify and hold BaaB Labs harmless from any claim,
          loss, liability, damage, or expense (including reasonable legal
          fees) arising out of your misuse of the Services in breach of
          section&nbsp;3 (Acceptable use) — for example, generating illegal
          content with the Playground and distributing it.
        </p>
      </section>

      <section>
        <h2>9. Termination</h2>
        <p>
          You may stop using the Services at any time. We may suspend or
          terminate your access to the Services at any time if you breach
          these Terms or if we believe doing so is necessary to protect the
          Services, our users, or third parties. Sections 4, 5, 7, 8, 10
          and 11 survive termination.
        </p>
      </section>

      <section>
        <h2>10. Governing law and disputes</h2>
        <p>
          These Terms are governed by the laws of India, without regard to
          conflict-of-laws principles. Any dispute arising out of or related
          to the Services or these Terms shall be subject to the exclusive
          jurisdiction of the competent courts in India.
        </p>
        <p>
          Before starting any formal proceedings, we ask that you contact
          us at{" "}
          <Link href="mailto:hello@baablabs.com">hello@baablabs.com</Link> so
          we can try to resolve the issue informally.
        </p>
      </section>

      <section>
        <h2>11. Changes to these Terms</h2>
        <p>
          We may update these Terms from time to time. The effective date at
          the top of the page tells you when they last changed. Continued
          use of the Services after a change means you accept the updated
          Terms. If the change is material, we&apos;ll surface it on the
          homepage or via a notice in the footer for at least thirty (30)
          days.
        </p>
      </section>

      <section>
        <h2>12. Miscellaneous</h2>
        <ul>
          <li>
            If any provision of these Terms is found unenforceable, the rest
            remain in force.
          </li>
          <li>
            Our failure to enforce a provision does not waive our right to
            do so later.
          </li>
          <li>
            You may not assign these Terms or your rights under them without
            our written consent. We may assign them, including to a future
            corporate entity that succeeds the BaaB Labs sole proprietorship.
          </li>
          <li>
            These Terms (together with the Privacy Policy and any
            license-specific terms on individual artifacts) are the entire
            agreement between you and BaaB Labs concerning the Services.
          </li>
        </ul>
      </section>

      <section>
        <h2>13. Contact</h2>
        <p>
          Questions or notices regarding these Terms:{" "}
          <Link href="mailto:hello@baablabs.com">hello@baablabs.com</Link>.
        </p>
      </section>
    </LegalLayout>
  );
}
