/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Professional Connection Configuration
   Version: 1.0
   ========================================================= */

export type CollaborationIcon =
  | "career"
  | "consulting"
  | "research"
  | "innovation";

export type CollaborationArea = {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: CollaborationIcon;
  topics: readonly string[];
};

export type ConsultingCapability = {
  index: string;
  title: string;
  description: string;
};

export type ContactChannel = {
  id: string;
  label: string;
  value: string;
  description: string;
  href: string;
  external: boolean;
  icon: "email" | "github" | "calendar" | "linkedin";
};


/* =========================================================
   01 — CONTACT INFORMATION
   ========================================================= */

export const contact = {

  email: "mdrashti143@gmail.com",

  github: "https://github.com/Drashti30",

  meeting: {
    title: "20-Minute Introduction",

    duration: "20 minutes",

    format: "Virtual conversation",

    platform: "Google Calendar",

    href:
      "https://calendar.app.google/QEFQFMmioeMmCfL26",

    description:
      "An introductory conversation to explore professional opportunities, research interests and potential collaboration.",
  },

} as const;


/* =========================================================
   02 — COLLABORATION AREAS
   ========================================================= */

export const collaborationAreas:
  readonly CollaborationArea[] = [

  {
    id: "professional-opportunities",
    index: "01",
    title: "Professional Opportunities",

    description:
      "Exploring opportunities at the intersection of data science, artificial intelligence, engineering and business strategy.",

    icon: "career",

    topics: [
      "Data Science",
      "Artificial Intelligence",
      "Machine Learning",
      "Data Engineering",
      "Technology Strategy",
    ],
  },

  {
    id: "strategic-consulting",
    index: "02",
    title: "Strategic & Analytical Consulting",

    description:
      "Investigating complex business challenges through structured problem-solving, analytical reasoning and evidence-driven decision-making.",

    icon: "consulting",

    topics: [
      "Analytics Strategy",
      "Business Intelligence",
      "AI Evaluation",
      "Performance Measurement",
      "Decision Support",
    ],
  },

  {
    id: "scientific-collaboration",
    index: "03",
    title: "Scientific Collaboration",

    description:
      "Connecting with researchers and interdisciplinary teams interested in trustworthy artificial intelligence and computational discovery.",

    icon: "research",

    topics: [
      "Large Language Models",
      "Clinical AI",
      "Model Evaluation",
      "Knowledge-Grounded AI",
      "Scientific Research",
    ],
  },

  {
    id: "innovation",
    index: "04",
    title: "Innovation & Entrepreneurship",

    description:
      "Exploring emerging technologies and opportunities to translate scientific and analytical ideas into meaningful products.",

    icon: "innovation",

    topics: [
      "AI Products",
      "Emerging Technologies",
      "Product Intelligence",
      "Interdisciplinary Innovation",
      "Entrepreneurial Thinking",
    ],
  },

];


/* =========================================================
   03 — CONSULTING CAPABILITIES
   ========================================================= */

export const consultingCapabilities:
  readonly ConsultingCapability[] = [

  {
    index: "01",
    title: "Analytics Strategy",

    description:
      "Connecting analytical initiatives with business objectives, decision requirements and measurable outcomes.",
  },

  {
    index: "02",
    title: "Dashboard & Reporting Architecture",

    description:
      "Designing meaningful KPI frameworks, analytical dashboards and reporting workflows.",
  },

  {
    index: "03",
    title: "AI & Model Evaluation",

    description:
      "Investigating model performance, factual reliability, evaluation design and implementation considerations.",
  },

  {
    index: "04",
    title: "Data Project Structuring",

    description:
      "Translating complex business requirements into structured analytical and technical approaches.",
  },

  {
    index: "05",
    title: "Predictive Intelligence",

    description:
      "Exploring statistical modeling, forecasting and machine learning approaches to decision-making challenges.",
  },

  {
    index: "06",
    title: "Data Storytelling",

    description:
      "Communicating complex analytical findings through clear narratives and meaningful visual experiences.",
  },

];


/* =========================================================
   04 — PROFESSIONAL APPROACH
   ========================================================= */

export const professionalApproach = [

  {
    index: "01",
    title: "Frame",

    description:
      "Understand the problem, its context and the decisions that matter.",
  },

  {
    index: "02",
    title: "Investigate",

    description:
      "Explore the available data, evidence, assumptions and constraints.",
  },

  {
    index: "03",
    title: "Build",

    description:
      "Develop appropriate analytical, scientific or technical solutions.",
  },

  {
    index: "04",
    title: "Evaluate",

    description:
      "Assess performance, reliability, limitations and practical relevance.",
  },

  {
    index: "05",
    title: "Communicate",

    description:
      "Translate intelligence into understandable insights and meaningful action.",
  },

] as const;


/* =========================================================
   05 — CONNECTION CHANNELS
   ========================================================= */

export const contactChannels:
  readonly ContactChannel[] = [

  {
    id: "email",
    label: "Email",
    value: contact.email,

    description:
      "Professional inquiries and detailed conversations.",

    href:
      `mailto:${contact.email}?subject=${encodeURIComponent(
        "Professional Conversation with Drashti Mehta"
      )}`,

    external: false,
    icon: "email",
  },

  {
    id: "github",
    label: "GitHub",
    value: "github.com/Drashti30",

    description:
      "Public repositories and technical implementations.",

    href: contact.github,

    external: true,
    icon: "github",
  },

  {
    id: "calendar",
    label: "Schedule a Conversation",
    value: "20-Minute Introduction",

    description:
      "Explore available appointments through Google Calendar.",

    href: contact.meeting.href,

    external: true,
    icon: "calendar",
  },

];


/* =========================================================
   END — PROFESSIONAL CONNECTION CONFIGURATION
   ========================================================= */