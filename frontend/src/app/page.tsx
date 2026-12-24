import { navigationItems } from "@/config/navigation";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Navigation Architecture Validation
   ========================================================= */

export default function Home() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="dm-container"
    >
      {/* 01 — Intelligence Universe */}

      <section
        id="universe"
        className="dm-section dm-genesis"
      >
        <p className="dm-eyebrow">
          Drashti Mehta / Data Scientist
        </p>

        <h1 className="mt-6">
          Intelligence
          <br />
          <span className="dm-accent">
            without boundaries.
          </span>
        </h1>

        <div className="mt-8">
          <p className="dm-lead">
            Exploring the intersection of data science,
            artificial intelligence, scientific research,
            engineering, business analytics, and strategy.
          </p>
        </div>

        <div className="dm-divider my-12" />

        <p className="dm-technical dm-accent">
          Understand. Analyze. Activate.
        </p>

        <div className="flex flex-wrap gap-4 mt-10">
          <a
            href="#expertise"
            className="dm-button dm-button-primary"
          >
            Explore my expertise
            <span aria-hidden="true">↗</span>
          </a>

          <a
            href="#work"
            className="dm-button dm-button-secondary"
          >
            Selected work
          </a>
        </div>
      </section>

      {/* 02 — Section navigation validation */}

      {navigationItems
        .filter((item) => item.id !== "universe")
        .map((item) => (
          <section
            key={item.id}
            id={item.id}
            className="dm-section-preview"
          >
            <p className="dm-eyebrow">
              {item.index} / The Intelligence Universe
            </p>

            <h2>{item.label}</h2>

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
   END — NAVIGATION ARCHITECTURE VALIDATION
   ========================================================= */