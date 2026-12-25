import { useEffect, useRef } from "react";

/**
 * Calls `onChange` with how far down the page the reader is (0 to 1) and the
 * raw offset, at most once per frame. It writes nothing to state itself, so
 * callers can update a style without re-rendering.
 */
export function useScrollProgress(onChange: (progress: number, scrollY: number) => void): void {
  const callback = useRef(onChange);
  useEffect(() => {
    callback.current = onChange;
  });

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      callback.current(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0, window.scrollY);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
}
