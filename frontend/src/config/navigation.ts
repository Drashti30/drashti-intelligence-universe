/* =========================================================
   DM INTELLIGENCE UNIVERSE
   Central Navigation Configuration v1.0
   ========================================================= */

export type NavigationItem = {
  id: string;
  label: string;
  href: string;
  description: string;
  index: string;
};

export const navigationItems: readonly NavigationItem[] = [
  {
    id: "universe",
    label: "Universe",
    href: "/#universe",
    description: "An interconnected intelligence ecosystem.",
    index: "01",
  },
  {
    id: "expertise",
    label: "Expertise",
    href: "/#expertise",
    description: "Scientific, technical and strategic capabilities.",
    index: "02",
  },
  {
    id: "work",
    label: "Work",
    href: "/#work",
    description: "Professional experience, projects and impact.",
    index: "03",
  },
  {
    id: "research",
    label: "Research",
    href: "/#research",
    description: "Scientific exploration and experimentation.",
    index: "04",
  },
  {
    id: "industries",
    label: "Industries",
    href: "/#industries",
    description: "Applied intelligence across industries.",
    index: "05",
  },
  {
    id: "lab",
    label: "Lab",
    href: "/#lab",
    description: "Interactive AI and data science experiments.",
    index: "06",
  },
  {
    id: "perspectives",
    label: "Perspectives",
    href: "/#perspectives",
    description: "Ideas, insights and emerging technologies.",
    index: "07",
  },
  {
    id: "about",
    label: "About",
    href: "/#about",
    description: "The person behind the intelligence.",
    index: "08",
  },
  {
    id: "connect",
    label: "Connect",
    href: "/#connect",
    description: "Conversations, collaboration and opportunities.",
    index: "09",
  },
];

/* =========================================================
   END — NAVIGATION CONFIGURATION
   ========================================================= */