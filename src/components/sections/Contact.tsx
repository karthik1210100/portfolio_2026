import { useState } from "react";
import { Check, Copy, Mail, Phone, Send, UserPlus } from "lucide-react";
import { resume } from "@/data/resume";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { useCopy } from "@/hooks/useCopy";
import { whatsappHref } from "@/lib/whatsapp";
import { vcardHref } from "@/lib/vcard";

const { profile } = resume;
const firstName = profile.name.split(" ")[0];

const VCARD = vcardHref({
  name: profile.name,
  title: profile.title,
  email: profile.email,
  phone: profile.phone,
  url: profile.siteUrl,
  location: profile.location,
});

function compose(name: string, message: string): string {
  const intro = name.trim() ? `Hi ${firstName}, I'm ${name.trim()}.` : `Hi ${firstName},`;
  return message.trim() ? `${intro} ${message.trim()}` : `${intro} I found your portfolio and would like to talk.`;
}

export function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const { copied, copy } = useCopy();

  const text = compose(name, message);
  const subject = name.trim() ? `Hello from ${name.trim()}` : "Hello from your portfolio";
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

  const field =
    "w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-slate-500";

  return (
    <Section id="contact" className="pb-36 sm:pb-40">
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 p-6 sm:p-10 lg:p-14 dark:border-white/[0.07]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brand-500/15 blur-[100px]" />
          <div className="absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-accent-400/10 blur-[100px]" />
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">08 · Contact</p>
            <h2 className="mt-3 font-display text-5xl font-extrabold tracking-tight text-slate-900 sm:text-7xl dark:text-white">
              Let's <span className="text-gradient">build.</span>
            </h2>
            <p className="mt-5 max-w-md text-pretty leading-relaxed text-slate-600 dark:text-slate-400">
              {profile.availability}. WhatsApp or email is the fastest way to reach me; I usually reply within a day.
            </p>

            <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
              <li className="glass flex items-center gap-3 rounded-xl px-4 py-3 sm:col-span-2">
                <Mail size={18} aria-hidden className="shrink-0 text-brand-500" />
                <a href={`mailto:${profile.email}`} className="min-w-0 flex-1 truncate text-sm font-medium text-slate-900 hover:text-brand-600 dark:text-white dark:hover:text-brand-300">
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={() => copy(profile.email)}
                  aria-label={copied ? "Email address copied" : "Copy email address"}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
                </button>
              </li>
              <li>
                <a href="tel:+917812856527" className="glass flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-900 hover:text-brand-600 dark:text-white dark:hover:text-brand-300">
                  <Phone size={18} aria-hidden className="text-brand-500" /> {profile.phone}
                </a>
              </li>
              <li>
                <a href={VCARD} download={`${profile.name.replace(/\s+/g, "-")}.vcf`} className="glass flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-900 hover:text-brand-600 dark:text-white dark:hover:text-brand-300">
                  <UserPlus size={18} aria-hidden className="text-brand-500" /> Save contact
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {profile.socials
                .filter((s) => s.icon === "github" || s.icon === "linkedin")
                .map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-brand-300"
                  >
                    <Icon name={social.icon} size={15} /> {social.label}
                  </a>
                ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form onSubmit={(e) => e.preventDefault()} className="glass rounded-2xl p-5 sm:p-6" aria-labelledby="compose-title">
              <p id="compose-title" className="font-semibold text-slate-900 dark:text-white">Write a note</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Nothing is sent from this page: it opens WhatsApp or your email app with the note filled in.
              </p>
              <label htmlFor="compose-name" className="mt-5 block text-xs font-medium text-slate-600 dark:text-slate-300">
                Your name
              </label>
              <input id="compose-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Asha from Acme" className={`${field} mt-1.5`} />
              <label htmlFor="compose-message" className="mt-4 block text-xs font-medium text-slate-600 dark:text-slate-300">
                Message
              </label>
              <textarea
                id="compose-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                placeholder="We're hiring a full-stack engineer for…"
                className={`${field} mt-1.5 resize-none`}
              />
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                <a
                  href={whatsappHref(profile.phone, text)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-brand-400"
                >
                  <WhatsAppIcon size={18} /> Send on WhatsApp
                </a>
                <a
                  href={mailto}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-white/15 dark:text-slate-100 dark:hover:text-brand-300"
                >
                  <Send size={16} aria-hidden /> Send by email
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
