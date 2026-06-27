import { NextResponse, type NextRequest } from "next/server";
import { adminAuthCookieName, adminAuthCookieValue } from "@/lib/adminAuth";

export function proxy(request: NextRequest) {
  const isAuthenticated =
    request.cookies.get(adminAuthCookieName)?.value === adminAuthCookieValue;

  if (isAuthenticated) {
    return NextResponse.next();
  }

  const loginUrl = new URL("/admin", request.url);
  loginUrl.searchParams.set("next", request.nextUrl.pathname);

  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/admin/products/:path*"],
};
