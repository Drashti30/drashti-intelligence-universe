import type {
  Metadata,
  Viewport,
} from "next";

import type { ReactNode } from "react";

import {
  Newsreader,
  Inter,
  JetBrains_Mono,
} from "next/font/google";

import SiteHeader from "@/components/layout/site-header";

import SiteFooter from "@/components/layout/site-footer";

import PortfolioAssistant from "@/components/assistant/portfolio-assistant";

import { themeScript } from "@/components/theme/theme-script";

import {
  siteConfig,
  isIndexingEnabled,
  absoluteUrl,
} from "@/config/seo";

import "./globals.css";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Global Application Architecture
   Version: 2.0

   Features:
   - Global professional identity
   - Centralized SEO configuration
   - Canonical domain resolution
   - Production-aware search indexing
   - Open Graph social sharing
   - Twitter card metadata
   - Google Search Console verification
   - Bing Webmaster Tools verification
   - Responsive typography
   - Light and dark themes
   - Accessible navigation
   - Global portfolio assistant
   - Multi-page architecture

   Understand. Analyze. Activate.

   Intelligence without boundaries.
   ========================================================= */


/* =========================================================
   01 — PERSONALIZED TYPOGRAPHY

   Editorial: Newsreader
   Interface: Inter
   Technical: JetBrains Mono

   Preserve the existing design system font variables.
   ========================================================= */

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


/* =========================================================
   02 — GLOBAL SEARCH ENGINE METADATA

   Central configuration:
   src/config/seo.ts

   Individual page metadata:
   src/lib/seo/metadata.ts
   ========================================================= */

export const metadata: Metadata = {

  /* =======================================================
     CANONICAL DOMAIN FOUNDATION

     Resolves relative metadata URLs against the
     approved public portfolio domain.
     ======================================================= */

  metadataBase: new URL(siteConfig.url),


  /* =======================================================
     WEBSITE TITLE
     ======================================================= */

  title: {

    default: siteConfig.title,

    template: "%s | Drashti Mehta",

  },


  /* =======================================================
     PROFESSIONAL DESCRIPTION
     ======================================================= */

  description: siteConfig.description,


  /* =======================================================
     APPLICATION IDENTITY
     ======================================================= */

  applicationName: siteConfig.name,

  creator: siteConfig.author,

  publisher: siteConfig.author,


  /* =======================================================
     AUTHOR INFORMATION
     ======================================================= */

  authors: [

    {
      name: siteConfig.fullName,

      url: absoluteUrl("/about"),
    },

  ],


  /* =======================================================
     PROFESSIONAL KEYWORDS

     Keywords are centralized in seo.ts.
     ======================================================= */

  keywords: [

    ...siteConfig.keywords,

    "Decision Intelligence",

    "Deep Learning",

    "AI Engineering",

    "ML Engineering",

    "Trustworthy AI",

    "Data Architecture",

    "Data Pipelines",

    "Cloud Computing",

    "Big Data",

    "Statistical Analysis",

    "Experimental Design",

    "Computational Intelligence",

    "Software Engineering",

    "Data Structures and Algorithms",

    "Low-Level Design",

    "Object-Oriented Programming",

    "Design Patterns",

    "System Design",

    "Management Consulting",

    "Entrepreneurial Innovation",

    "Digital Transformation",

    "Global Data Science Portfolio",

  ],


  /* =======================================================
     SEARCH ENGINE INDEXING

     Disabled in development and unapproved deployments.

     Enabled through SITE_INDEXABLE=true in the
     approved production environment.
     ======================================================= */

  robots: {

    index: isIndexingEnabled,

    follow: isIndexingEnabled,

    googleBot: {

      index: isIndexingEnabled,

      follow: isIndexingEnabled,

      "max-image-preview": "large",

      "max-snippet": -1,

      "max-video-preview": -1,

    },

  },


  /* =======================================================
     OPEN GRAPH METADATA

     Supports professional link previews on platforms
     that consume Open Graph metadata.

     Generated artwork:
     src/app/opengraph-image.tsx
     ======================================================= */

  openGraph: {

    type: "website",

    locale: siteConfig.locale,

    siteName: siteConfig.name,

    title: siteConfig.title,

    description: siteConfig.description,

    images: [

      {
        url: absoluteUrl(siteConfig.socialImage),

        width: 1200,

        height: 630,

        alt:
          "Drashti Mehta — The Intelligence Universe",
      },

    ],

  },


  /* =======================================================
     TWITTER / X SOCIAL SHARING
     ======================================================= */

  twitter: {

    card: "summary_large_image",

    title: siteConfig.title,

    description: siteConfig.description,

    images: [

      {
        url: absoluteUrl(siteConfig.socialImage),

        alt:
          "Drashti Mehta — Data Scientist, AI and Research",
      },

    ],

  },


  /* =======================================================
     PROFESSIONAL CLASSIFICATION
     ======================================================= */

  category: "Data Science and Technology",

  classification:
    "Professional Portfolio, Scientific Research, and Applied Intelligence",


  /* =======================================================
     AUTOMATIC FORMAT DETECTION

     Prevent browsers from automatically converting
     displayed information into unintended links.
     ======================================================= */

  formatDetection: {

    email: false,

    address: false,

    telephone: false,

  },


  /* =======================================================
     SEARCH ENGINE VERIFICATION

     Optional environment variables:

     GOOGLE_SITE_VERIFICATION
     BING_SITE_VERIFICATION

     Values are configured after deployment.
     ======================================================= */

  verification: {

    google:
      process.env.GOOGLE_SITE_VERIFICATION ||
      undefined,

    other: process.env.BING_SITE_VERIFICATION

      ? {

          "msvalidate.01":
            process.env.BING_SITE_VERIFICATION,

        }

      : undefined,

  },

};


