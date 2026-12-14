import { ArrowDown, Download, MapPin } from "lucide-react";
import { resume } from "@/data/resume";
import { Icon } from "@/components/ui/Icon";

/** Tech chips that float around the monogram card. Purely decorative. */
const ORBIT = [
  { label: "React 19", className: "left-[-5.5rem] top-6 sm:left-[-7.5rem]", delay: "0s" },
  { label: "Ruby on Rails", className: "right-[-6rem] top-14 sm:right-[-8.5rem]", delay: "1.2s" },
  { label: "TypeScript", className: "left-[-6rem] bottom-16 sm:left-[-8rem]", delay: "2.1s" },
  { label: "Bun + Hono", className: "right-[-5.5rem] bottom-8 sm:right-[-7.5rem]", delay: "0.6s" },
] as const;

export function Hero() {
  const { profile } = resume;
  const [first, ...rest] = profile.name.split(" ");
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <section id="hero" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pb-28 pt-24 sm:pt-28">
      {/* Backdrop: grid, glow and the giant outlined name. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid text-slate-900 opacity-[0.05] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] dark:text-white dark:opacity-[0.06]" />
        <div className="absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/15 blur-[110px] dark:bg-brand-500/10" />
        <div className="absolute inset-x-0 top-[16%] select-none text-center font-display font-extrabold uppercase leading-[0.85] tracking-tighter text-slate-900 dark:text-white">
          <div className="text-[clamp(3.4rem,13vw,11.5rem)] opacity-[0.06]">{first}</div>
          <div className="text-outline text-[clamp(3rem,11.5vw,10rem)]">{rest.join(" ")}</div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 sm:px-8">
        {/* Portrait slot: a photo when one is configured, otherwise a monogram card. */}
        <div className="relative mx-auto mt-6 sm:mt-10">
          <div className="relative h-56 w-56 sm:h-64 sm:w-64">
            <div className="absolute -inset-px rounded-[2.2rem] bg-gradient-to-br from-brand-400/60 via-white/10 to-accent-400/40 opacity-70" />
            <div className="glass relative grid h-full w-full place-items-center overflow-hidden rounded-[2.2rem] shadow-2xl shadow-brand-500/10">
              {profile.portraitFileName ? (
                <img
                  src={`${import.meta.env.BASE_URL}${profile.portraitFileName}`}
                  alt={`Portrait of ${profile.name}`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <span className="relative grid h-24 w-24 place-items-center">
                    <span className="absolute inset-0 animate-pulse-ring rounded-full border border-brand-400/50" />
                    <span className="grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-accent-500 font-display text-4xl font-extrabold text-slate-950">
                      {initials}
                    </span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">~/karthik — zsh</span>
                  <span className="font-mono text-xs text-brand-600 dark:text-brand-300">
                    spec → test → ship<span className="ml-0.5 inline-block w-1.5 animate-pulse">▍</span>
                  </span>
                </div>
              )}
            </div>
            {ORBIT.map((chip) => (
              <span
                key={chip.label}
                aria-hidden
                style={{ animationDelay: chip.delay }}
                className={`glass absolute hidden animate-float items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[11px] text-slate-700 shadow-lg sm:inline-flex dark:text-slate-200 ${chip.className}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                {chip.label}
              </span>
            ))}
          </div>
        </div>

        {/* Headline row */}
        <div className="reveal mt-auto grid gap-8 pt-12 lg:grid-cols-[1.35fr_1fr] lg:items-end" data-visible="true">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
              </span>
              {profile.availability}
            </p>
            <h1 className="mt-4 text-balance font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
              {profile.name}
            </h1>
            <p className="mt-3 text-lg font-semibold text-slate-700 sm:text-xl dark:text-slate-200">
              {profile.title}
              <span className="text-gradient block">spec-driven, test-first, AI-augmented</span>
            </p>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-slate-600 dark:text-slate-400">{profile.tagline}</p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
              <MapPin size={15} aria-hidden /> {profile.location}
            </p>
          </div>

          <div className="flex flex-col gap-5 lg:items-end">
            <dl className="grid w-full grid-cols-2 gap-2.5 sm:grid-cols-4 lg:max-w-md lg:grid-cols-2">
              {profile.highlights.map((item) => (
                <div key={item.label} className="glass rounded-2xl px-4 py-3">
                  <dt className="font-display text-lg font-bold text-slate-900 dark:text-white">{item.value}</dt>
                  <dd className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.label}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-slate-950"
              >
                View projects
                <ArrowDown size={16} aria-hidden />
              </a>
              <a
                href={`${import.meta.env.BASE_URL}${profile.resumeFileName}`}
                download={profile.resumeFileName}
                className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:text-brand-600 dark:text-slate-100 dark:hover:text-brand-300"
              >
                <Download size={16} aria-hidden />
                Download résumé
              </a>
              <a
                href={`${import.meta.env.BASE_URL}${profile.resumeFullFileName}`}
                download={profile.resumeFullFileName}
                className="rounded-full px-3 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-300"
              >
                Full résumé (2 pages)
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full px-3 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-300"
              >
                Get in touch
              </a>
              {profile.socials
                .filter((s) => s.icon === "github" || s.icon === "linkedin")
                .map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-colors hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-300"
                  >
                    <Icon name={social.icon} size={19} />
                  </a>
                ))}
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to profile"
        className="absolute bottom-24 left-1/2 hidden -translate-x-1/2 text-slate-400 transition-colors hover:text-brand-400 lg:block"
      >
        <ArrowDown size={18} className="animate-bounce" aria-hidden />
      </a>
    </section>
  );
}
