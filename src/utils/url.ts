const SITE_ORIGIN = "https://tona0516.github.io";

/**
 * Resolve an internal route or asset path with Astro's BASE_URL.
 * Guards against duplicate base prefixes and ensures clean slashes.
 */
export function withBase(path: string): string {
  const rawBase = import.meta.env.BASE_URL ?? "/";
  const base = rawBase.endsWith("/") ? rawBase.slice(0, -1) : rawBase;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;

  if (base && (cleanPath === base || cleanPath.startsWith(`${base}/`))) {
    return cleanPath;
  }

  if (cleanPath === "/") {
    return base ? `${base}/` : "/";
  }

  return `${base}${cleanPath}`;
}

/**
 * Build an absolute URL including the site origin and base path (for canonical / OGP).
 */
export function absoluteUrl(path: string): string {
  return `${SITE_ORIGIN}${withBase(path)}`;
}
