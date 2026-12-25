import { createPageMetadata } from "@/lib/seo/metadata";
import type { Metadata } from "next";
import { ProfessionalStructuredData } from "@/components/pages/structured-data";

import PageGateway from "@/components/pages/page-gateway";
import ModelComparisonArena from "@/components/ai/model-comparison-arena";
import ProfessionalInquiry from "@/components/contact/professional-inquiry";
import LiveAILaboratory from "@/components/ai/live-ai-laboratory";
import HeroSection from "@/components/home/hero-section";
import ExplorationPaths from "@/components/home/exploration-paths";
import BackToTop from "@/components/home/back-to-top";
import ExpertiseUniverse from "@/components/expertise/expertise-universe";
import ExperienceArchive from "@/components/work/experience-archive";
import ProjectArchive from "@/components/work/project-archive";
import ResearchObservatory from "@/components/research/research-observatory";
import IndustryExplorer from "@/components/industries/industry-explorer";
import IntelligenceLaboratory from "@/components/lab/intelligence-laboratory";
import PerspectivesSection from "@/components/perspectives/perspectives-section";
import AboutSection from "@/components/about/about-section";
import ResumeSection from "@/components/documents/resume-section";
import ConnectSection from "@/components/connect/connect-section";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Complete Homepage Architecture
   Version: 3.1

   Professional Discovery & Navigation Refinement

   Architecture:

   01 — Universe
   02 — Expertise
   03 — Work
   04 — Research
   05 — Industries
   06 — Lab
   07 — Perspectives
   08 — About
   09 — Connect

   Supporting components:
   - Professional Exploration Paths
   - Professional Resume
   - Back-to-Top Navigation

   Understand. Analyze. Activate.
   ========================================================= */


/* =========================================================
   MAIN HOMEPAGE
   ========================================================= */

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Intelligence without boundaries",

    description:
      "Explore Drashti Mehta's professional Intelligence Universe across data science, artificial intelligence, machine learning, engineering, analytics, scientific research, business strategy and interactive computational laboratories.",

    path: "/",

    keywords: [
      "Drashti Mehta",
      "Data Scientist Portfolio",
      "Artificial Intelligence Portfolio",
      "Data Science Projects",
      "Scientific Research Portfolio",
      "Interactive Machine Learning",
      "Clinical AI Research",
      "Decision Intelligence",
      "The Intelligence Universe",
    ],
  }),

  title: {
    absolute:
      "Drashti Mehta | Data Scientist, AI & Research",
  },

  openGraph: {
    title:
      "Drashti Mehta | Data Scientist, AI & Research",

    description:
      "Intelligence without boundaries. Explore the intersection of data science, artificial intelligence, scientific research, engineering and business strategy.",

    url:
      "https://drashti-mehta-portfolio.netlify.app/",

    siteName: "The Intelligence Universe",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/opengraph-image",

        width: 1200,

        height: 630,

        alt: "Drashti Mehta - The Intelligence Universe",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Drashti Mehta | Data Scientist, AI & Research",

    description:
      "Intelligence without boundaries. Explore data science, AI, engineering and scientific research.",

    images: ["/opengraph-image"],
  },
};

export default function Home() {

  return (

    <main
      id="main-content"
      tabIndex={-1}
      className="dm-container"
    >

      {/* =================================================
          01 — PROFESSIONAL UNIVERSE

          Cinematic professional introduction.
          Personal identity and intellectual positioning.
          ================================================= */}

      <ProfessionalStructuredData />

      <HeroSection />


      {/* =================================================
          PROFESSIONAL DISCOVERY

          Audience-focused exploration paths:

          - Career & Experience
          - Technical Portfolio
          - Scientific Research
          - Interactive Intelligence

          Includes direct resume access and
          professional contact navigation.
          ================================================= */}

      <ExplorationPaths />

      <PageGateway />


      {/* =================================================
          02 — EXPERTISE UNIVERSE

          Eight interconnected professional disciplines.
          Interactive expertise exploration.
          ================================================= */}

      <ExpertiseUniverse />


      {/* =================================================
          03.1 — PROFESSIONAL EXPERIENCE

          Career journey.
          Professional responsibilities.
          Technical contributions.
          Measurable achievements.
          ================================================= */}

      <ExperienceArchive />


      {/* =================================================
          03.2 — PROJECT ARCHIVE

          Eight interdisciplinary projects:

          01 — MedEval
          02 — Retrieval-Augmented Intelligence
          03 — Sentiment Intelligence
          04 — Financial Market Intelligence
          05 — Enterprise Data Architecture
          06 — Obesity & Health Analytics
          07 — Manufacturing Intelligence
          08 — Dynamic Pricing Framework

          Animated project illustrations.
          Detailed case studies.
          Source-grounded scientific evidence.
          ================================================= */}

      <ProjectArchive />


      {/* =================================================
          04 — SCIENTIFIC RESEARCH OBSERVATORY

          Clinical AI.
          Knowledge-grounded language models.
          Computational medical imaging.
          Future research directions.
          ================================================= */}

      <ResearchObservatory />


      {/* =================================================
          05 — INDUSTRY INTELLIGENCE

          Ten industry domains.
          Interdisciplinary applications.
          Professional and research experience.
          ================================================= */}

      <IndustryExplorer />


      {/* =================================================
          06 — COMPUTATIONAL INTELLIGENCE LABORATORY

          Eight interactive computational experiments:

          01 — Statistical Intelligence
          02 — Machine Learning
          03 — Natural Language Processing
          04 — Neural Intelligence
          05 — Forecasting & Time Series
          06 — Experimentation
          07 — Data Engineering & Quality
          08 — LLM Evaluation
          ================================================= */}

      <IntelligenceLaboratory />

      <LiveAILaboratory />

      <ModelComparisonArena />


      {/* =================================================
          07 — PERSPECTIVES & INSIGHTS

          Editorial publication experience:

          - Featured essays
          - Mathematical editorial artwork
          - Category filtering
          - Article search
          - Interactive article reader
          - Reading position indicator
          - Shareable article URLs
          ================================================= */}

      <PerspectivesSection />


      {/* =================================================
          08 — ABOUT & PROFESSIONAL IDENTITY

          Academic journey.
          Personal philosophy.
          Education.
          Certifications and credentials.
          ================================================= */}

      <AboutSection />


      {/* =================================================
          PROFESSIONAL RESUME

          Standalone resume download section.
          Positioned immediately before Connect.
          ================================================= */}

      <ResumeSection />


      {/* =================================================
          09 — PROFESSIONAL COLLABORATION & CONNECT

          Professional opportunities.
          Strategic and analytical consulting.
          Scientific collaboration.
          Innovation and entrepreneurship.
          Meeting scheduling.
          Communication channels.
          ================================================= */}

      <ConnectSection />

      <ProfessionalInquiry />


      {/* =================================================
          GLOBAL HOMEPAGE NAVIGATION

          Scroll-aware return-to-top control.
          Keyboard and reduced-motion support.
          ================================================= */}

      <BackToTop />

    </main>

  );

}


/* =========================================================
   END — COMPLETE HOMEPAGE ARCHITECTURE V3.1

   All nine core portfolio sections preserved.
   Professional discovery navigation integrated.

   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Understand. Analyze. Activate.

   Intelligence without boundaries.
   ========================================================= */