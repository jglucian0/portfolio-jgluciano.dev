import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "../globals.css";
import Link from "next/link";
import Script from "next/script";
import logo_img from "../icon.png";
import Image from "next/image";
import { SITE } from "@/data/site";
import { themeInitScript } from "@/components/ui/theme";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Navigation } from "@/components/ui/Navigation";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { notFound } from "next/navigation";
import { HTML_LANG, LOCALES, OG_LOCALE, isLocale, languageAlternates, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { site } = getDictionary(lang);

  return {
    metadataBase: new URL(SITE.url),
    title: { default: site.title, template: `%s | ${SITE.name}` },
    description: site.description,
    keywords: site.keywords,
    authors: [{ name: SITE.name, url: SITE.url }],
    creator: SITE.name,
    alternates: { canonical: localePath(lang), languages: languageAlternates() },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[lang],
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      siteName: SITE.name,
      title: site.title,
      description: site.description,
    },
    twitter: { card: "summary_large_image", title: site.title, description: site.description },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html lang={HTML_LANG[lang]} suppressHydrationWarning>
      <body className={spaceGrotesk.className}>
        <Script id="theme-init" strategy="beforeInteractive">{themeInitScript}</Script>
          <div className="min-h-screen bg-[var(--bg-secondary)]">
            <div className="mx-auto max-w-[896px] min-h-screen bg-[var(--bg-primary)] shadow-sm">
              <div className="flex min-h-screen flex-col justify-between">

                <header className="flex flex-col items-start px-4 py-8 md:py-10">
                  <div className="flex justify-between items-center w-full overflow-x-auto pb-2 scrollbar-hide">
                    <Navigation lang={lang} labels={dict.nav} />
                    <div className="flex items-center gap-3 ml-4 shrink-0">
                      <LanguageSwitcher current={lang} label={dict.nav.language} />
                      <ThemeToggle label={dict.nav.themeToggle} />
                    </div>
                  </div>
                </header>

                <main className="flex-1 w-full">{children}</main>

                <div className="w-full px-4 md:px-6">
                  <footer className="flex flex-col sm:flex-row items-center justify-between w-full py-6 border-t border-[var(--border-primary)] gap-3 sm:gap-0">

                    <div className="flex items-center justify-center gap-2 sm:gap-3">
                      <div className="flex w-[20px] h-[20px] sm:w-7 sm:h-7 justify-center items-center rounded-full border border-[var(--border-secondary)] bg-[var(--bg-tertiary)] overflow-hidden shrink-0">
                        <Image src={logo_img} alt={dict.footer.logoAlt} sizes="28px" className="w-full h-full object-cover" />
                      </div>

                      <span className="text-[var(--text-muted)] text-[8px] sm:text-xs font-normal leading-5 text-center sm:text-left">
                        <Link href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" className="hover:text-[var(--text-secondary)] transition-colors">CC BY-NC-SA 4.0</Link>
                        {" "}• © 2023 - 2026 {" "}
                        <Link href={SITE.linkedin} target="_blank" className="hover:text-[var(--text-secondary)] transition-colors">João Gabriel Luciano</Link>
                      </span>
                    </div>

                    <div className="flex items-center justify-center gap-2 text-[var(--text-muted)] text-[8px] sm:text-xs font-normal leading-5 mt-1 sm:mt-0">
                      <Link href="/sitemap.xml" target="_blank" className="hover:text-[var(--text-secondary)] transition-colors">sitemap.xml</Link>
                    </div>
                  </footer>
                </div>

              </div>
            </div>
          </div>
      </body>
    </html>
  );
}