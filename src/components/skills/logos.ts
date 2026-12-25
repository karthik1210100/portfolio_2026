import {
  Bell, Bot, Braces, ChartLine, CircleCheck, Clock, Code, Cpu, CreditCard, Database, FileCheck, FolderTree, KeyRound,
  Layers, Link, ListChecks, Lock, MessagesSquare, Network, Puzzle, ScanSearch, ScrollText, Server, ShieldCheck, Smartphone,
  TestTube, UserCheck, Zap, type LucideIcon,
} from "lucide-react";

const FILES = import.meta.glob<string>("../../assets/skills/*.svg", { eager: true, query: "?url", import: "default" });
const file = (name: string) => FILES[`../../assets/skills/${name}.svg`];

interface Logo {
  /** Logo file in src/assets/skills, from devicon (MIT). */
  readonly logo?: string;
  /** Line icon for practices and tools without a logo. */
  readonly icon?: LucideIcon;
  readonly hue: number;
  /** The logo is near-black and has to be inverted on the dark theme. */
  readonly mono?: boolean;
}

const LOGOS: Record<string, Logo> = {
  TypeScript: { logo: "typescript", hue: 214 },
  Ruby: { logo: "ruby", hue: 5 },
  JavaScript: { logo: "javascript", hue: 43 },
  Python: { logo: "python", hue: 211 },
  SQL: { icon: Database, hue: 208 },
  HTML5: { logo: "html5", hue: 14 },
  CSS3: { logo: "css3", hue: 205 },
  "Ruby on Rails": { logo: "rails", hue: 0 },
  Bun: { logo: "bun", hue: 30 },
  Hono: { icon: Zap, hue: 18 },
  "Node.js": { logo: "nodejs", hue: 113 },
  "REST APIs": { icon: Braces, hue: 265 },
  Microservices: { icon: Network, hue: 250 },
  "Action Cable / WebSockets": { icon: MessagesSquare, hue: 340 },
  "Sidekiq & scheduled jobs": { icon: Clock, hue: 352 },
  Django: { logo: "django", hue: 152, mono: true },
  "React.js": { logo: "react", hue: 198 },
  "Material UI": { logo: "materialui", hue: 210 },
  "react-native-web": { icon: Smartphone, hue: 198 },
  "Tailwind CSS": { logo: "tailwindcss", hue: 191 },
  Bootstrap: { logo: "bootstrap", hue: 265 },
  PostgreSQL: { logo: "postgresql", hue: 207 },
  MySQL: { logo: "mysql", hue: 200 },
  Redis: { logo: "redis", hue: 5 },
  Sidekiq: { icon: Layers, hue: 352 },
  "Sidekiq Scheduler": { icon: Clock, hue: 330 },
  "Test-Driven Development": { icon: TestTube, hue: 140 },
  "Automated / integration testing": { icon: ListChecks, hue: 160 },
  RSpec: { logo: "rspec", hue: 190 },
  Jest: { logo: "jest", hue: 340 },
  "Bun test": { logo: "bun", hue: 30 },
  "Structure-check gates": { icon: FolderTree, hue: 28 },
  Postman: { logo: "postman", hue: 16 },
  "OpenSpec (spec-driven development)": { icon: ScrollText, hue: 275 },
  TDD: { icon: TestTube, hue: 140 },
  "AI-augmented development": { icon: Bot, hue: 280 },
  "Agentic coding": { icon: Cpu, hue: 320 },
  "Reusable skills": { icon: Puzzle, hue: 24 },
  "Code review": { icon: FileCheck, hue: 210 },
  "CI gating": { icon: CircleCheck, hue: 145 },
  JWT: { icon: KeyRound, hue: 300 },
  Pundit: { icon: UserCheck, hue: 220 },
  CanCanCan: { icon: ShieldCheck, hue: 350 },
  "IDOR remediation": { icon: Lock, hue: 10 },
  "Signed / expiring URLs": { icon: Link, hue: 200 },
  "Participant-scoped authorization": { icon: UserCheck, hue: 265 },
  "AI security scanning": { icon: ScanSearch, hue: 285 },
  "AWS S3": { logo: "aws", hue: 32 },
  "Active Storage": { icon: Server, hue: 355 },
  Docker: { logo: "docker", hue: 205 },
  "Docker Compose": { logo: "docker", hue: 205 },
  nginx: { logo: "nginx", hue: 145 },
  Jenkins: { logo: "jenkins", hue: 8 },
  "GitLab CI": { logo: "gitlab", hue: 18 },
  "Cashfree (escrow / payouts / KYC)": { icon: CreditCard, hue: 262 },
  PostHog: { icon: ChartLine, hue: 28 },
  Prometheus: { logo: "prometheus", hue: 14 },
  Yabeda: { icon: ChartLine, hue: 200 },
  BugSnag: { icon: Bell, hue: 230 },
  Git: { logo: "git", hue: 12 },
  GitHub: { logo: "github", hue: 260, mono: true },
  Bitbucket: { logo: "bitbucket", hue: 215 },
};

export interface SkillArt {
  readonly src?: string;
  readonly Glyph: LucideIcon;
  readonly hue: number;
  readonly mono: boolean;
}

/** Artwork for a skill. One that is not listed still gets a neutral code icon. */
export function skillArt(skill: string): SkillArt {
  const entry = LOGOS[skill];
  return { src: entry?.logo && file(entry.logo), Glyph: entry?.icon ?? Code, hue: entry?.hue ?? 270, mono: entry?.mono ?? false };
}