/* =========================================================
   03 — RESPONSIVE VIEWPORT CONFIGURATION

   Supports mobile, tablet, desktop and large displays.

   Browser zoom remains enabled for accessibility.
   ========================================================= */

export const viewport: Viewport = {

  width: "device-width",

  initialScale: 1,

};


/* =========================================================
   04 — ROOT LAYOUT TYPE DEFINITIONS
   ========================================================= */

type RootLayoutProps = Readonly<{

  children: ReactNode;

}>;


/* =========================================================
   05 — GLOBAL APPLICATION LAYOUT

   Shared by every professional page:

   - Homepage
   - Expertise
   - Work
   - Projects
   - Research
   - Industries
   - Laboratory
   - Perspectives
   - About
   - Connect
   - Individual detail pages
   ========================================================= */

export default function RootLayout({

  children,

}: RootLayoutProps) {

  return (

    <html

      lang={siteConfig.language}

      data-theme="light"

      data-scroll-behavior="smooth"

      suppressHydrationWarning

      className={[

        newsreader.variable,

        inter.variable,

        jetbrainsMono.variable,

      ].join(" ")}

    >


      {/* =================================================
          06 — GLOBAL APPEARANCE INITIALIZATION

          Initialize the saved theme before hydration.

          Preserves the existing light/dark appearance
          system and reduces theme flashing.
          ================================================= */}

      <head>

        <script

          dangerouslySetInnerHTML={{

            __html: themeScript,

          }}

        />

      </head>


      {/* =================================================
          07 — GLOBAL APPLICATION BODY
          ================================================= */}

      <body

        className="min-h-screen flex flex-col antialiased"

      >


        {/* ===============================================
            08 — KEYBOARD ACCESSIBILITY

            Allows keyboard and assistive technology
            users to bypass repetitive navigation.

            Every page should contain:
            id="main-content"
            =============================================== */}

        <a

          href="#main-content"

          className="dm-skip-link"

        >

          Skip to main content

        </a>


        {/* ===============================================
            09 — GLOBAL SITE NAVIGATION

            Shared across all professional routes.
            =============================================== */}

        <SiteHeader />


        {/* ===============================================
            10 — ROUTE-SPECIFIC APPLICATION CONTENT

            Next.js App Router renders the selected
            professional page here.

            Individual pages manage their own semantic
            main landmarks and content architecture.
            =============================================== */}

        {children}


        {/* ===============================================
            11 — GLOBAL PROFESSIONAL FOOTER
            =============================================== */}

        <SiteFooter />


        {/* ===============================================
            12 — GLOBAL PORTFOLIO ASSISTANT

            Available throughout the entire website.

            Supports:
            - Natural conversation
            - Portfolio knowledge retrieval
            - Semantic search
            - Optional free on-device AI
            - Professional source references
            - AI-to-human messaging
            - Cross-page inquiry forwarding

            No paid inference API is required when
            the optional paid provider remains disabled.
            =============================================== */}

        <PortfolioAssistant />


      </body>

    </html>

  );

}


/* =========================================================
   END — GLOBAL APPLICATION ARCHITECTURE V2.0

   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Understand. Analyze. Activate.

   Intelligence without boundaries.
   ========================================================= */