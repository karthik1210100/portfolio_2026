import { useLayoutEffect } from "react";

/**
 * Scrolls to the section named in the URL hash (e.g. `/#education`) once the
 * app has rendered.
 *
 * The browser looks for the fragment while the HTML loads, when #root holds
 * only the static fallback, and does not look again after React draws the
 * sections, so a shared section link would otherwise open at the top.
 *
 * A layout effect runs after the sections are in the DOM and before the first
 * paint, so the hero never flashes. `behavior: "instant"` overrides the
 * page-wide smooth scrolling, which would otherwise animate through every
 * section above the target. The fixed header is cleared by the html
 * `scroll-padding-top`.
 */
export function useHashScrollOnLoad(): void {
  useLayoutEffect(() => {
    const raw = window.location.hash.slice(1);
    if (!raw) return;
    let id = raw;
    try {
      id = decodeURIComponent(raw);
    } catch {
      /* malformed escape: fall back to the raw value */
    }
    const target = document.getElementById(id) ?? document.getElementById(raw);
    target?.scrollIntoView({ behavior: "instant", block: "start" });
  }, []);
}
