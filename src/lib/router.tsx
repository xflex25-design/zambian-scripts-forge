import { useEffect, useState } from "react";

export type RouteInfo = {
  path: string;
  params: Record<string, string>;
  search: URLSearchParams;
};

export function parseLocation(): RouteInfo {
  const rawHash = window.location.hash.startsWith("#")
    ? window.location.hash.slice(1)
    : window.location.hash;

  const search = new URLSearchParams(window.location.search);

  // Handle Supabase auth fragment parameters (e.g. access_token=... or error=...)
  if (
    rawHash.includes("access_token=") ||
    rawHash.includes("type=recovery") ||
    rawHash.includes("type=signup") ||
    rawHash.includes("error=") ||
    rawHash.includes("error_description=")
  ) {
    const fragmentParams = new URLSearchParams(rawHash);
    fragmentParams.forEach((val, key) => search.set(key, val));

    const errorDesc = fragmentParams.get("error_description") || fragmentParams.get("error");
    const isRecovery =
      fragmentParams.get("type") === "recovery" ||
      window.location.search.includes("recovery") ||
      window.location.search.includes("flow=recovery");

    if (errorDesc) {
      return { path: "/login", params: {}, search };
    }
    if (isRecovery) {
      return { path: "/reset-password", params: {}, search };
    }
    return { path: "/account", params: {}, search };
  }

  // Backward-compatible support for legacy "#/..." hash links
  if (rawHash.startsWith("/")) {
    const [pathPart, queryPart] = rawHash.split("?");
    const path = pathPart || "/";
    if (queryPart) {
      const hashParams = new URLSearchParams(queryPart);
      hashParams.forEach((val, key) => search.set(key, val));
    }
    return { path, params: {}, search };
  }

  const path = window.location.pathname || "/";
  if (search.get("flow") === "recovery" && path === "/") {
    return { path: "/reset-password", params: {}, search };
  }

  return { path, params: {}, search };
}

let currentRoute: RouteInfo = typeof window !== "undefined" ? parseLocation() : { path: "/", params: {}, search: new URLSearchParams() };
const listeners = new Set<() => void>();

function notifyRouteChange(scrollTop = true) {
  currentRoute = parseLocation();
  if (scrollTop) {
    window.scrollTo(0, 0);
  }
  listeners.forEach((l) => l());
}

export function navigate(to: string) {
  const cleanTo = to.startsWith("#") ? to.slice(1) : to;
  const target = cleanTo.startsWith("/") ? cleanTo : "/" + cleanTo;

  if (typeof window !== "undefined") {
    const current = window.location.pathname + window.location.search;
    if (current !== target || window.location.hash) {
      window.history.pushState(null, "", target);
    }
    notifyRouteChange(true);
  }
}

export function useRoute(): RouteInfo {
  const [, force] = useState(0);
  useEffect(() => {
    const cb = () => force((n) => n + 1);
    listeners.add(cb);
    return () => {
      listeners.delete(cb);
    };
  }, []);
  return currentRoute;
}

export function matchRoute(pattern: string, path: string): Record<string, string> | null {
  const patternParts = pattern.split("/").filter(Boolean);
  const pathParts = path.split("/").filter(Boolean);
  if (patternParts.length !== pathParts.length) return null;
  const params: Record<string, string> = {};
  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i].startsWith("$")) {
      params[patternParts[i].slice(1)] = decodeURIComponent(pathParts[i]);
    } else if (patternParts[i] !== pathParts[i]) {
      return null;
    }
  }
  return params;
}

if (typeof window !== "undefined") {
  // Clean up legacy #/... hash URLs into clean History paths on initial load
  if (window.location.hash.startsWith("#/")) {
    const clean = window.location.hash.slice(1);
    window.history.replaceState(null, "", clean);
    currentRoute = parseLocation();
  }

  window.addEventListener("popstate", () => notifyRouteChange(true));
  window.addEventListener("hashchange", () => notifyRouteChange(true));
}
