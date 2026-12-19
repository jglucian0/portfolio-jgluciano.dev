import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { LOCALES, DEFAULT_LOCALE, HTML_LANG, localePath } from "@/i18n/config";

const PAGES = [
  { path: "/", priority: 1 },
  { path: "/projects", priority: 0.8 }
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({ path, priority }) => {
    // every locale version lists all the others (hreflang), plus x-default
    const languages: Record<string, string> = {};
    for (const l of LOCALES) languages[HTML_LANG[l]] = `${SITE.url}${localePath(l, path)}`;
    languages["x-default"] = `${SITE.url}${localePath(DEFAULT_LOCALE, path)}`;

    return LOCALES.map((l) => ({
      url: `${SITE.url}${localePath(l, path)}`,
      priority,
      alternates: { languages }
    }));
  });
}
