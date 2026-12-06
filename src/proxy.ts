import createIntlMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { localeForHost } from "@/config/domains";
import { routing } from "@/i18n/routing";

const intl = createIntlMiddleware(routing);

/**
 * Locale resolution priority:
 *   1. locale prefix in the URL (/pl, /fr, …)
 *   2. domain (DOMAIN_LOCALE_MAP, see src/config/domains.ts) – unprefixed URLs only; off when unset
 *   3. NEXT_LOCALE cookie       ┐
 *   4. Accept-Language header   ├ handled by next-intl
 *   5. default locale (pl)      ┘
 */
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasPrefix = routing.locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));

  if (!hasPrefix) {
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    const domainLocale = localeForHost(host);
    if (domainLocale) {
      const url = request.nextUrl.clone();
      url.pathname = `/${domainLocale}${pathname === "/" ? "" : pathname}`;
      return NextResponse.redirect(url);
    }
  }

  return intl(request);
}

export const config = {
  // Skip Next internals and any path with a file extension (images, PDFs, robots.txt, sitemap.xml …)
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
