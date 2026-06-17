import { getToken } from 'next-auth/jwt';
import { NextRequest, NextResponse } from 'next/server';

const publicPaths = ['/auth/login', '/auth/register', '/auth/forgot-password', '/api/auth'];
const publicPrefixes = ['/api'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Detect tenant from host or path
  const host = request.headers.get('host') || '';
  const tenantSlug = host.split('.')[0]; // tenant.eduflow.id → 'tenant'
  const requestHeaders = new Headers(request.headers);
  if (tenantSlug && tenantSlug !== 'www' && tenantSlug !== 'localhost:3000') {
    requestHeaders.set('x-tenant-slug', tenantSlug);
    requestHeaders.set('x-tenant-id', tenantSlug);
  }

  // Skip middleware for public paths
  if (
    publicPaths.some((p) => pathname.startsWith(p)) ||
    publicPrefixes.some((p) => pathname.startsWith(p))
  ) {
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  // Check auth
  const token = await getToken({ req: request });
  const isAuthenticated = !!token;

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Role-based routing
  const role = token?.role as string;

  // If user is student, only allow /dashboard/student paths
  if (role === 'STUDENT' && !pathname.startsWith('/dashboard/student') && !pathname.startsWith('/api')) {
    return NextResponse.redirect(new URL('/dashboard/student', request.url));
  }

  // If user is instructor, only allow /studio and some dashboard paths
  if (role === 'INSTRUCTOR' && !pathname.startsWith('/studio') && !pathname.startsWith('/dashboard') && !pathname.startsWith('/api')) {
    return NextResponse.redirect(new URL('/studio', request.url));
  }

  // If user is admin, only allow /admin paths
  if (
    (role === 'ADMIN' || role === 'SUPER_ADMIN') &&
    !pathname.startsWith('/admin') && !pathname.startsWith('/api')
  ) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ['/((?!_next|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg)$).*)'],
};
