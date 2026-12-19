import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, LOCALES, isLocale, negotiateLocale } from "@/i18n/config";

// Redirects requests without a locale prefix to /<locale>/..., choosing the
// locale from the NEXT_LOCALE cookie (set when the user picks a language) and
// otherwise from the browser's Accept-Language header.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const current = LOCALES.find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (current) {
    // remember the language the visitor is actually browsing (e.g. picked in the switcher)
    const response = NextResponse.next();
    if (request.cookies.get(LOCALE_COOKIE)?.value !== current) {
      response.cookies.set(LOCALE_COOKIE, current, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    }
    return response;
  }

  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale = isLocale(cookie) ? cookie : negotiateLocale(request.headers.get("accept-language"));

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  const response = NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  // skip Next internals, API routes and anything with a file extension
  // (icon.png, robots.txt, sitemap.xml, ...)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
