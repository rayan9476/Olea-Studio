const FALLBACK_SITE_URL = "http://localhost:3000";

function normalizeSiteUrl(raw?: string): string {
  const candidate = raw?.trim();
  if (!candidate) return FALLBACK_SITE_URL;
  try {
    const parsed = new URL(candidate);
    return parsed.origin;
  } catch {
    return FALLBACK_SITE_URL;
  }
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const ALLOW_INDEXING =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";

export const SITE = {
  name: "Olea",
  fullName: "Olea Studio",
  tagline: "Quiet design for bold brands.",
  // 155 characters (within 150-160 character target)
  description:
    "Olea is an independent creative studio crafting enduring brand identities, calm editorial websites, and thoughtful digital experiences for ambitious teams.",
  ogDescription:
    "Olea shapes identities, websites and digital experiences with care, craft and a clear point of view.",
  locale: "en_US",
  themeColor: "#3C442B",
  backgroundColor: "#F5F2EB",
  creator: {
    name: "Whatisthecode",
    url: "https://whatisthecode.vercel.app/",
  },
  sameAs: ["https://whatisthecode.vercel.app/"],
} as const;
