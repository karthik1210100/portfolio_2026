import type { ProjectItem } from "@/types/resume";

/** "Dezinersknot — Design-Services Marketplace…" is "Dezinersknot" on a card. */
export const shortName = (project: ProjectItem): string => project.name.split(" — ")[0]!;

const SCREENSHOTS = import.meta.glob<string>("../../assets/projects/*.webp", { eager: true, query: "?url", import: "default" });

/** A build's screenshot is the file named after its repository. */
export const screenshotOf = (project: ProjectItem): string | undefined =>
  project.repo ? SCREENSHOTS[`../../assets/projects/${project.repo}.webp`] : undefined;
