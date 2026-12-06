import { site } from "@/content/site";
import { Wordmark } from "./Wordmark";

/** Pre-launch holding page. Intentional, not unfinished: no countdown, no capture. */
export function HoldingPage() {
  return (
    <main className="flex min-h-svh flex-col bg-midnight px-6 text-ivory">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <h1 className="hero-enter">
          <Wordmark as="span" className="text-[4.5rem] sm:text-[6.5rem] lg:text-[8rem]" />
        </h1>
        <span aria-hidden className="hero-enter mt-14 block h-px w-10 bg-champagne/70" style={{ ["--reveal-delay" as string]: "500ms" }} />
        <p className="hero-enter mt-14 font-serif text-2xl italic sm:text-3xl" style={{ ["--reveal-delay" as string]: "700ms" }}>
          {site.motto}
        </p>
        <p className="label hero-enter mt-6 text-ivory-muted" style={{ ["--reveal-delay" as string]: "900ms" }}>
          A privately held family enterprise
        </p>
      </div>
      <p className="label pb-10 text-center text-ivory-muted/80">{site.country}</p>
    </main>
  );
}
