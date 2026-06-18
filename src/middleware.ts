import { getToken } from 'next-auth/jwt';
import { NextRequest, NextResponse } from 'next/server';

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

  // Allow public routes without authentication
  if (
    publicPaths.some((p) => pathname === p) ||
    publicPaths.some((p) => pathname.startsWith(p + '/')) ||
    publicPrefixes.some((p) => pathname.startsWith(p))
  ) {
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  // Check authentication
  const token = await getToken({ req: request });
  const isAuthenticated = !!token;

  if (!isAuthenticated) {
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Role-based routing (only restrict /dashboard, /studio, /admin)
  const role = token?.role as string;

  if (role === 'STUDENT' && pathname.startsWith('/studio') || pathname.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/dashboard/student', request.url));
  }

  if (role === 'INSTRUCTOR' && pathname.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/studio', request.url));
  }

  if (role !== 'STUDENT' && pathname.startsWith('/dashboard/student')) {
    if (role === 'INSTRUCTOR') return NextResponse.redirect(new URL('/studio', request.url));
    if (role === 'ADMIN' || role === 'SUPER_ADMIN') return NextResponse.redirect(new URL('/admin', request.url));
  }

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ['/((?!_next|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg)$).*)'],
};
