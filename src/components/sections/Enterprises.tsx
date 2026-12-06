import { enterprises } from "@/content/site";
import { Container } from "../Container";

export function Enterprises() {
  return (
    <section id="enterprises" aria-labelledby="enterprises-heading" className="py-24 sm:py-32 lg:py-44">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p data-reveal className="label text-stone-text">{enterprises.eyebrow}</p>
            <h2 id="enterprises-heading" data-reveal className="display-lg mt-6 text-forest text-balance">
              {enterprises.headline}
            </h2>
          </div>
          <p data-reveal className="prose-editorial max-w-[34rem] text-charcoal lg:col-span-4 lg:col-start-9 lg:self-end">
            {enterprises.intro}
          </p>
        </div>

        <ul className="mt-20 border-t border-stone-soft lg:mt-28">
          {enterprises.items.map((e) => (
            <li key={e.name} data-reveal className="grid gap-6 border-b border-stone-soft py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
              <div className="lg:col-span-5">
                <p className="font-serif text-4xl leading-none text-forest sm:text-5xl">{e.wordmark}</p>
                {e.tagline && <p className="mt-4 font-serif text-xl italic text-stone-text">{e.tagline}</p>}
              </div>
              <div className="lg:col-span-2">
                <p className="label text-stone-text">Sector</p>
                <p className="mt-2 text-[0.9375rem] text-charcoal">{e.sector}</p>
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <p className="prose-editorial text-charcoal">{e.description}</p>
                {e.url ? (
                  <a
                    href={e.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label link-quiet mt-8 inline-flex items-center gap-2 text-forest"
                  >
                    {e.ctaLabel} <span aria-hidden>↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>

        <p data-reveal className="mt-14 max-w-[40ch] font-serif text-2xl italic leading-snug text-stone-text lg:ml-[calc(8/12*100%)] lg:mt-20">
          {enterprises.closing}
        </p>
      </Container>
    </section>
  );
}
