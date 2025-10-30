import { NextRequest, NextResponse } from 'next/server';
import { auth_token } from '@/constants';
import Routes from './Routes';

export default function middleware(req: NextRequest) {
  const token = req.cookies.get(auth_token)?.value;
  const { pathname } = req.nextUrl;

  if (!token && (pathname === "/resume" || pathname === "/resume/")) {
    return NextResponse.redirect(new URL(Routes.signin, req.url));
  }

  if (!token && pathname.includes("dashboard")) {
    return NextResponse.redirect(new URL(Routes.signin, req.url));
  }

  if ((pathname === '/signin' || pathname === '/signup') && token) {
    return NextResponse.redirect(new URL('/dashboard', req.url));
  }

  // Redirect unauthenticated users trying to access dashboard
  if (!token && pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL(Routes.signin, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};
