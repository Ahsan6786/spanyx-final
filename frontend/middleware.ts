import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const CANONICAL_HOSTS = new Set(['spanyx.in', 'www.spanyx.in']);

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const hostHeader = (request.headers.get('host') || '').split(':')[0].toLowerCase();

  // Prevent duplicate indexing of preview, staging, IP, or Vercel domains
  if (
    hostHeader &&
    !CANONICAL_HOSTS.has(hostHeader) &&
    hostHeader !== 'localhost' &&
    hostHeader !== '127.0.0.1'
  ) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
