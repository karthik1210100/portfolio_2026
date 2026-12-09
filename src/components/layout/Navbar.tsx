import { useEffect, useRef, useState } from "react";
import { Command, Menu, X } from "lucide-react";
import { NAV_ITEMS, SECTION_IDS } from "@/config/navigation";
import { resume } from "@/data/resume";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useClock } from "@/hooks/useClock";
import { formatClock, zoneAbbreviation } from "@/lib/clock";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/cn";

/** Fired by the ⌘K button; the command palette listens for it. */
export const OPEN_PALETTE_EVENT = "palette:open";

function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div aria-hidden className="absolute inset-x-0 top-0 h-[2px] overflow-hidden">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-gradient-to-r from-brand-500 via-brand-300 to-accent-400" />
    </div>
  );
}

function ClockPill() {
  const { profile } = resume;
  const now = useClock();
  const city = profile.location.split(",")[0];
  return (
    <span className="glass hidden items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] text-slate-600 md:inline-flex lg:hidden xl:inline-flex dark:text-slate-300">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-70" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-500" />
      </span>
      {city}
      <span className="text-slate-400 dark:text-slate-500">·</span>
      <time dateTime={now.toISOString()} className="tabular-nums text-slate-900 dark:text-white">
        {formatClock(now, profile.timezone)}
      </time>
      <span className="text-slate-400 dark:text-slate-500">{zoneAbbreviation(now, profile.timezone)}</span>
    </span>
  );
}

export function Navbar() {
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-slate-200/70 bg-slate-50/75 backdrop-blur-xl dark:border-white/[0.06] dark:bg-slate-950/70"
          : "border-b border-transparent",
      )}
    >
      <ScrollProgress />
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <div className="flex items-center gap-3">
          <a
            href="#hero"
            className="group inline-flex items-center gap-2 font-display font-bold tracking-tight text-slate-900 dark:text-white"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-400 to-accent-500 text-sm font-extrabold text-slate-950">
              KS
            </span>
            <span className="hidden sm:inline">Karthikeyan</span>
          </a>
          <ClockPill />
        </div>

        {/* Desktop links */}
        <ul className="glass hidden items-center gap-0.5 rounded-full p-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={cn(
                  "block whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium transition-colors xl:px-3",
                  active === item.id
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white",
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
            aria-label="Open command palette"
            title="Command palette (Ctrl K)"
            className="hidden h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white/70 px-2.5 font-mono text-[11px] text-slate-500 transition-colors hover:text-brand-600 sm:inline-flex dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-400 dark:hover:text-brand-300"
          >
            <Command size={13} aria-hidden /> K
          </button>
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden rounded-lg bg-brand-500 px-3.5 py-2 text-[13px] font-semibold text-slate-950 transition-colors hover:bg-brand-400 sm:inline-flex"
          >
            Connect
          </a>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 lg:hidden dark:border-slate-700 dark:text-slate-300"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-slate-200/70 bg-slate-50/95 backdrop-blur lg:hidden dark:border-white/[0.06] dark:bg-slate-950/95">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-3 sm:px-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-md px-3 py-2.5 text-sm font-medium",
                    active === item.id
                      ? "bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300"
                      : "text-slate-700 dark:text-slate-300",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
