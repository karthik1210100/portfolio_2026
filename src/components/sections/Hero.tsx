import { resume } from "@/data/resume";
import { ActionPill } from "@/components/ui/ActionPill";
import { Socials } from "@/components/ui/Socials";
import { Studio } from "@/components/hero/Studio";

export function Hero() {
  const { profile } = resume;
  const [first, ...rest] = profile.name.split(" ");
  const last = rest.join(" ");

  return (
    <section id="hero" className="hero wrap" aria-labelledby="name">
      <div className="hero-copy">
        <p className="eyebrow role">{profile.title}</p>
        {/* Shown as "Karthikeyan S."; read out, and indexed, in full. */}
        <h1 id="name" className="display" aria-label={profile.name}>
          {first} <span title={profile.name}>{last.charAt(0)}.</span>
        </h1>
        <p className="lead">{profile.tagline}</p>
        <div className="actions mt-7">
          <ActionPill href="#projects">View projects</ActionPill>
          <ActionPill href={`${import.meta.env.BASE_URL}${profile.resumeFileName}`} download={profile.resumeFileName}>
            Download résumé
          </ActionPill>
        </div>
        <div className="mt-7">
          <Socials show={["github", "linkedin", "mail", "whatsapp"]} label="Profiles and contact" />
        </div>
      </div>
      <Studio />
    </section>
  );
}
