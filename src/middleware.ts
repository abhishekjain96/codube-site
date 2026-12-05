import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || request.nextUrl.hostname || "").toLowerCase();
  const proto = request.headers.get("x-forwarded-proto") || request.nextUrl.protocol.replace(":", "");

  const hostname = host.split(":")[0];

  // Force 301 canonical redirect from www.codube.com (any proto) or http://codube.com -> https://codube.com
  if (hostname === "www.codube.com" || (hostname === "codube.com" && proto === "http")) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.protocol = "https:";
    redirectUrl.hostname = "codube.com";
    redirectUrl.port = "";
    return NextResponse.redirect(redirectUrl, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except internal Next.js assets & static files that do not need middleware overhead,
     * while still redirecting page/API/sitemap/robots requests on www.codube.com.
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
