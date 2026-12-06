import { images, legacy } from "@/content/site";
import { Container } from "../Container";
import { ImageFrame } from "../ImageFrame";

export function Legacy() {
  return (
    <section id="legacy" aria-labelledby="legacy-heading" className="bg-ivory">
      <ImageFrame image={images.legacy} className="h-[62svh] min-h-[22rem] w-full lg:h-[78svh]" />
      <Container className="py-24 sm:py-32 lg:py-44">
        <div className="mx-auto max-w-[44rem] text-center">
          <p data-reveal className="label text-stone-text">{legacy.eyebrow}</p>
          <h2 id="legacy-heading" data-reveal className="display-lg mt-6 text-forest text-balance">
            {legacy.headline}
          </h2>
          <div className="prose-editorial mt-12 space-y-6 text-charcoal">
            {legacy.paragraphs.map((p, i) => (
              <p key={i} data-reveal className="text-pretty">{p}</p>
            ))}
          </div>
          <hr aria-hidden className="mx-auto mt-14 w-12 border-0 h-px bg-champagne" />
          <div data-reveal className="mt-14 space-y-2 font-serif text-2xl italic leading-snug text-forest sm:text-3xl">
            {legacy.coda.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
