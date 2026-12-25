/**
 * Typed content model for the portfolio.
 *
 * Everything the UI renders is derived from a single `Resume` object, so the
 * site has one source of truth. Changing a job title, adding a project, or
 * reordering skills is a data edit — never a component edit. The compiler
 * guarantees the data stays shaped the way the components expect.
 */

export interface SocialLink {
  readonly label: string;
  readonly href: string;
  /** Icon key resolved by the UI layer (keeps data free of React imports). */
  readonly icon: "github" | "linkedin" | "mail" | "phone" | "globe" | "whatsapp";
  /** Short, copy-friendly handle shown next to the icon. */
  readonly handle: string;
}

export interface Profile {
  readonly name: string;
  readonly title: string;
  /** One-line value proposition, used in the hero. */
  readonly tagline: string;
  readonly location: string;
  /** IANA time zone for the live clock, e.g. "Asia/Kolkata". */
  readonly timezone: string;
  /** One-line availability status shown in the hero, profile and assistant. */
  readonly availability: string;
  /** Canonical public URL of this site, with a trailing slash. */
  readonly siteUrl: string;
  /** Optional portrait in /public; the hero shows a monogram when absent. */
  readonly portraitFileName?: string;
  readonly email: string;
  readonly phone: string;
  /**
   * Résumé PDF filename in /public. The actual URL is built at runtime from
   * `import.meta.env.BASE_URL` so it stays correct under a GitHub Pages
   * project subpath as well as at the domain root.
   */
  readonly resumeFileName: string;
  /** The two-page full edition, in /public beside the one-page résumé. */
  readonly resumeFullFileName: string;
  readonly summary: string;
  /** Short, scannable highlights rendered as hero stat chips. */
  readonly highlights: readonly Highlight[];
  readonly socials: readonly SocialLink[];
}

export interface Highlight {
  readonly value: string;
  readonly label: string;
}

/** A named practice from the "How I Engineer" section. */
export interface Principle {
  readonly title: string;
  readonly description: string;
  readonly icon: PrincipleIcon;
}

export type PrincipleIcon =
  | "spec"
  | "test"
  | "ai"
  | "blast-radius"
  | "security";

export interface SkillGroup {
  readonly category: string;
  readonly items: readonly string[];
}

export interface ExperienceItem {
  readonly role: string;
  readonly organization: string;
  readonly start: string;
  readonly end: string;
  readonly location?: string;
  readonly summary?: string;
  readonly achievements: readonly string[];
  readonly stack?: readonly string[];
  /** Up to eight facets of the job, drawn as the rotating ring beside it. */
  readonly workflow?: readonly WorkflowStep[];
  /** Three short labels for the laptop illustration, when there is no ring. */
  readonly illustration?: readonly [string, string, string];
}

export interface WorkflowStep {
  readonly label: string;
  /** One sentence shown when the step is hovered, focused or tapped. */
  readonly note: string;
  readonly icon: "feature" | "service" | "spec" | "test" | "security" | "notify" | "payments" | "ai";
}

/** The parts of a product, drawn as an explorable hub-and-spoke map. */
export interface ProjectEcosystem {
  readonly hub: string;
  readonly nodes: readonly EcosystemNode[];
}

export interface EcosystemNode {
  readonly label: string;
  readonly note: string;
  readonly icon: "posting" | "proposal" | "escrow" | "messaging" | "dispute";
}

export interface ProjectLink {
  readonly label: string;
  readonly href: string;
}

export interface ProjectItem {
  readonly name: string;
  readonly description: string;
  readonly tech: readonly string[];
  readonly links?: readonly ProjectLink[];
  /** Marks the flagship project for emphasis in the grid. */
  readonly featured?: boolean;
  /** "product" (default) for client work, "oss" for open-source agent skills, "lab" for measured personal AI builds. */
  readonly kind?: "product" | "oss" | "lab";
  /** Repository name under the GitHub account, for a "lab" build. */
  readonly repo?: string;
  /** What the measurement found, in one line, for a "lab" build. */
  readonly result?: string;
  /** Install command for an open-source skill or plugin. */
  readonly install?: string;
  /** Short label shown under the name, e.g. "Marketplace · Rails + React". */
  readonly category?: string;
  /** Interactive map for the flagship project's card. */
  readonly ecosystem?: ProjectEcosystem;
  /** Stages of a request, drawn as the card art when there is no screenshot. */
  readonly flow?: readonly string[];
}

/** A tool or practice in the AI-augmented workflow. */
export interface ToolkitItem {
  readonly name: string;
  readonly kind: "plugin" | "mcp" | "workflow" | "guardrail";
  readonly description: string;
  readonly href?: string;
}

/** Content for the local, in-browser portfolio assistant. */
export interface AssistantContent {
  /** Questions offered as one-tap chips; each must have an answer. */
  readonly suggestions: readonly string[];
}

export interface EducationItem {
  readonly degree: string;
  readonly institution: string;
  readonly year: string;
}

export interface CertificationItem {
  readonly title: string;
  readonly issuer: string;
  readonly year: string;
  readonly note?: string;
  /** Public URL of the certificate itself; the title links to it when set. */
  readonly href?: string;
}

export interface Resume {
  readonly profile: Profile;
  readonly principles: readonly Principle[];
  readonly skills: readonly SkillGroup[];
  readonly experience: readonly ExperienceItem[];
  readonly projects: readonly ProjectItem[];
  readonly education: readonly EducationItem[];
  readonly certifications: readonly CertificationItem[];
  readonly toolkit: readonly ToolkitItem[];
  readonly assistant: AssistantContent;
}
