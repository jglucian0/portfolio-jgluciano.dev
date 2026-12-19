export const LOCALES = ["pt", "en", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "pt";
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** BCP 47 tag used in <html lang>, JSON-LD and hreflang */
export const HTML_LANG: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en",
  es: "es",
};

/** Open Graph locale format (language_TERRITORY) */
export const OG_LOCALE: Record<Locale, string> = {
  pt: "pt_BR",
  en: "en_US",
  es: "es_ES",
};

export const LOCALE_LABEL: Record<Locale, { short: string; full: string }> = {
  pt: { short: "PT", full: "Português (Brasil)" },
  en: { short: "EN", full: "English" },
  es: { short: "ES", full: "Español" },
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value);
}

/**
 * Picks the best supported locale from an Accept-Language header,
 * honouring q-values. Any pt-* / en-* / es-* variant maps to its base language.
 */
export function negotiateLocale(acceptLanguage: string | null | undefined): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;

  const candidates = acceptLanguage
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      const qParam = params.find((p) => p.trim().startsWith("q="));
      const q = qParam ? parseFloat(qParam.trim().slice(2)) : 1;
      return { base: tag.trim().toLowerCase().split("-")[0], q: Number.isNaN(q) ? 0 : q, index };
    })
    .filter((c) => c.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);

  for (const { base } of candidates) {
    if (isLocale(base)) return base;
  }
  return DEFAULT_LOCALE;
}

/** Path for a locale, e.g. localePath("en", "/projects") -> "/en/projects" */
export function localePath(locale: Locale, path = "/"): string {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** hreflang map for Next.js metadata `alternates.languages` */
export function languageAlternates(path = "/"): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[HTML_LANG[l]] = localePath(l, path);
  languages["x-default"] = localePath(DEFAULT_LOCALE, path);
  return languages;
}
