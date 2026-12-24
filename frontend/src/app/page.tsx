import HeroSection
  from "@/components/home/hero-section";

import ExpertiseUniverse
  from "@/components/expertise/expertise-universe";

import ExperienceArchive
  from "@/components/work/experience-archive";

import ProjectArchive
  from "@/components/work/project-archive";

import ResearchObservatory
  from "@/components/research/research-observatory";

import IndustryExplorer
  from "@/components/industries/industry-explorer";

import IntelligenceLaboratory
  from "@/components/lab/intelligence-laboratory";

import AboutSection
  from "@/components/about/about-section";

import ResumeSection
  from "@/components/documents/resume-section";

import ConnectSection
  from "@/components/connect/connect-section";

import {
  navigationItems,
} from "@/config/navigation";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Homepage Architecture
   Version: 2.9
   ========================================================= */

const perspectives = navigationItems.find(
  (item) => item.id === "perspectives"
);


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

      {/* 01 — Professional Homepage */}

      <HeroSection />


      {/* 02 — Expertise Universe */}

      <ExpertiseUniverse />


      {/* 03.1 — Professional Experience */}

      <ExperienceArchive />


      {/* 03.2 — Selected Projects */}

      <ProjectArchive />


      {/* 04 — Scientific Research */}

      <ResearchObservatory />


      {/* 05 — Industry Intelligence */}

      <IndustryExplorer />


      {/* 06 — Interactive Intelligence Laboratory */}

      <IntelligenceLaboratory />


      {/* 07 — Perspectives & Insights */}

      {perspectives && (

        <section
          id="perspectives"
          className="dm-section-preview"
          aria-labelledby="perspectives-heading"
        >

          <p className="dm-eyebrow">

            {perspectives.index}
            {" / The Intelligence Universe"}

          </p>

          <h2 id="perspectives-heading">

            {perspectives.label}

          </h2>

          <p className="dm-lead">

            {perspectives.description}

          </p>

          <div className="dm-panel mt-8">

            <p className="dm-eyebrow">

              Development in progress

            </p>

            <div className="mt-4">

              <p>

                This section is reserved for
                the upcoming portfolio experience.

              </p>

            </div>

          </div>

        </section>

      )}


      {/* 08 — About & Academic Journey */}

      <AboutSection />


      {/* Professional Résumé */}

      <ResumeSection />


      {/* 09 — Professional Connection Experience */}

      <ConnectSection />

    </main>

  );

}


/* =========================================================
   END — HOMEPAGE ARCHITECTURE V2.9
   ========================================================= */