import { useEffect, type RefObject } from "react";

/** Marks an element `.offscreen` while it is out of view, which pauses its CSS animations. */
export function usePauseOffscreen(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) node.classList.toggle("offscreen", !entry.isIntersecting);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);
}
