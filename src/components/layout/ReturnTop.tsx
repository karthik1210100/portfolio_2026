import { useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

/** Floating link back to the top, ringed by how much of the page has been read. */
export function ReturnTop() {
  const link = useRef<HTMLAnchorElement>(null);
  const [shown, setShown] = useState(false);
  useScrollProgress((progress, y) => {
    link.current?.style.setProperty("--progress", String(progress));
    setShown(y > window.innerHeight * 0.8);
  });
  return (
    <a ref={link} className="return-top inkfill" href="#hero" aria-label="Back to top" data-shown={shown}>
      <svg className="track" viewBox="0 0 56 56" aria-hidden>
        <circle cx="28" cy="28" r="26" />
        <circle cx="28" cy="28" r="26" pathLength={1} />
      </svg>
      <ArrowUp size={20} aria-hidden />
      <span aria-hidden>Back to top</span>
    </a>
  );
}
