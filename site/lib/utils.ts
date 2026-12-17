import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function truncateText(text: string, maxLength: number = 120) {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "...";
}

export function getDirectionsUrl(address: string) {
  const encodedAddress = encodeURIComponent(address);
  return `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;
};


export function getClientFileUrl(path: string) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (typeof path !== 'string' || !path) {
    return undefined;
  }

  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  return `${baseUrl}/storage/${path}`;
}
export function getServerFileUrl(path: string) {
  const baseUrl = process.env.API_INTERNAL_URL; 
  if (typeof path !== 'string' || !path) {
    return undefined;
  }

  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  return `${baseUrl}/storage/${path}`;
}
/** Prefix an internal path with the site's base path (e.g. /anaya on GitHub Pages) for plain <a> links. */
export const withBase = (href?: string) =>
  href && href.startsWith("/") && !href.startsWith("//")
    ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${href}`
    : href;
