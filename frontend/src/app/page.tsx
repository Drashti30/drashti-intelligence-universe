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

import AboutSection
  from "@/components/about/about-section";

import ResumeSection
  from "@/components/documents/resume-section";

import ConnectSection
  from "@/components/connect/connect-section";

import { navigationItems }
  from "@/config/navigation";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Homepage Architecture
   Version: 2.8
   ========================================================= */


/* =========================================================
   REMAINING DEVELOPMENT SECTIONS
   ========================================================= */

const pendingSections = navigationItems.filter(
  (item) =>
    item.id === "lab" ||
    item.id === "perspectives"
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


      {/* 06–07 — Lab and Perspectives */}

      {pendingSections.map((item) => (

        <section
          key={item.id}
          id={item.id}
          className="dm-section-preview"
          aria-labelledby={`${item.id}-heading`}
        >

          <p className="dm-eyebrow">

            {item.index} / The Intelligence Universe

          </p>

          <h2 id={`${item.id}-heading`}>

            {item.label}

          </h2>

          <p className="dm-lead">

            {item.description}

          </p>

          <div className="dm-panel mt-8">

            <p className="dm-eyebrow">

              Development in progress

            </p>

            <div className="mt-4">

              <p>

                This section is reserved for the
                upcoming portfolio experience.

              </p>

            </div>

          </div>

        </section>

      ))}


      {/* 08 — About & Academic Journey */}

      <AboutSection />


      {/* Professional Resume */}

      <ResumeSection />


      {/* 09 — Professional Connection Experience */}

      <ConnectSection />

    </main>

  );

}


/* =========================================================
   END — HOMEPAGE ARCHITECTURE V2.8
   ========================================================= */