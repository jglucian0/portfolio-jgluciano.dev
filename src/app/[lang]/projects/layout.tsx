import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { LOCALES, OG_LOCALE, isLocale, languageAlternates, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { projects } = getDictionary(lang);
  const path = localePath(lang, "/projects");

  return {
    title: projects.metaTitle,
    description: projects.metaDescription,
    alternates: { canonical: path, languages: languageAlternates("/projects") },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      siteName: SITE.name,
      url: path,
      title: `${projects.metaTitle} | ${SITE.name}`,
      description: projects.metaDescription,
    },
  };
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
