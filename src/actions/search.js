"use server";

import { getDictionary } from "@/lib/disctionary"; // Update path to match your dictionary helper

// In-memory server caches (persist across requests on the server)
const indexCache = new Map();
const queryCache = new Map();

/**
 * Recursively extracts all searchable text entries from services, about, and projects
 */
function flattenSection(node, category, defaultHref, path = [], results = []) {
  if (!node) return results;

  if (typeof node === "string") {
    const cleanText = node.trim();
    if (cleanText) {
      results.push({
        title: cleanText,
        subtitle: path.join(" • ") || category,
        href: defaultHref,
        category,
      });
    }
    return results;
  }

  if (Array.isArray(node)) {
    node.forEach((item) => {
      // If it's a link/card object with a name/title and href, index it as a single rich entry
      if (item && typeof item === "object" && (item.name || item.title)) {
        const title = String(item.name || item.title).trim();
        const extraText = [item.subtitle, item.description, item.body]
          .filter(Boolean)
          .join(" — ");

        results.push({
          title,
          subtitle: extraText || path.join(" • ") || category,
          href: item.href || defaultHref,
          category,
        });
      } else {
        flattenSection(item, category, defaultHref, path, results);
      }
    });
    return results;
  }

  if (typeof node === "object") {
    Object.entries(node).forEach(([key, value]) => {
      // Skip non-text metadata keys if present
      if (key === "href" || key === "id" || key === "icon") return;
      const nextPath = key === "menuItems" ? path : [...path, key];
      flattenSection(
        value,
        category,
        node.href || defaultHref,
        nextPath,
        results,
      );
    });
  }

  return results;
}

/**
 * Builds and caches the flattened dictionary index per language
 */
async function getSearchIndex(lang) {
  if (indexCache.has(lang)) {
    return indexCache.get(lang);
  }

  const dict = await getDictionary(lang);
  const isArabic = lang === "ar";

  const indexed = [
    ...flattenSection(
      dict?.services,
      isArabic ? "الخدمات" : "Services",
      `/${lang}#services`,
    ),
    ...flattenSection(
      dict?.projects,
      isArabic ? "المشاريع" : "Projects",
      `/${lang}#projects`,
    ),
    ...flattenSection(
      dict?.about,
      isArabic ? "عن الشركة" : "About",
      `/${lang}/about`,
    ),
  ];

  indexCache.set(lang, indexed);
  return indexed;
}

/**
 * Server Action called by SearchBar after 3s debounce
 */
export async function searchDictionary(rawQuery, lang = "en") {
  const query = typeof rawQuery === "string" ? rawQuery.trim() : "";

  // Server-side validation: require at least 3 characters
  if (query.length < 3) {
    return { results: [], error: "Query must be at least 3 characters." };
  }

  const normalized = query.toLowerCase();
  const cacheKey = `${lang}:${normalized}`;

  // Return cached query results immediately if already searched
  if (queryCache.has(cacheKey)) {
    return { results: queryCache.get(cacheKey), cached: true };
  }

  const index = await getSearchIndex(lang);

  const matches = index.filter(
    (item) =>
      item.title.toLowerCase().includes(normalized) ||
      item.subtitle.toLowerCase().includes(normalized) ||
      item.category.toLowerCase().includes(normalized),
  );

  // Cache results (cap cache size at 200 queries to prevent memory growth)
  if (queryCache.size >= 200) {
    const oldestKey = queryCache.keys().next().value;
    queryCache.delete(oldestKey);
  }
  queryCache.set(cacheKey, matches);

  return { results: matches, cached: false };
}
