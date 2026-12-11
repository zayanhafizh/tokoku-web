import { auth } from "@/app/_libs/auth";
import { NextRequest, NextResponse, type NextFetchEvent } from "next/server";
import type { Session } from "next-auth";

const HOME_PATH = "/beranda";

const PUBLIC_PATHS: string[] = ["/login", "/daftar"];

function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

const authProxy = auth((request) => {
  const { pathname } = request.nextUrl;
  const session = request.auth as Session | null;
  const isAuthenticated = session && !session.error;

  if (isPublicPath(pathname)) {
    return isAuthenticated
      ? NextResponse.redirect(new URL(HOME_PATH, request.url))
      : NextResponse.next();
  }

  if (!isAuthenticated) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname === "/") {
    return NextResponse.redirect(new URL(HOME_PATH, request.url));
  }

  return NextResponse.next();
}) as unknown as Promise<(request: NextRequest, event: NextFetchEvent) => Promise<Response>>;

export async function proxy(request: NextRequest, event: NextFetchEvent) {
  const handleAuth = await authProxy;

  return handleAuth(request, event);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|images|icon.svg|robots.txt).*)"],
};
