/**
 * Google Analytics gtag helpers. Only works when NEXT_PUBLIC_GA_MEASUREMENT_ID is set.
 */

declare global {
  interface Window {
    gtag?: (command: "config" | "event" | "js", targetId: string, params?: Record<string, unknown>) => void;
    dataLayer?: unknown[];
  }
}

export function gtagEvent(
  action: string,
  params?: Record<string, string | number | boolean | undefined>
): void {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", action, params);
}
