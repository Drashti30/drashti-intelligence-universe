import { identity } from "@/config/identity";

import IntelligenceConstellation
  from "@/components/visualizations/intelligence-constellation";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Cinematic Homepage Hero v1.1

   Understand. Analyze. Activate.
   ========================================================= */

export default function HeroSection() {
  return (
    <section
      id="universe"
      className="dm-hero"
      aria-labelledby="hero-heading"
    >

      {/* =================================================
          01 — EDITORIAL CHAPTER INTRODUCTION
          ================================================= */}

      <div className="dm-hero-topline">

        <p className="dm-eyebrow">
          01 / The Intelligence Universe
        </p>

        <p className="dm-hero-perspective">
          {identity.perspective}
        </p>

      </div>

      {/* =================================================
          02 — PRIMARY CINEMATIC COMPOSITION
          ================================================= */}

      <div className="dm-hero-grid">

        {/* Professional introduction */}

        <div className="dm-hero-copy">

          {/* Professional identity */}

          <div className="dm-hero-reveal dm-hero-delay-1">

            <p className="dm-eyebrow">
              {identity.name} / {identity.primaryRole}
            </p>

          </div>

          {/* Signature headline */}

          <h1
            id="hero-heading"
            className="dm-hero-heading dm-hero-reveal dm-hero-delay-2"
          >
            <span>
              {identity.headline.primary}
            </span>

            <span className="dm-hero-heading-accent">
              {identity.headline.secondary}
            </span>
          </h1>

          {/* Professional positioning */}

          <p className="dm-hero-description dm-hero-reveal dm-hero-delay-3">
            {identity.positioning}
          </p>

          {/* =================================================
              03 — PRIMARY VISITOR ACTIONS
              ================================================= */}

          <div className="dm-hero-actions dm-hero-reveal dm-hero-delay-4">

            <a
              href="#expertise"
              className="dm-button dm-button-primary"
            >
              Explore my expertise

              <span aria-hidden="true">
                ↗
              </span>
            </a>

            <a
              href="#work"
              className="dm-button dm-button-secondary"
            >
              Selected work
            </a>

          </div>

          {/* =================================================
              04 — ACADEMIC IDENTITY
              ================================================= */}

          <div
            className="
              dm-hero-education
              dm-hero-reveal
              dm-hero-delay-5
            "
            role="group"
            aria-label="Academic qualifications"
          >

            {/* Master's degree */}

            <div className="dm-hero-credential">

              <span
                className="dm-hero-credential-line"
                aria-hidden="true"
              />

              <div>

                <span className="dm-hero-credential-title">
                  M.S. {identity.education.masters.field}
                </span>

                <span className="dm-hero-credential-university">
                  {identity.education.masters.university}, USA
                </span>

              </div>

            </div>

            {/* Bachelor's degree */}

            <div className="dm-hero-credential">

              <span
                className="dm-hero-credential-line"
                aria-hidden="true"
              />

              <div>

                <span className="dm-hero-credential-title">
                  B.E. {identity.education.bachelors.field}
                </span>

                <span className="dm-hero-credential-university">
                  {identity.education.bachelors.university}, India
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* =================================================
            05 — SIGNATURE MATHEMATICAL VISUALIZATION
            ================================================= */}

        <div
          className="
            dm-hero-visual
            dm-hero-reveal
            dm-hero-delay-3
          "
        >

          <IntelligenceConstellation />

        </div>

      </div>

      {/* =================================================
          06 — SIGNATURE PROFESSIONAL PHILOSOPHY
          ================================================= */}

      <div className="dm-hero-bottomline">

        <div className="dm-hero-philosophy">

          {identity.philosophy.map(
            (word, index) => (
              <span
                key={word}
                className="dm-hero-philosophy-item"
              >

                <span
                  className="dm-hero-philosophy-index"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {word}

              </span>
            )
          )}

        </div>

        {/* Discover more navigation */}

        <a
          href="#expertise"
          className="dm-hero-scroll"
        >
          Discover more

          <span aria-hidden="true">
            ↓
          </span>
        </a>

      </div>

    </section>
  );
}

/* =========================================================
   END — CINEMATIC HOMEPAGE HERO v1.1
   ========================================================= */