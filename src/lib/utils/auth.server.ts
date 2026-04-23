import type { NextRequest } from "next/server";

/**
 * Server-side auth helpers for use in Next.js middleware / server runtime.
 * These functions read cookies from the incoming NextRequest and do not
 * depend on any browser APIs.
 */
export function getTokenFromRequest(request: NextRequest): string | undefined {
  const tokenKey = process.env.NEXT_PUBLIC_ACCESS_TOKEN_KEY || "";
  return request.cookies.get(tokenKey)?.value;
}

export function hasTokenInRequest(request: NextRequest): boolean {
  return !!getTokenFromRequest(request);
}
