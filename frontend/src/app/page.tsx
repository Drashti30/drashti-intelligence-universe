import ThemeSwitcher from "@/components/theme/theme-switcher";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Design System Validation Page
   ========================================================= */

export default function Home() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="dm-container dm-section"
    >
      {/* Appearance controls */}

      <div className="flex justify-end">
        <ThemeSwitcher />
      </div>

      {/* Professional identity */}

      <section className="dm-genesis mt-24">
        <p className="dm-eyebrow mb-6">
          Drashti Mehta / Data Scientist
        </p>

        <h1>
          Intelligence
          <br />
          <span className="dm-accent">
            without boundaries.
          </span>
        </h1>

        <p className="dm-lead mt-8">
          Exploring the intersection of data science,
          artificial intelligence, scientific research,
          engineering, business analytics, and strategy.
        </p>

        <div className="dm-divider my-12" />

        {/* Signature philosophy */}

        <p className="dm-technical dm-accent">
          Understand. Analyze. Activate.
        </p>

        {/* Design system validation */}

        <div className="dm-panel mt-12">
          <p className="dm-eyebrow mb-4">
            Design System v1.1
          </p>

          <h3>The Intelligence Universe</h3>

          <p className="dm-lead mt-4">
            An interconnected ecosystem of knowledge,
            innovation, experimentation, and impact.
          </p>
        </div>
      </section>
    </main>
  );
}