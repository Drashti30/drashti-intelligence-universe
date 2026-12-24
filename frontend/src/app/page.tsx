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

import { navigationItems } from "@/config/navigation";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Homepage Architecture v2.5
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

      {/* 01 — Cinematic hero */}

      <HeroSection />

      {/* 02 — Interactive expertise universe */}

      <ExpertiseUniverse />

      {/* 03.1 — Professional experience archive */}

      <ExperienceArchive />

      {/* 03.2 — Selected projects and case studies */}

      <ProjectArchive />

      {/* 04 — Scientific research observatory */}

      <ResearchObservatory />

      {/* 05 — Industry intelligence explorer */}

      <IndustryExplorer />

      {/* 06–09 — Upcoming portfolio sections */}

      {navigationItems
        .filter(
          (item) =>
            !implementedSections.includes(item.id)
        )
        .map((item) => (
          <section
            key={item.id}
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
        ))}

    </main>
  );
}

/* =========================================================
   END — HOMEPAGE ARCHITECTURE v2.5
   ========================================================= */