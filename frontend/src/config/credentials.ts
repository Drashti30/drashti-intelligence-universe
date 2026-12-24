/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Credentials Configuration
   Version: 1.1
   ========================================================= */

export type CredentialCategory =
  | "Professional Certificate"
  | "Technical Certification"
  | "Job Simulation"
  | "Professional Development";

export type CredentialStatus =
  | "completed"
  | "in-progress";

export type CredentialIcon =
  | "analytics"
  | "database"
  | "code"
  | "business"
  | "cloud";

export interface Credential {
  id: string;
  title: string;
  issuer: string;
  platform?: string;
  year?: number;
  category: CredentialCategory;
  status: CredentialStatus;
  icon: CredentialIcon;
  skills: readonly string[];
  verificationUrl?: string;
  documentUrl?: string;
}

/* =========================================================
   PROFESSIONAL CREDENTIALS
   ========================================================= */

export const credentials: readonly Credential[] = [
  {
    id: "google-data-analytics",
    title: "Google Data Analytics",
    issuer: "Google",
    platform: "Coursera",
    year: 2026,
    category: "Professional Certificate",
    status: "completed",
    icon: "analytics",

    skills: [
      "Data Analytics",
      "Data Cleaning",
      "SQL",
      "Data Visualization",
      "Business Insights",
    ],
  },

  {
    id: "hackerrank-sql",
    title: "SQL (Advanced)",
    issuer: "HackerRank",
    year: 2024,
    category: "Technical Certification",
    status: "completed",
    icon: "database",

    skills: [
      "SQL",
      "Complex Queries",
      "Database Analysis",
    ],
  },

  {
    id: "hackerrank-python",
    title: "Python",
    issuer: "HackerRank",
    year: 2024,
    category: "Technical Certification",
    status: "completed",
    icon: "code",

    skills: [
      "Python",
      "Programming",
      "Problem Solving",
    ],
  },

  {
    id: "accenture-data-analytics",
    title: "Data Analytics & Visualization",
    issuer: "Accenture North America",
    platform: "Forage",
    year: 2024,
    category: "Job Simulation",
    status: "completed",
    icon: "business",

    skills: [
      "Business Analytics",
      "Data Interpretation",
      "Data Visualization",
      "Data Storytelling",
    ],
  },

  {
    id: "aws-ai-practitioner",
    title: "AWS AI Practitioner",
    issuer: "Amazon Web Services",
    category: "Professional Development",
    status: "in-progress",
    icon: "cloud",

    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "Cloud Computing",
    ],
  },
];

/* =========================================================
   DERIVED COLLECTIONS
   ========================================================= */

export const completedCredentials =
  credentials.filter(
    (credential) =>
      credential.status === "completed"
  );

export const ongoingCredentials =
  credentials.filter(
    (credential) =>
      credential.status === "in-progress"
  );

/* =========================================================
   END — CREDENTIALS CONFIGURATION
   ========================================================= */