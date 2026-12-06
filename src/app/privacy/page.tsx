import type { Metadata } from "next";
import { site } from "@/content/site";
import { Wordmark } from "@/components/Wordmark";

export const metadata: Metadata = {
  title: `Privacy Policy — ${site.name}`,
  alternates: { canonical: "/privacy" },
};

/**
 * DRAFT — must be reviewed against Malaysia's Personal Data Protection Act 2010
 * (as amended) by counsel before launch. Describes only what the site actually does.
 */
export default function Privacy() {
  return (
    <main id="main" className="min-h-svh bg-ivory px-6 py-24 sm:py-32">
      <article className="mx-auto max-w-[38rem] text-charcoal">
        <a href="/" className="text-forest"><Wordmark className="text-[2.5rem]" /></a>
        <h1 className="display-md mt-16 text-forest">Privacy Policy</h1>
        <p className="label mt-4 text-stone-text">Draft for legal review · Last updated [date]</p>
        <div className="prose-editorial mt-10 space-y-6">
          <p>
            This website is operated by {site.legalName} (&ldquo;G981 Ventures&rdquo;), Malaysia. It is informational and
            does not ask you to submit personal data.
          </p>
          <h2 className="font-serif text-2xl text-forest">What we collect</h2>
          <p>
            The website sets no cookies and uses no analytics, advertising or tracking scripts. Our hosting provider
            may process technical data, such as IP addresses and request logs, for security and to deliver the site.
          </p>
          <h2 className="font-serif text-2xl text-forest">Correspondence</h2>
          <p>
            If you email us, we use the details you provide only to respond and to keep a record of our
            correspondence. We do not sell or share them for marketing.
          </p>
          <h2 className="font-serif text-2xl text-forest">Your rights</h2>
          <p>
            You may ask to access or correct personal data we hold about you by writing to {site.email}.
          </p>
        </div>
      </article>
    </main>
  );
}
