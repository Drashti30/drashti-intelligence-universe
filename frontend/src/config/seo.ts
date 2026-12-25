/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Central SEO Configuration
   Version: 1.0

   Understand. Analyze. Activate.
   ========================================================= */

export const siteConfig = {
  name: "The Intelligence Universe",

  author: "Drashti Mehta",

  fullName: "Drashti Miteshkumar Mehta",

  title:
    "Drashti Mehta | Data Scientist, AI & Research",

  description:
    "Explore Drashti Mehta's professional portfolio across data science, artificial intelligence, machine learning, data engineering, analytics, scientific research and business strategy.",

  url:
    "https://drashti-mehta-portfolio.netlify.app",

  locale: "en_US",

  language: "en",

  role: "Data Scientist",

  email: "mdrashti143@gmail.com",

  github: "https://github.com/Drashti30",

  linkedin: "https://www.linkedin.com/in/mehtadrashti/",

  portrait: "/images/profile/headshot.png",

  socialImage: "/opengraph-image",

  keywords: [
    "Drashti Mehta",
    "Drashti Miteshkumar Mehta",
    "Data Scientist",
    "Data Science Portfolio",
    "Artificial Intelligence",
    "Machine Learning",
    "Data Engineering",
    "Natural Language Processing",
    "Large Language Models",
    "Generative AI",
    "Scientific Research",
    "Business Analytics",
    "Data Visualization",
    "Business Intelligence",
    "Python",
    "SQL",
    "Predictive Analytics",
    "Clinical AI",
    "Model Evaluation",
    "Retrieval-Augmented Generation",
    "University of North Texas",
    "Decision Intelligence",
    "Technology Strategy",
    "Innovation",
    "The Intelligence Universe",
  ],

} as const;


/* =========================================================
   PRODUCTION INDEXING CONTROL

   Indexing is explicitly enabled only for the
   approved public production deployment.
   ========================================================= */

export const isIndexingEnabled =
  process.env.NODE_ENV === "production" &&
  process.env.SITE_INDEXABLE === "true" &&
  (
    !process.env.CONTEXT ||
    process.env.CONTEXT === "production"
  );


/* =========================================================
   CANONICAL URL GENERATION
   ========================================================= */

export function absoluteUrl(path = "/"): string {
  const normalizedPath =
    path.startsWith("/") ? path : `/${path}`;

  return new URL(
    normalizedPath,
    siteConfig.url
  ).toString();
}


/* =========================================================
   CORE PUBLIC ROUTES
   ========================================================= */

export const publicRoutes = [
  "/",
  "/expertise",
  "/work",
  "/projects",
  "/research",
  "/industries",
  "/lab",
  "/perspectives",
  "/about",
  "/connect",
] as const;


/* =========================================================
   END — CENTRAL SEO CONFIGURATION
   ========================================================= */