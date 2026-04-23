/**
 * Store.ts
 * Client-side storage & cookie utilities adapted for Next.js
 */
import Cookies from "js-cookie";

// Use NEXT_PUBLIC_ prefix for values exposed to the browser in Next.js
// Cookie path should be "/" not the full URL
const cookieStorePath = "/";

// js-cookie expects `expires` in days (number) or a Date
const defaultOptions: Cookies.CookieAttributes = {
  path: cookieStorePath,
  expires: 30, // days
  sameSite: 'lax', // Ensure cookie works across routes
  secure: process.env.NODE_ENV === 'production', // Only use secure in production
};

export class StoreUtil {
  // session storage helpers (client-side only)
  static set(name: string, data: any) {
    if (!name || typeof window === "undefined") return;
    const value = typeof data === "string" ? data : JSON.stringify(data);
    sessionStorage.setItem(name, value);
  }

  static get(name: string) {
    if (!name || typeof window === "undefined") return null;
    const raw = sessionStorage.getItem(name);
    if (raw == null) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return raw;
    }
  }

  static remove(name: string) {
    if (typeof window === "undefined") return;
    sessionStorage.removeItem(name);
  }

  static removeAll() {
    if (typeof window === "undefined") return;
    sessionStorage.clear();
  }

  // cookie helpers (client-side only) using js-cookie
  static setCookie(
    name: string,
    data: any,
    options: Cookies.CookieAttributes = defaultOptions
  ) {
    if (!name || typeof window === "undefined") return;
    const value = typeof data === "string" ? data : JSON.stringify(data);
    Cookies.set(name, value, options);
  }

  static getCookie(name: string) {
    if (typeof window === "undefined") return undefined;
    const raw = Cookies.get(name);
    if (raw == null) return undefined;
    try {
      return JSON.parse(raw);
    } catch {
      return raw;
    }
  }

  static removeCookie(
    name: string,
    options: Cookies.CookieAttributes = defaultOptions
  ) {
    if (typeof window === "undefined") return;
    Cookies.remove(name, options);
  }

  static removeAllCookies() {
    if (typeof window === "undefined") return;
    const all = Cookies.get();
    Object.keys(all).forEach((c) =>
      Cookies.remove(c, { path: cookieStorePath })
    );
  }
}
