import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { AUTH_CONSTANTS, PUBLIC_ROUTES, AUTH_ROUTES } from '@/features/auth/lib/constants/auth';

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const token = request.cookies.get(AUTH_CONSTANTS.COOKIE_NAME)?.value;

    const isPublicRoute = PUBLIC_ROUTES.some((route) => pathname === route);
    const isAuthRoute = AUTH_ROUTES.some((route) => pathname === route);

    if (token && isAuthRoute) {
        return NextResponse.redirect(new URL(AUTH_CONSTANTS.ROUTES.PETS, request.url));
    }

    if (!token && !isPublicRoute) {
        const loginUrl = new URL(AUTH_CONSTANTS.ROUTES.LOGIN, request.url);
        loginUrl.searchParams.set('redirect', pathname);
        return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif)$).*)',
    ],
};