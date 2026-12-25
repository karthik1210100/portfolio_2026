import { useRef, useState } from "react";
import { Moon, Sparkles, Sun } from "lucide-react";
import { PRIMARY_NAV, TRACKED_IDS } from "@/config/navigation";
import { resume } from "@/data/resume";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/cn";

/** Opens the command palette from anywhere; the palette listens for it. */
export const OPEN_PALETTE_EVENT = "palette:open";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";
  const label = dark ? "Switch to light theme" : "Switch to dark theme";
  return (
    <button type="button" className="round inkfill theme-toggle cursor-pointer" onClick={toggleTheme} aria-label={label} title={label}>
      <Moon size={17} aria-hidden data-shown={!dark} />
      <Sun size={17} aria-hidden data-shown={dark} />
    </button>
  );
}

export function Navbar({ onAskAI }: { onAskAI: () => void }) {
  const active = useActiveSection(TRACKED_IDS);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useScrollProgress((progress, y) => {
    if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    setScrolled(y > 8);
  });

  return (
    <>
      <div ref={bar} className="reading-progress" aria-hidden />
      <header className={cn("site-header wrap", scrolled && "is-scrolled")}>
        <a className="mark" href="#hero" aria-label={`${resume.profile.name}, home`}>
          KS<span>.</span>
        </a>
        <nav className="site-nav" aria-label="Primary">
          {PRIMARY_NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined}>
              {item.label}
            </a>
          ))}
          <button type="button" className="round inkfill header-ask mr-1.5 cursor-pointer" onClick={onAskAI} aria-label="Ask AI about me" title="Ask AI about me">
            <Sparkles size={16} aria-hidden />
          </button>
          <ThemeToggle />
        </nav>
      </header>
    </>
  );
}
