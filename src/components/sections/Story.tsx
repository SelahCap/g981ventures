import { images, story } from "@/content/site";
import { Container } from "../Container";
import { ImageFrame } from "../ImageFrame";

export function Story() {
  return (
    <section id="story" aria-labelledby="story-heading" className="py-24 sm:py-32 lg:py-44">
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6 lg:pr-8 xl:col-span-5">
          <p data-reveal className="label text-stone-text">{story.eyebrow}</p>
          <h2 id="story-heading" data-reveal className="display-lg mt-6 text-forest text-balance">
            {story.headline}
          </h2>
          <div className="prose-editorial mt-10 max-w-[38rem] space-y-6 text-charcoal">
            {story.paragraphs.map((p, i) => (
              <p key={i} data-reveal style={{ ["--reveal-delay" as string]: `${120 + i * 120}ms` }}>
                {p}
              </p>
            ))}
          </div>
        </div>
        <div data-reveal className="lg:col-span-5 lg:col-start-8 xl:col-span-5 xl:col-start-8">
          <ImageFrame image={images.story} className="aspect-[4/5] w-full lg:mt-24" />
        </div>
      </Container>
    </section>
  );
}
