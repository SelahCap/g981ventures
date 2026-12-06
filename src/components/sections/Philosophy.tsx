import { philosophy } from "@/content/site";
import { Container } from "../Container";

export function Philosophy() {
  return (
    <section id="philosophy" aria-labelledby="philosophy-heading" className="bg-forest py-24 text-ivory sm:py-32 lg:py-44">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p data-reveal className="label text-champagne">{philosophy.eyebrow}</p>
            <h2 id="philosophy-heading" data-reveal className="display-lg mt-6 text-balance">
              {philosophy.headline}
            </h2>
          </div>
          <p
            data-reveal
            className="prose-editorial max-w-[36rem] text-ivory-muted lg:col-span-5 lg:col-start-8 lg:self-end"
          >
            {philosophy.intro}
          </p>
        </div>

        <ol className="mt-20 border-t border-champagne/35 lg:mt-28">
          {philosophy.principles.map((p, i) => (
            <li
              key={p.title}
              data-reveal
              className="grid grid-cols-[3.5rem_1fr] gap-x-4 gap-y-3 border-b border-champagne/35 py-10 sm:grid-cols-[6rem_1fr] lg:grid-cols-12 lg:gap-8 lg:py-14"
            >
              <span aria-hidden className="font-serif text-4xl leading-none text-champagne sm:text-5xl lg:col-span-2 lg:text-7xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="display-md self-center lg:col-span-5">{p.title}</h3>
              <p className="prose-editorial col-start-2 max-w-[34rem] text-ivory-muted lg:col-span-4 lg:col-start-9 lg:self-center">
                {p.body}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
