import type { SiteImage } from "@/content/site";

type Props = {
  image: SiteImage;
  className?: string;
  priority?: boolean;
  tone?: "light" | "dark";
  drift?: boolean;
};

/**
 * Renders licensed photography, or — while `src` is null — a deliberately
 * quiet placeholder that states what photograph belongs here. Placeholders
 * are marked so they are never mistaken for final assets.
 */
export function ImageFrame({ image, className = "", priority = false, tone = "light", drift = false }: Props) {
  if (image.src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt={image.alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover grayscale-[35%] ${drift ? "slow-drift" : ""}`}
        />
      </div>
    );
  }

  const bg =
    tone === "dark"
      ? "bg-[radial-gradient(120%_90%_at_30%_20%,#2a3a31_0%,#1a241f_55%,#141b19_100%)] text-ivory-muted"
      : "bg-[radial-gradient(120%_90%_at_70%_15%,#e6e1d4_0%,#d9d5c8_55%,#cfcbbd_100%)] text-stone-text";

  return (
    <div
      role="img"
      aria-label={image.alt}
      data-placeholder-image
      className={`relative overflow-hidden ${bg} ${className}`}
    >
      {/* Fine horizon line — a hint of landscape, not decoration. */}
      <div aria-hidden className="absolute inset-x-0 top-[62%] h-px bg-current opacity-20" />
      <div aria-hidden className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-6">
        <span className="label !text-[0.5625rem] !tracking-[0.2em] max-w-[28ch] opacity-80">
          Image placeholder · {image.brief}
        </span>
      </div>
    </div>
  );
}
