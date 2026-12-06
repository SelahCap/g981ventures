import { hero, images } from "@/content/site";
import { Container } from "../Container";
import { ImageFrame } from "../ImageFrame";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate flex min-h-[92svh] items-end bg-midnight text-ivory">
      <ImageFrame image={images.hero} tone="dark" priority drift className="absolute inset-0 -z-10" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-midnight/85 via-midnight/30 to-midnight/40" />
      <Container className="pb-20 pt-36 sm:pb-24 lg:pb-32">
        <p className="label hero-enter text-champagne" style={{ ["--reveal-delay" as string]: "150ms" }}>
          {hero.eyebrow}
        </p>
        <h1
          id="hero-heading"
          className="display-xl hero-enter mt-7 max-w-[14ch] text-balance"
          style={{ ["--reveal-delay" as string]: "0ms" }}
        >
          {hero.headline}
        </h1>
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12">
          <p
            className="prose-editorial hero-enter max-w-[46ch] text-ivory/85 lg:col-span-5"
            style={{ ["--reveal-delay" as string]: "650ms" }}
          >
            {hero.body}
          </p>
          <div className="hero-enter lg:col-span-7 lg:self-end lg:text-right" style={{ ["--reveal-delay" as string]: "900ms" }}>
            <a href={hero.cta.href} className="label link-quiet inline-flex items-center gap-3 text-ivory">
              {hero.cta.label} <span aria-hidden>↓</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
