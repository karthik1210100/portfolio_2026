/**
 * Ordered list of page sections. The header, the active-section tracker and
 * the command palette all read from this one array, so adding or reordering a
 * section is a single edit that stays consistent everywhere.
 */
export interface NavItem {
  readonly id: string;
  readonly label: string;
  /** Shown in the header. The rest are reachable from the command palette. */
  readonly primary?: boolean;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "projects", label: "Work", primary: true },
  { id: "experience", label: "Experience", primary: true },
  { id: "skills", label: "Skills", primary: true },
  { id: "toolkit", label: "AI toolkit" },
  { id: "about", label: "About" },
  { id: "approach", label: "Approach" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact", primary: true },
];

export const PRIMARY_NAV = NAV_ITEMS.filter((item) => item.primary);

/** Sections the header watches. The toolkit lives inside #skills. */
export const TRACKED_IDS = ["hero", ...NAV_ITEMS.map((item) => item.id).filter((id) => id !== "toolkit")];
