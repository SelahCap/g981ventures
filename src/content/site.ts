/**
 * G981 Ventures — site content.
 *
 * All copy, links and company details live here. Edit this file to change
 * what the website says; components only handle presentation.
 *
 * Anything wrapped in PLACEHOLDER(...) is unverified and must be confirmed
 * before launch. See docs/PRE-LAUNCH-CHECKLIST.md.
 */

export const PLACEHOLDER = (note: string) => `[${note}]`;

export const site = {
  name: "G981 Ventures",
  legalName: "G981 Ventures Sdn. Bhd.",
  motto: "Built for generations.",
  statement: "Private ownership. Purposeful enterprise. Enduring value.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://g981ventures.com",
  country: "Malaysia",
  email: "contact@g981ventures.com",
  /** Set to true once the mailbox exists and SPF/DKIM/DMARC are configured. */
  emailLive: false,
  /** PLACEHOLDER: insert the verified SSM registration number. */
  registrationNumber: PLACEHOLDER("Insert verified SSM registration number"),
  copyrightYear: 2027,
  mode: (process.env.NEXT_PUBLIC_SITE_MODE === "site" ? "site" : "holding") as "site" | "holding",
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
} as const;

export const seo = {
  title: "G981 Ventures — Built for Generations",
  description:
    "G981 Ventures is a privately held, family-owned Malaysian holding company dedicated to purposeful enterprise, long-term ownership and generational stewardship.",
  ogTitle: "G981 Ventures | Built for Generations",
  ogDescription: "Private ownership. Purposeful enterprise. Enduring value.",
} as const;

