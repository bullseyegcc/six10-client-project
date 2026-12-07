import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { enabledLocales, i18n } from "./i18n-config";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const disabledLocale = i18n.locales.find(
    (locale) =>
      !enabledLocales.includes(locale) &&
      (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)),
  );

  if (disabledLocale) {
    return NextResponse.redirect(
      new URL(
        `/${i18n.defaultLocale}${pathname.slice(disabledLocale.length + 1)}`,
        request.url,
      ),
    );
  }

  const pathnameIsMissingLocale = i18n.locales.every(
    (locale) =>
      !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`,
  );

  if (pathnameIsMissingLocale) {
    return NextResponse.redirect(
      new URL(
        `/${i18n.defaultLocale}${pathname.startsWith("/") ? "" : "/"}${pathname}`,
        request.url,
      ),
    );
  }
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
