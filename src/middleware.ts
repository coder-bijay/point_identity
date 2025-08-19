import { NextRequest, NextResponse } from 'next/server';

import { i18n } from './i18n-config';
import { getLocale, isApiPublicRoute, isPublicRoute } from './lib/utils';
import handleAuth from './server/middlewares/auth';

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const search = request.nextUrl.search;
  const accessToken = request.cookies.get('access_token')?.value;

  if (pathname.startsWith('/api')) {
    if (!isApiPublicRoute(pathname)) {
      return await handleAuth(pathname, accessToken);
    }
  } else {
    // Check if there is any supported locale in the pathname
    const pathnameIsMissingLocale = i18n.locales.every(
      (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
    );

    // Redirect to localized path if locale is missing
    if (pathnameIsMissingLocale) {
      const locale = getLocale(request);
      const localizedPathName = `/${locale}${pathname.startsWith('/') ? '' : '/'}${pathname}`;
      return NextResponse.redirect(new URL(localizedPathName + search, request.url));
    }

    // Allow public routes to proceed without authentication
    if (isPublicRoute(pathname)) {
      return NextResponse.next();
    }

    // Redirect unauthenticated users to /sign-in
    if (!accessToken && !pathname.includes('/signin')) {
      return NextResponse.redirect(new URL('/signin', request.url));
    }

    if (accessToken && pathname.includes('/signin')) {
      return NextResponse.redirect(new URL('/order' + search, request.url));
    }
  }

  // Allow the request to proceed if none of the above conditions are met
  return NextResponse.next();
}

export const config = {
  // Matcher ignoring `/_next/`
  matcher: ['/((?!_next/static|_next/image|assets/|favicon.ico).*)'],
};
