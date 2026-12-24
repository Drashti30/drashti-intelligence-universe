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

import { navigationItems }
  from "@/config/navigation";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Homepage Architecture
   Version: 2.7
   ========================================================= */

const implementedSections = [
  "universe",
  "expertise",
  "work",
  "research",
  "industries",
];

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


      {/* 06–09 — Remaining Portfolio Sections */}

      {navigationItems

        .filter(
          (item) =>
            !implementedSections.includes(item.id)
        )

        .map((item) => {

          /* 08 — About & Academic Journey */

          if (item.id === "about") {

            return (
              <AboutSection key={item.id} />
            );

          }


          /* Remaining section placeholder */

          const section = (

            <section
              id={item.id}
              className="dm-section-preview"
            >

              <p className="dm-eyebrow">

                {item.index} / The Intelligence Universe

              </p>

              <h2>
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

          );


          /* Resume immediately before Connect */

          if (item.id === "connect") {

            return (

              <div key={item.id}>

                <ResumeSection />

                {section}

              </div>

            );

          }


          /* Lab and Perspectives placeholders */

          return (

            <div key={item.id}>
              {section}
            </div>

          );

        })}

    </main>

  );

}

/* =========================================================
   END — HOMEPAGE ARCHITECTURE V2.7
   ========================================================= */