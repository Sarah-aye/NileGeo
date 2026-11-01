export async function getDictionary(lang) {
  const dictionaries = {
    en: () => import("@/dictionaries/en.json").then((module) => module.default),
    ar: () => import("@/dictionaries/ar.json").then((module) => module.default),

    // Explicit filename fallback aliases
    "content-en": () =>
      import("@/dictionaries/content-en.json").then((module) => module.default),
    "content-ar": () =>
      import("@/dictionaries/content-ar.json").then((module) => module.default),
  };

  return (dictionaries[lang] || dictionaries.en)();
}
