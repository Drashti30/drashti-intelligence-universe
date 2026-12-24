import HeroSection from "@/components/home/hero-section";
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
   Version: 3.0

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

   Understand. Analyze. Activate.
   ========================================================= */


/* =========================================================
   MAIN HOMEPAGE
   ========================================================= */

export default function Home() {

  return (

    <main
      id="main-content"
      tabIndex={-1}
      className="dm-container"
    >

      {/* =================================================
          01 — PROFESSIONAL UNIVERSE
          Cinematic homepage and professional introduction
          ================================================= */}

      <HeroSection />


      {/* =================================================
          02 — EXPERTISE UNIVERSE
          Interactive multidisciplinary intelligence
          ================================================= */}

      <ExpertiseUniverse />


      {/* =================================================
          03.1 — PROFESSIONAL EXPERIENCE
          Career journey and measurable achievements
          ================================================= */}

      <ExperienceArchive />


      {/* =================================================
          03.2 — SELECTED PROJECTS
          Animated project artwork and detailed case studies
          ================================================= */}

      <ProjectArchive />


      {/* =================================================
          04 — RESEARCH OBSERVATORY
          Scientific investigations and research evidence
          ================================================= */}

      <ResearchObservatory />


      {/* =================================================
          05 — INDUSTRY INTELLIGENCE
          Cross-industry expertise and applications
          ================================================= */}

      <IndustryExplorer />


      {/* =================================================
          06 — INTELLIGENCE LABORATORY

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


      {/* =================================================
          07 — PERSPECTIVES & INSIGHTS

          Editorial publication experience:
          - Featured essays
          - Generative editorial artwork
          - Category filtering
          - Article search
          - Interactive article reader
          - Reading progress
          - Shareable article URLs
          ================================================= */}

      <PerspectivesSection />


      {/* =================================================
          08 — ABOUT & PROFESSIONAL IDENTITY

          Academic journey
          Professional philosophy
          Certifications and credentials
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

          Professional opportunities
          Strategic and analytical consulting
          Scientific collaboration
          Innovation and entrepreneurship
          Meeting scheduling
          Communication channels
          ================================================= */}

      <ConnectSection />

    </main>

  );

}


/* =========================================================
   END — COMPLETE HOMEPAGE ARCHITECTURE V3.0

   All nine core portfolio sections integrated.

   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Understand. Analyze. Activate.

   Intelligence without boundaries.
   ========================================================= */