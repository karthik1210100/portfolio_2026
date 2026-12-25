import type { Resume } from "@/types/resume";

/** The words that count as a mention: "React.js" is "React" in a tech list. */
function terms(skill: string): string[] {
  const base = skill.replace(/\s*\(.*\)$/, "").replace(/\.js$/, "");
  return base.split(/\s*(?:\/|&)\s*/).filter((t) => t.length > 2 || t === base);
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Where a skill shows up: the projects and jobs whose text or tech list names
 * it. Computed from the résumé data so the page can only claim what it shows.
 */
export function skillEvidence(skill: string, resume: Resume): string[] {
  const patterns = terms(skill).map((t) => new RegExp(`(^|[^\\w])${escape(t)}($|[^\\w])`, "i"));
  const mentions = (parts: readonly (string | undefined)[]) => parts.some((part) => part && patterns.some((p) => p.test(part)));
  const projects = resume.projects.filter((p) => mentions([...p.tech, p.description])).map((p) => p.name.split(" — ")[0]!);
  const jobs = resume.experience.filter((j) => mentions([...(j.stack ?? []), j.summary, ...j.achievements])).map((j) => j.organization);
  return [...projects, ...jobs];
}
