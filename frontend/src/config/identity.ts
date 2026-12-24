/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Professional Identity Configuration
   ========================================================= */

export const identity = {
  name: "Drashti Mehta",

  fullName: "Drashti Miteshkumar Mehta",

  initials: "DM",

  primaryRole: "Data Scientist",

  brand: "The Intelligence Universe",

  headline: {
    primary: "Intelligence",
    secondary: "without boundaries.",
  },

  philosophy: [
    "Understand",
    "Analyze",
    "Activate",
  ],

  positioning:
    "Connecting science, engineering and strategy to transform complex data into meaningful intelligence.",

  perspective:
    "Global perspective. Interdisciplinary thinking.",

  education: {
    masters: {
      degree: "Master of Science",
      field: "Data Science",
      university: "University of North Texas",
    },

    bachelors: {
      degree: "Bachelor of Engineering",
      field: "Information Technology",
      university: "Gujarat Technological University",
    },
  },

  disciplines: [
    {
      id: "data-science",
      label: "Data Science",
      color: "var(--accent)",
      description:
        "Statistical reasoning, predictive modeling and intelligent decision-making.",
    },

    {
      id: "artificial-intelligence",
      label: "AI & ML",
      color: "var(--dm-data-blue)",
      description:
        "Machine learning, natural language processing and applied artificial intelligence.",
    },

    {
      id: "engineering",
      label: "Engineering",
      color: "var(--dm-data-green)",
      description:
        "Data pipelines, scalable systems and software engineering principles.",
    },

    {
      id: "analytics",
      label: "Analytics",
      color: "var(--dm-jade)",
      description:
        "Business intelligence, experimentation and analytical decision support.",
    },

    {
      id: "visualization",
      label: "Visualization",
      color: "var(--dm-data-purple)",
      description:
        "Communicating complex information through intuitive visual experiences.",
    },

    {
      id: "research",
      label: "Research",
      color: "var(--accent-secondary)",
      description:
        "Scientific inquiry, model evaluation and evidence-driven experimentation.",
    },

    {
      id: "strategy",
      label: "Strategy",
      color: "var(--dm-champagne)",
      description:
        "Business transformation, strategic thinking and decision intelligence.",
    },

    {
      id: "innovation",
      label: "Innovation",
      color: "var(--dm-data-coral)",
      description:
        "Entrepreneurial thinking and interdisciplinary problem-solving.",
    },
  ],
} as const;

export type Discipline =
  (typeof identity.disciplines)[number];

/* =========================================================
   END — PROFESSIONAL IDENTITY CONFIGURATION
   ========================================================= */