import { NextRequest, NextResponse } from "next/server";
// AuthUtil is client-side only; for middleware use server helper below
import { hasTokenInRequest } from "./lib/utils/auth.server";
import {
  AuthRoutes,
  AdminRoutes,
  WebsiteRoutes,
} from "./lib/services/constants";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Define public routes that don't need authentication
  const publicRoutes = [
    ...Object.values(AuthRoutes),
    ...Object.values(WebsiteRoutes),
  ];
  const isPublicRoute = publicRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // Use server-safe helper to check token from request cookies
  const hasToken = hasTokenInRequest(request);

  // Special-case root path so unauthenticated users can reach the public website home
  if (pathname === "/") {
    if (hasToken) {

    
      return NextResponse.redirect(new URL(AdminRoutes.DASHBOARD, request.url));
    }
    return NextResponse.redirect(new URL(WebsiteRoutes.HOME, request.url));
  }

  if (!hasToken && !isPublicRoute) {
    // User is not authenticated and trying to access protected route
    // Don't call client-only logout here; just redirect to the login page.
    return NextResponse.redirect(new URL(AuthRoutes.LOGIN, request.url));
  }

  if (hasToken && isPublicRoute) {
    // User is authenticated but trying to access auth pages - redirect to dashboard
    return NextResponse.redirect(new URL(AdminRoutes.DASHBOARD, request.url));
  }

  // Handle other path-based redirects
  switch (pathname) {
    case "/auth":
      return NextResponse.redirect(new URL(AuthRoutes.LOGIN, request.url));
    case "/login":
      return NextResponse.redirect(new URL(AuthRoutes.LOGIN, request.url));
    case "/admin":
      return NextResponse.redirect(new URL(AdminRoutes.DASHBOARD, request.url));
    default:
      break;
  }

  return NextResponse.next();
}

// Configure which paths the middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.gif$|.*\\.svg$).*)",
  ],
};
