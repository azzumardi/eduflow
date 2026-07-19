import { getToken } from 'next-auth/jwt';
import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

const publicPaths = [
  '/',
  '/courses',
  '/auth/login',
  '/auth/register',
  '/auth/forgot-password',
  '/api/auth',
  '/api/trpc',
];

const publicPrefixes = ['/_next', '/favicon', '/api'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Detect tenant from host
  const host = request.headers.get('host') || '';
  const tenantSlug = host.split('.')[0];
  const requestHeaders = new Headers(request.headers);
  if (tenantSlug && tenantSlug !== 'www' && tenantSlug !== 'localhost:3000') {
    requestHeaders.set('x-tenant-slug', tenantSlug);
    requestHeaders.set('x-tenant-id', tenantSlug);
  }

  // Skip next-intl and auth for API, static assets, etc.
  if (publicPrefixes.some((p) => pathname.startsWith(p))) {
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  // 1. Run next-intl middleware to handle locale redirects and rewrites
  const response = intlMiddleware(request);

  // If next-intl redirects, return the redirect response immediately.
  // The client will follow the redirect and hit the middleware again with the new pathname.
  if (response.status === 307 || response.status === 308 || response.headers.has('location')) {
    return response;
  }

  // Strip locale prefix for checking public paths and role routing
  // e.g. /id/dashboard -> /dashboard, /en/courses -> /courses
  const pathWithoutLocale = pathname.replace(/^\/(id|en)(\/|$)/, '/');

  // Apply tenant headers to next-intl response headers
  if (tenantSlug && tenantSlug !== 'www' && tenantSlug !== 'localhost:3000') {
    response.headers.set('x-tenant-slug', tenantSlug);
    response.headers.set('x-tenant-id', tenantSlug);
  }

  // Allow public routes without authentication, except for the learn routes
  const isLearnRoute = /^\/courses\/[^/]+\/learn($|\/)/.test(pathWithoutLocale);
  if (
    !isLearnRoute &&
    (publicPaths.some((p) => pathWithoutLocale === p) ||
      publicPaths.some((p) => pathWithoutLocale.startsWith(p + '/')))
  ) {
    return response;
  }


  // Check authentication
  const token = await getToken({ req: request });
  const isAuthenticated = !!token;

  // Determine current locale for redirects
  const locale = pathname.split('/')[1] || 'id';
  const prefix = routing.locales.includes(locale as any) ? `/${locale}` : '';

  if (!isAuthenticated) {
    const loginPath = `${prefix}/auth/login`;
    const loginUrl = new URL(loginPath, request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Role-based routing (only restrict /dashboard, /studio, /admin)
  const role = token?.role as string;

  if (role === 'STUDENT' && (pathWithoutLocale.startsWith('/studio') || pathWithoutLocale.startsWith('/admin'))) {
    return NextResponse.redirect(new URL(`${prefix}/dashboard/student`, request.url));
  }

  if (role === 'INSTRUCTOR' && pathWithoutLocale.startsWith('/admin')) {
    return NextResponse.redirect(new URL(`${prefix}/studio`, request.url));
  }

  if (role !== 'STUDENT' && pathWithoutLocale.startsWith('/dashboard/student')) {
    if (role === 'INSTRUCTOR') return NextResponse.redirect(new URL(`${prefix}/studio`, request.url));
    if (role === 'ADMIN' || role === 'SUPER_ADMIN') return NextResponse.redirect(new URL(`${prefix}/admin`, request.url));
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg)$).*)'],
};

