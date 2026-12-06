import { letter } from "@/content/site";
import { Container } from "../Container";

export function Letter() {
  return (
    <section id="letter" aria-labelledby="letter-heading" className="border-t border-stone-soft bg-[#efebe1] py-24 sm:py-32 lg:py-44">
      <Container>
        <article className="mx-auto max-w-[36rem]">
          <p data-reveal className="label text-center text-stone-text">{letter.eyebrow}</p>
          <h2 id="letter-heading" data-reveal className="display-md mt-6 text-center text-forest text-balance">
            {letter.headline}
          </h2>
          <hr aria-hidden className="mx-auto mt-12 w-12 border-0 h-px bg-champagne" />
          <div className="mt-12 space-y-6 font-serif text-[1.3125rem] leading-[1.65] text-charcoal sm:text-[1.4375rem]">
            {letter.paragraphs.map((p, i) => (
              <p key={i} data-reveal>{p}</p>
            ))}
          </div>
          <footer data-reveal className="mt-14">
            <p className="font-serif text-3xl italic text-forest">{letter.signature}</p>
            <p className="label mt-3 text-stone-text">{letter.signatureRole}</p>
          </footer>
        </article>
      </Container>
    </section>
  );
}
