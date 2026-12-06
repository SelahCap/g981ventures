import { footer, site } from "@/content/site";
import { Container } from "./Container";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="bg-midnight text-ivory-muted">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 border-b border-ivory/10 pb-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Wordmark className="text-[3.25rem] text-ivory" />
            <p className="mt-6 font-serif text-xl italic text-ivory">{site.motto}</p>
          </div>
          <div className="space-y-2 text-sm lg:col-span-4 lg:col-start-6">
            <p className="text-ivory">{site.legalName}</p>
            <p>{footer.descriptor}</p>
            <p>Company Registration No.: {site.registrationNumber}</p>
          </div>
          <div className="text-sm lg:col-span-3 lg:col-start-10">
            <a href="/privacy" className="label link-quiet text-ivory">Privacy Policy</a>
          </div>
        </div>
        <div className="grid gap-8 pt-10 lg:grid-cols-12 lg:gap-8">
          <p className="max-w-[70ch] text-xs leading-relaxed lg:col-span-8">{footer.disclosure}</p>
          <p className="text-xs lg:col-span-3 lg:col-start-10">
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
