import { useState } from "react";
import { MessageSquareText, Send, UserRound } from "lucide-react";
import { resume } from "@/data/resume";
import { ActionPill } from "@/components/ui/ActionPill";
import { Reveal } from "@/components/ui/Reveal";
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

export function Contact({ onAskAI }: { onAskAI: () => void }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const { copied, copy } = useCopy();

  const text = compose(name, message);
  const subject = name.trim() ? `Hello from ${name.trim()}` : "Hello from your portfolio";
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <Reveal>
          <h2 id="contact-title" className="headline">
            Let’s talk<span>.</span>
          </h2>
          <p className="lead">{profile.availability}. WhatsApp or email is the fastest way to reach me.</p>
          <p className="mt-4 leading-relaxed text-[var(--muted)]">
            <a className="text-link [overflow-wrap:anywhere]" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <br />
            <a className="text-link" href={`tel:${profile.phone.replace(/\s+/g, "")}`}>
              {profile.phone}
            </a>
          </p>
          <div className="actions mt-6">
            <ActionPill onClick={() => copy(profile.email)} aria-live="polite">
              {copied ? "Email copied" : "Copy email"}
            </ActionPill>
            <ActionPill href={VCARD} download={`${profile.name.replace(/\s+/g, "-")}.vcf`}>
              Save contact
            </ActionPill>
            <ActionPill onClick={onAskAI}>Ask AI about me</ActionPill>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <form className="composer" onSubmit={(e) => e.preventDefault()} aria-label="Write a note">
            <div>
              <label htmlFor="compose-name">
                <UserRound size={17} aria-hidden /> Your name
              </label>
              <input id="compose-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={100} placeholder="Asha from Acme" />
            </div>
            <div>
              <label htmlFor="compose-message">
                <MessageSquareText size={17} aria-hidden /> Message
              </label>
              <textarea
                id="compose-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                maxLength={1500}
                placeholder="Tell me about the role or project…"
              />
            </div>
            <div className="actions">
              <ActionPill tone="peach" href={whatsappHref(profile.phone, text)} icon={<WhatsAppIcon size={17} />}>
                Send on WhatsApp
              </ActionPill>
              <ActionPill href={mailto} icon={<Send size={16} />}>
                Send by email
              </ActionPill>
            </div>
            <p className="fine">Nothing is sent from this page: it opens WhatsApp or your email app with the note filled in.</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
