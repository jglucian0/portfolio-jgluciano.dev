'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flag } from "./Flags";
import { LOCALES, LOCALE_LABEL, HTML_LANG, type Locale } from "@/i18n/config";

interface LanguageSwitcherProps {
  current: Locale;
  label: string;
}

export function LanguageSwitcher({ current, label }: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${current}`;
  // /en/projects -> /projects ; /en -> /
  const rest = pathname.replace(/^\/[^/]+/, "") || "/";

  return (
    <nav aria-label={label} className="flex items-center gap-1 text-xs font-medium">
      {LOCALES.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={locale === current ? pathname : rest === "/" ? `/${locale}` : `/${locale}${rest}`}
            hrefLang={HTML_LANG[locale]}
            lang={HTML_LANG[locale]}
            title={LOCALE_LABEL[locale].full}
            aria-current={active ? "true" : undefined}
            className={`flex items-center gap-1.5 rounded-md px-1.5 py-1 transition-colors ${active
              ? "text-[var(--accent)]"
              : "text-[var(--text-dim)] hover:text-[var(--text-primary)]"
              }`}
          >
            <Flag locale={locale} className={active ? "" : "opacity-70"} />
            {LOCALE_LABEL[locale].short}
          </Link>
        );
      })}
    </nav>
  );
}
