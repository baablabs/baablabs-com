import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How BaaB Labs collects, uses, and protects your information when you visit baablabs.com or use the BaaB Next playground. Written in plain language under the Indian DPDP Act 2023.",
  alternates: { canonical: "/privacy" },
};

const SIBLINGS = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
];

export default function PrivacyPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Privacy Policy"
      effectiveDate="June 10, 2026"
      siblings={SIBLINGS}
      intro={
        <>
          <p>
            This Privacy Policy explains what information BaaB Labs collects
            when you visit baablabs.com or use the BaaB Next playground, why we
            collect it, how we use it, and what choices you have. We&apos;ve
            written it in plain language. The legal terms underneath are based
            on India&apos;s Digital Personal Data Protection Act, 2023 (the
            <strong> DPDP Act</strong>), the Information Technology Act, 2000,
            and standard international privacy practice.
          </p>
        </>
      }
    >
      <section>
        <h2>1. Who we are</h2>
        <p>
          BaaB Labs is a sole proprietorship operated by{" "}
          <strong>Syed Asif Sultan</strong>, based in India. In DPDP Act terms,
          BaaB Labs is the <strong>Data Fiduciary</strong> responsible for the
          personal data described below.
        </p>
        <p>You can reach us at:</p>
        <ul>
          <li>
            <strong>Email:</strong>{" "}
            <Link href="mailto:hello@baablabs.com">hello@baablabs.com</Link>
          </li>
          <li>
            <strong>Mailing address:</strong> Provided on written request to
            the email above.
          </li>
        </ul>
        <p>
          The same email address is the contact point for privacy questions,
          data-subject requests, and (for DPDP Act purposes) the designated
          grievance contact.
        </p>
      </section>

      <section>
        <h2>2. What we collect</h2>
        <p>
          We try to collect as little as possible. Concretely:
        </p>

        <h3>2.1 When you visit the website (informational pages)</h3>
        <ul>
          <li>
            <strong>Standard server logs</strong> from our hosting provider
            (Vercel): IP address (in truncated form when possible), user-agent
            string, the page you requested, timestamp. We do not maintain a
            long-term record of your IP.
          </li>
          <li>
            <strong>Anonymous, aggregated usage analytics</strong> if we have
            an analytics provider enabled. We use a privacy-respecting
            provider (no third-party advertising cookies, no cross-site
            tracking). See our <Link href="/cookies">Cookies</Link> page for
            current details.
          </li>
        </ul>

        <h3>2.2 When you use the playground</h3>
        <ul>
          <li>
            <strong>The prompt you submit and the completion we return.</strong>{" "}
            These are processed by our inference server in order to give you
            a response. We retain prompt/completion pairs only in aggregate
            usage statistics (lengths, latencies, success/regenerate counts).
            Individual prompt content is not stored beyond the time needed to
            generate the response, unless we explicitly tell you otherwise
            (for example, if you opt in to share a specific result).
          </li>
          <li>
            <strong>Coarse usage telemetry:</strong> prompt length, completion
            length, latency, whether you re-submitted, whether you encountered
            an error.
          </li>
        </ul>

        <h3>2.3 When you contact us</h3>
        <ul>
          <li>
            Your email address and the contents of your message. We keep these
            only as long as needed to handle your request.
          </li>
        </ul>

        <p>
          We do <strong>not</strong> collect: government IDs, financial
          information, biometric data, location data beyond what an IP address
          implies, or any of the &quot;sensitive&quot; categories of personal
          data described in the DPDP Act and the IT (Reasonable Security
          Practices) Rules.
        </p>
      </section>

      <section>
        <h2>3. Why we collect it</h2>
        <p>The purposes are limited and stated upfront:</p>
        <ul>
          <li>
            <strong>Run the site and the playground.</strong> Server logs and
            playground request data are processed to actually serve the
            website and return model completions.
          </li>
          <li>
            <strong>Improve the model.</strong> Aggregated usage telemetry
            (lengths, latencies, error rates) tells us which kinds of prompts
            BaaB Next handles well and which it struggles with. This shapes
            what we train next.
          </li>
          <li>
            <strong>Security and abuse prevention.</strong> Detect and block
            automated abuse, denial-of-service patterns, and other misuse.
          </li>
          <li>
            <strong>Comply with law.</strong> Respond to lawful requests from
            authorities where we are legally required to.
          </li>
        </ul>
        <p>
          Under the DPDP Act, our legal basis for processing is either your
          consent (where required) or the &quot;legitimate use&quot; ground for
          the limited purposes above. We do not use your data for advertising,
          and we do not sell it.
        </p>
      </section>

      <section>
        <h2>4. How long we keep it</h2>
        <ul>
          <li>
            <strong>Server logs:</strong> retained by our hosting provider on
            their default schedule (typically days to weeks) for operational
            and security purposes.
          </li>
          <li>
            <strong>Playground prompt/completion content:</strong> processed
            in transit; not retained as identifiable records.
          </li>
          <li>
            <strong>Aggregated telemetry:</strong> retained indefinitely as
            non-personal aggregate statistics (e.g. &quot;median completion
            length last month was 87 tokens&quot;).
          </li>
          <li>
            <strong>Email correspondence:</strong> retained while needed to
            handle your request, and deleted thereafter on request.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Who we share it with</h2>
        <p>
          We do not sell your personal data. We share information only with
          service providers needed to actually run the site, and only to the
          extent necessary:
        </p>
        <ul>
          <li>
            <strong>Hosting (Vercel Inc., USA)</strong> — hosts the website
            and edge functions.
          </li>
          <li>
            <strong>Inference server</strong> — the server that runs BaaB Next
            and returns completions. Location and provider may change; we
            will update this policy if material specifics change.
          </li>
          <li>
            <strong>Email (MXroute / our provider)</strong> — handles inbound
            and outbound email to and from hello@baablabs.com.
          </li>
        </ul>
        <p>
          Each of these providers acts as a <strong>Data Processor</strong>{" "}
          on our behalf, processing personal data strictly to provide the
          service.
        </p>
        <p>
          We may also share information if we&apos;re required to by law, by
          a court order, or to protect the rights, safety, or property of
          BaaB Labs or others.
        </p>
      </section>

      <section>
        <h2>6. International transfers</h2>
        <p>
          Our hosting and email providers operate outside India. By using the
          site you understand that your data may be transferred to and
          processed in other jurisdictions, including the United States and
          the European Union. We rely on the providers&apos; standard
          contractual safeguards to ensure your data continues to be
          protected.
        </p>
      </section>

      <section>
        <h2>7. Your rights</h2>
        <p>
          Under the DPDP Act 2023 and applicable law, you have the right to:
        </p>
        <ul>
          <li>
            <strong>Access</strong> the personal data we hold about you, where
            applicable.
          </li>
          <li>
            <strong>Correct</strong> inaccurate or incomplete data.
          </li>
          <li>
            <strong>Erase</strong> personal data, subject to legal limits.
          </li>
          <li>
            <strong>Withdraw consent</strong> at any time, where consent was
            the basis for processing.
          </li>
          <li>
            <strong>Nominate</strong> another person to exercise these rights
            on your behalf in case of death or incapacity (as permitted under
            the DPDP Act).
          </li>
          <li>
            <strong>File a grievance</strong> with us, and if not resolved, with
            the Data Protection Board of India.
          </li>
        </ul>
        <p>
          To exercise any of these rights, email{" "}
          <Link href="mailto:hello@baablabs.com">hello@baablabs.com</Link>{" "}
          with enough detail for us to identify the data in question. We aim
          to respond within thirty (30) days. If we deny a request, we will
          tell you why and how to appeal.
        </p>
      </section>

      <section>
        <h2>8. Children</h2>
        <p>
          The site and the playground are not directed at children under
          eighteen (18). Under the DPDP Act, we do not knowingly process the
          personal data of a child without verifiable parental consent. If
          you believe a child has provided us with personal data, please
          contact us and we will delete it.
        </p>
      </section>

      <section>
        <h2>9. Security</h2>
        <p>
          We use reasonable technical and organisational measures to protect
          your information — TLS in transit, access controls on our hosting,
          minimal data retention. No internet service is perfectly secure,
          and we cannot guarantee absolute security.
        </p>
        <p>
          If we ever discover a personal data breach affecting your data, we
          will notify the Data Protection Board of India and affected users
          as required by the DPDP Act.
        </p>
      </section>

      <section>
        <h2>10. Changes to this policy</h2>
        <p>
          We may update this policy from time to time. The version date at
          the top of the page tells you when it last changed. Material
          changes will be highlighted on the homepage or via a notice in the
          footer for at least thirty (30) days.
        </p>
      </section>

      <section>
        <h2>11. Contact</h2>
        <p>
          Questions, complaints, or data-subject requests:{" "}
          <Link href="mailto:hello@baablabs.com">hello@baablabs.com</Link>.
        </p>
      </section>
    </LegalLayout>
  );
}
