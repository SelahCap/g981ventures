import { contact, site } from "@/content/site";
import { Container } from "../Container";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-forest py-28 text-ivory sm:py-36 lg:py-48">
      <Container>
        <div className="mx-auto max-w-[52rem] text-center">
          <p data-reveal className="label text-champagne">{contact.eyebrow}</p>
          <h2 id="contact-heading" data-reveal className="display-lg mt-6 text-balance">
            {contact.headline}
          </h2>
          <p data-reveal className="prose-editorial mt-8 text-ivory-muted">{contact.body}</p>
          <div data-reveal className="mt-12">
            {site.emailLive ? (
              <a href={`mailto:${site.email}`} className="link-quiet font-serif text-2xl sm:text-3xl">
                {site.email}
              </a>
            ) : (
              // Shown as text until the mailbox and SPF/DKIM/DMARC are live (site.emailLive).
              <p className="font-serif text-2xl sm:text-3xl">{site.email}</p>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
