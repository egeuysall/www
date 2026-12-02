export type SocialLink = {
  label: string;
  href: string;
};

export type ProjectProofItem = {
  title: string;
  summary: string;
  url: string;
  linkLabel?: string;
  imageUrl?: string;
  imageAlt?: string;
};

export const SITE = {
  title: "Ege Uysal",
  description:
    "Founder shipping web products. Blog, projects, and daily progress diary in one place.",
  url: process.env.PUBLIC_SITE_URL ?? "https://egeuysal.com",
  locale: "en-US",
  timezone: "America/Chicago",
  themeColor: "#000000",
  author: {
    name: "Ege Uysal",
    role: "Founder",
  },
};

export const SEO_DEFAULTS = {
  twitterCard: "summary_large_image",
  defaultOgImage: "/opengraph-image.png",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "Diary", href: "/diary" },
  { label: "Photo", href: "/photo" },
] as const;

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/egeuysall" },
  { label: "X", href: "https://x.com/egewrk" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/egeuysall" },
  { label: "Contact", href: "mailto:hi@egeuysal.com" },
];

export const PROJECTS: ProjectProofItem[] = [
  {
    title: "Bri",
    summary: "publish markdown. share a link.",
    url: "https://bri.fyi",
    linkLabel: "bri.fyi",
  },
  {
    title: "IBX",
    summary: "tasks, notes, and files. web and cli.",
    url: "https://ibx.egeuysal.com",
    linkLabel: "ibx.egeuysal.com",
  },
  {
    title: "Kaibo",
    summary: "memory for ai agents that knows what is current.",
    url: "https://kaibo.egeuysal.com",
    linkLabel: "kaibo.egeuysal.com",
  },
];

export const ALLOWED_IMAGE_HOSTS = [
  "cdn.egeuysal.com",
  "images.githubusercontent.com",
  "avatars.githubusercontent.com",
  "opengraph.githubassets.com",
  "cdn.jsdelivr.net",
  "images.pexels.com",
];

export const ALLOWED_IMAGE_PATTERNS = [
  {
    protocol: "https",
    hostname: "**.public.blob.vercel-storage.com",
  },
  {
    protocol: "https",
    hostname: "images.pexels.com",
  },
];
