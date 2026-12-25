import PortfolioAssistant from "@/components/assistant/portfolio-assistant";
import type { Metadata, Viewport } from "next";

import {
  Newsreader,
  Inter,
  JetBrains_Mono,
} from "next/font/google";

import { themeScript } from "@/components/theme/theme-script";

import "./globals.css";
import SiteHeader from "@/components/layout/site-header";

import SiteFooter from "@/components/layout/site-footer";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Global Application Architecture v1.1

   Understand. Analyze. Activate.
   ========================================================= */

/* 01 — PERSONALIZED TYPOGRAPHY */

const newsreader = Newsreader({
  variable: "--font-dm-editorial",
  subsets: ["latin"],
  display: "swap",
  weight: "variable",
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-dm-interface",
  subsets: ["latin"],
  display: "swap",
  weight: "variable",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-dm-technical",
  subsets: ["latin"],
  display: "swap",
  weight: "variable",
});

/* 02 — PROFESSIONAL BRAND CONFIGURATION */

const siteConfig = {
  name: "Drashti Mehta",

  fullName: "Drashti Miteshkumar Mehta",

  title: "Data Scientist",

  brand: "The Intelligence Universe",

  tagline: "Intelligence without boundaries.",

  philosophy: "Understand. Analyze. Activate.",

  description:
    "Drashti Mehta — Data Scientist working across artificial intelligence, machine learning, data engineering, scientific research, data visualization, business analytics, software engineering, and strategic innovation.",

  keywords: [
    "Drashti Mehta",
    "Drashti Miteshkumar Mehta",
    "The Intelligence Universe",

    // Core professional identity

    "Data Scientist",
    "Data Science",
    "Decision Intelligence",

    // Artificial intelligence

    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "AI Engineering",
    "ML Engineering",
    "Generative AI",
    "Large Language Models",
    "Natural Language Processing",
    "LLM Evaluation",
    "Trustworthy AI",
    "Retrieval Augmented Generation",

    // Data engineering

    "Data Engineering",
    "Data Architecture",
    "Data Pipelines",
    "Cloud Computing",
    "Big Data",

    // Analytics and visualization

    "Data Analytics",
    "Business Analytics",
    "Business Intelligence",
    "Data Visualization",
    "Predictive Analytics",
    "Statistical Analysis",

    // Scientific research

    "Scientific Research",
    "Applied Machine Learning",
    "Experimental Design",
    "Computational Intelligence",

    // Software engineering

    "Software Engineering",
    "Data Structures and Algorithms",
    "Low-Level Design",
    "Object-Oriented Programming",
    "Design Patterns",
    "System Design",

    // Business and strategy

    "Business Strategy",
    "Management Consulting",
    "Entrepreneurial Innovation",
    "Digital Transformation",

    // Global professional identity

    "University of North Texas",
    "Global Data Science Portfolio",
  ],
};

/* 03 — SEARCH ENGINE OPTIMIZATION */

export const metadata: Metadata = {
  title: {
    default:
      "Drashti Mehta | Data Scientist — The Intelligence Universe",

    template: "%s | Drashti Mehta",
  },

  description: siteConfig.description,

  applicationName: siteConfig.brand,

  keywords: siteConfig.keywords,

  authors: [
    {
      name: siteConfig.fullName,
    },
  ],

  creator: siteConfig.name,

  publisher: siteConfig.name,

  /* Prevent indexing during development */

  robots: {
    index: false,
    follow: false,
  },

  /* Social media metadata */

  openGraph: {
    type: "website",

    locale: "en_US",

    siteName:
      "Drashti Mehta — The Intelligence Universe",

    title: `${siteConfig.name} | ${siteConfig.title}`,

    description: siteConfig.description,
  },

  /* Social sharing configuration */

  twitter: {
    card: "summary_large_image",

    title: `${siteConfig.name} | ${siteConfig.title}`,

    description: siteConfig.description,
  },

  category: "Data Science and Technology",

  classification:
    "Professional Portfolio, Scientific Research, and Applied Intelligence",
};

/* 04 — RESPONSIVE VIEWPORT CONFIGURATION */

export const viewport: Viewport = {
  width: "device-width",

  initialScale: 1,
};

/* 05 — GLOBAL APPLICATION LAYOUT */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={[
        newsreader.variable,
        inter.variable,
        jetbrainsMono.variable,
      ].join(" ")}
    >
      {/* Initialize appearance before hydration */}

      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeScript,
          }}
        />
      </head>

      {/* Global application body */}

      <body className="min-h-screen flex flex-col antialiased">

        {/* Keyboard accessibility */}

        <a
          href="#main-content"
          className="dm-skip-link"
        >
          Skip to main content
        </a>

        {/* Application content */}

        <SiteHeader />

        {children}

        <SiteFooter />

        <PortfolioAssistant />

      </body>
    </html>
  );
}

/* =========================================================
   END — GLOBAL APPLICATION ARCHITECTURE v1.1
   ========================================================= */