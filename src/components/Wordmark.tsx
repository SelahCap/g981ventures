type Props = {
  className?: string;
  /** "stacked" for hero/holding/footer; "inline" for the header. */
  variant?: "stacked" | "inline";
  as?: "span" | "div";
};

/**
 * G981 typographic wordmark. Pure type, inherits currentColor, so it works in
 * monochrome, forest and ivory. The numerals stay dominant; VENTURES is set
 * in widely tracked small capitals beneath.
 */
export function Wordmark({ className = "", variant = "stacked", as: Tag = "span" }: Props) {
  if (variant === "inline") {
    return (
      <Tag className={`inline-flex items-baseline gap-3 ${className}`} role="img" aria-label="G981 Ventures">
        <span aria-hidden className="font-serif text-[1.6rem] leading-none tracking-[0.02em]">G981</span>
        <span aria-hidden className="label !text-[0.625rem] !tracking-[0.42em]">Ventures</span>
      </Tag>
    );
  }
  return (
    <Tag className={`inline-flex flex-col items-center ${className}`} role="img" aria-label="G981 Ventures">
      <span aria-hidden className="font-serif leading-[0.9] tracking-[0.01em] text-[1em]">G981</span>
      <span
        aria-hidden
        className="mt-[0.28em] font-sans font-medium uppercase leading-none text-[0.17em] tracking-[0.62em] pl-[0.62em]"
      >
        Ventures
      </span>
    </Tag>
  );
}
