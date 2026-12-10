import "server-only";
import { getDictionary } from "@/lib/disctionary";

const ALLOWED_SECTIONS = new Set(["services", "projects", "about"]);

// Prevent javascript: or external protocol injection in dictionary hrefs
function sanitizeHref(href, fallback = "#") {
  if (typeof href !== "string") return fallback;
  const trimmed = href.trim();
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("https://")
  ) {
    return trimmed;
  }
  return fallback;
}

export function isValidSection(section) {
  return ALLOWED_SECTIONS.has(section);
}

export async function getSectionPageData(lang, section) {
  if (!isValidSection(section)) return null;

  const safeLang = lang === "ar" ? "ar" : "en";
  const dict = await getDictionary(safeLang);
  const rawSection = dict?.[section] ?? {};

  // Flatten menuItems into structured capability groups
  const capabilityGroups = Object.entries(rawSection.menuItems ?? {}).map(
    ([heading, links]) => ({
      heading,
      links: Array.isArray(links)
        ? links.map((link) => ({
            name: String(link?.name ?? ""),
            href: sanitizeHref(link?.href, `/${safeLang}/${section}`),
          }))
        : [],
    }),
  );

  return {
    lang: safeLang,
    section,
    isServices: section === "services",
    hero: {
      eyebrow: rawSection.eyebrow ?? section.toUpperCase(),
      title: rawSection.title ?? "",
      subtitle: rawSection.subtitle ?? "",
      image: rawSection.heroImage ?? "/images/hero-water.jpg",
      ctaLabel:
        rawSection.ctaLabel ??
        (safeLang === "ar" ? "تواصل معنا" : "Connect With Our Team"),
      ctaHref: sanitizeHref(rawSection.ctaHref, `/${safeLang}/contact`),
    },
    metrics: Array.isArray(rawSection.metrics) ? rawSection.metrics : [],
    overview: {
      heading: rawSection.overviewHeading ?? "",
      paragraphs: Array.isArray(rawSection.overviewParagraphs)
        ? rawSection.overviewParagraphs
        : [],
      highlights: Array.isArray(rawSection.highlights)
        ? rawSection.highlights
        : [],
    },
    capabilityGroups,
    articles: Array.isArray(rawSection.articles)
      ? rawSection.articles.map((art) => ({
          ...art,
          href: sanitizeHref(art?.href, `/${safeLang}/${section}`),
        }))
      : [],
    ctaBanner: {
      title: rawSection.bannerTitle ?? "",
      body: rawSection.bannerBody ?? "",
      buttonText:
        rawSection.bannerButton ??
        (safeLang === "ar" ? "ابدأ الآن" : "Get Started"),
      buttonHref: sanitizeHref(rawSection.bannerHref, `/${safeLang}/contact`),
    },
  };
}