export const nav = [
  { id: "story", label: "Our Story" },
  { id: "philosophy", label: "Philosophy" },
  { id: "enterprises", label: "Enterprises" },
  { id: "legacy", label: "Legacy" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * Imagery. `src: null` renders a clearly marked placeholder panel.
 * Replace with licensed or original photography only (see docs/ASSETS.md).
 */
export type SiteImage = { src: string | null; alt: string; brief: string; credit?: string };

export const images = {
  hero: {
    src: null,
    alt: "Morning mist over a forested Bornean ridge line",
    brief: "Hero — mist over rainforest ridge or stone courtyard at dawn, desaturated, wide",
  },
  story: {
    src: null,
    alt: "Sunlight falling across a quiet stone and timber courtyard",
    brief: "Our Story — architectural courtyard, natural stone and timber, portrait crop",
  },
  legacy: {
    src: null,
    alt: "A mature rain tree standing beside young saplings",
    brief: "Legacy — mature tree with saplings, or quiet landscape, full width, cinematic",
  },
} satisfies Record<string, SiteImage>;

export const hero = {
  eyebrow: "A privately held family enterprise",
  headline: "Some things are worth building for a lifetime.",
  body: "G981 Ventures is a family-owned holding company established in Malaysia, dedicated to building, owning and stewarding enterprises with enduring value.",
  cta: { label: "Discover our story", href: "#story" },
};

export const story = {
  eyebrow: "01 / Our Story",
  headline: "Every enterprise begins with a reason.",
  paragraphs: [
    "Ours began with a simple belief: that the work of one generation should create possibilities for the next.",
    "Founded by husband and wife, G981 Ventures brings our entrepreneurial pursuits under one enduring ownership structure — united by shared values, shared responsibility and a shared future.",
    "Our ambitions extend beyond financial success. We seek to build businesses that deserve to exist long after their founders.",
  ],
};

export const philosophy = {
  eyebrow: "02 / Our Philosophy",
  headline: "We measure time differently.",
  intro:
    "Not every opportunity deserves pursuit. Not every success deserves celebration. And not every measure of progress can be expressed in numbers.",
  principles: [
    { title: "Stewardship over possession.", body: "Ownership is a responsibility, not merely a privilege." },
    { title: "Discipline over ambition.", body: "Growth must never come at the expense of foundations." },
    { title: "Generations over quarters.", body: "We make decisions with a horizon longer than our own careers." },
    { title: "Character over capital.", body: "What we become in the process matters as much as what we accumulate." },
  ],
};

/**
 * Enterprises. Add a new object to extend the portfolio; order is display order.
 * VERIFY before launch: descriptions, ownership representation, regulatory
 * wording (Selah Capital's description depends on its licensing status), URLs.
 */
export type Enterprise = {
  name: string;
  /** Wordmark text as it should be typeset. */
  wordmark: string;
  sector: string;
  tagline?: string;
  description: string;
  /** Leave empty to hide the link until the URL is verified. */
  url: string;
  ctaLabel: string;
  verified: boolean;
};

export const enterprises = {
  eyebrow: "03 / Our Enterprises",
  headline: "Distinct enterprises. Shared convictions.",
  intro:
    "We build and hold interests in enterprises where our capabilities, convictions and long-term ambitions align.",
  closing: "We pursue new ventures selectively, where our capabilities and convictions align.",
  items: [
    {
      name: "Selah Capital",
      wordmark: "Selah Capital",
      sector: "Investment Management",
      tagline: "Conviction without Haste.",
      description:
        "A systematic investment enterprise built around quantitative research, disciplined risk management and a long-term approach to capital.",
      url: "https://selahcapitalgroup.com", // From the Selah Capital repo README. Confirm the site is public before launch.
      ctaLabel: "Explore Selah Capital",
      verified: false,
    },
    {
      name: "ON–AM",
      wordmark: "ON–AM",
      sector: "Artificial Intelligence & Technology",
      description:
        "Helping enterprises navigate technological transformation through practical artificial intelligence adoption and business readiness.",
      url: "https://on-am.com", // PLACEHOLDER: confirm this is the correct ON–AM website
      ctaLabel: "Explore ON–AM",
      verified: false,
    },
    {
      name: "1602 Craft Beer",
      wordmark: "1602 Craft Beer",
      sector: "Food & Beverage",
      tagline: "Savour our local crafted beer.",
      description:
        "Malaysia's first licensed craft beer brewery, producing a signature range of lager, pale ale, extra dark and wheat beer across Sarawak and Sabah.",
      url: "https://www.1602craftbeer.com/",
      ctaLabel: "Explore 1602 Craft Beer",
      // Wording taken from 1602craftbeer.com (Dec 2026). Confirm "first licensed" claim and ownership wording before launch.
      verified: false,
    },
  ] satisfies Enterprise[],
};

export const legacy = {
  eyebrow: "04 / Our Legacy",
  headline: "For those who come after us.",
  paragraphs: [
    "We believe the greatest inheritance is not wealth alone, but the wisdom to steward it.",
    "G981 Ventures exists to preserve the freedom to build, the courage to begin again, and the responsibility to leave things better than we found them.",
  ],
  coda: ["Our story is still being written.", "And that is precisely the point."],
};

export const letter = {
  eyebrow: "A Letter from Our Founders",
  headline: "A commitment beyond ourselves.",
  paragraphs: [
    "We founded G981 Ventures with the understanding that success is not always linear, that certainty is rarely guaranteed, and that the privilege of building comes with the responsibility of protecting what has been built.",
    "We believe in enterprise, but not enterprise at any cost.",
    "We believe in ambition, tempered by humility. In conviction, tempered by patience. In prosperity, accompanied by responsibility.",
    "Our purpose is not simply to accumulate wealth, but to create a foundation from which future generations may live with greater freedom, pursue meaningful work and contribute generously to the world around them.",
    "We recognise that everything entrusted to us is ultimately temporary. What matters is how faithfully we steward it while it is ours to steward.",
    "G981 Ventures is our commitment to that belief.",
    "We are building not merely for ourselves, but for those who will one day continue the story.",
  ],
  signature: "Aaron & Jen",
  signatureRole: "Founders, G981 Ventures",
};

export const contact = {
  eyebrow: "05 / Correspondence",
  headline: "Meaningful relationships begin with a conversation.",
  body: "For strategic partnerships and corporate correspondence.",
};

export const footer = {
  descriptor: "Malaysia · Privately held · Family owned",
  disclosure:
    "This website is provided for general information only. Nothing on it constitutes an offer, invitation or solicitation to buy or sell any security, investment product or service, or to provide capital to G981 Ventures or any enterprise referenced. G981 Ventures does not solicit external capital. References to enterprises describe the group's business interests and do not imply that each is a wholly owned subsidiary.",
};
