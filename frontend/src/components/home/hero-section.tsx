import Image from "next/image";

import { identity } from "@/config/identity";

import IntelligenceConstellation
  from "@/components/visualizations/intelligence-constellation";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Professional Homepage Hero

   Version: 2.1

   Understand. Analyze. Activate.
   ========================================================= */

export default function HeroSection() {

  return (

    <section
      id="universe"
      className="dm-hero"
      aria-labelledby="hero-heading"
    >

      {/* ===================================================
          01. EDITORIAL INTRODUCTION
          =================================================== */}

      <div className="dm-hero-topline">

        <p className="dm-eyebrow">
          01 / The Intelligence Universe
        </p>

        <p className="dm-hero-perspective">
          {identity.perspective}
        </p>

      </div>


      {/* ===================================================
          02. PROFESSIONAL IDENTITY
          =================================================== */}

      <div className="dm-hero-grid">

        <div className="dm-hero-copy">

          {/* Professional designation */}

          <div
            className="
              dm-hero-reveal
              dm-hero-delay-1
            "
          >

            <p className="dm-eyebrow">
              {identity.professionalHeadline}
            </p>

          </div>


          {/* Professional name */}

          <h1
            id="hero-heading"
            className="
              dm-hero-heading
              dm-hero-name
              dm-hero-reveal
              dm-hero-delay-2
            "
          >

            <span>Drashti</span>

            <span className="dm-hero-heading-accent">
              Mehta.
            </span>

          </h1>


          {/* Signature headline */}

          <p
            className="
              dm-hero-signature
              dm-hero-reveal
              dm-hero-delay-3
            "
          >

            {identity.headline.primary}{" "}
            {identity.headline.secondary}

          </p>


          {/* Professional positioning */}

          <p
            className="
              dm-hero-description
              dm-hero-reveal
              dm-hero-delay-3
            "
          >

            {identity.positioning}

          </p>


          {/* Professional disciplines */}

          <div
            className="
              dm-hero-roles
              dm-hero-reveal
              dm-hero-delay-3
            "
            role="group"
            aria-label="Professional disciplines"
          >

            {identity.professionalRoles.map((role) => (

              <span
                key={role}
                className="dm-hero-role"
              >

                {role}

              </span>

            ))}

          </div>


          {/* ===============================================
              03. PRIMARY VISITOR ACTIONS
              =============================================== */}

          <div
            className="
              dm-hero-actions
              dm-hero-reveal
              dm-hero-delay-4
            "
          >

            {/* Explore expertise */}

            <a
              href="#expertise"
              className="dm-button dm-button-primary"
            >

              Explore my expertise

              <span aria-hidden="true">
                ↗
              </span>

            </a>


            {/* Explore selected work */}

            <a
              href="#work"
              className="dm-button dm-button-secondary"
            >

              Selected work

            </a>

          </div>


          {/* ===============================================
              04. ACADEMIC QUALIFICATIONS
              =============================================== */}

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

                  {identity.education.masters.university},
                  {" "}USA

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

                  {identity.education.bachelors.university},
                  {" "}India

                </span>

              </div>

            </div>

          </div>

        </div>


        {/* =================================================
            05. SIGNATURE PROFESSIONAL PORTRAIT
            ================================================= */}

        <div
          className="
            dm-hero-portrait-panel
            dm-hero-reveal
            dm-hero-delay-3
          "
        >

          <figure className="dm-hero-portrait">

            {/* Decorative orbital frame */}

            <div
              className="dm-hero-portrait-orbit"
              aria-hidden="true"
            />


            {/* Optimized professional image */}

            <div className="dm-hero-portrait-frame">

              <Image
                src={identity.portraits.professional.src}
                alt={identity.portraits.professional.alt}
                fill
                preload
                sizes="(max-width: 600px) 90vw, (max-width: 1000px) 60vw, 440px"
                className="dm-hero-portrait-image"
              />

            </div>


            {/* Professional portrait caption */}

            <figcaption className="dm-hero-portrait-caption">

              <span className="dm-eyebrow">

                The person behind the intelligence

              </span>

              <strong>

                {identity.name}

              </strong>

              <span>

                {identity.primaryRole}

              </span>

            </figcaption>

          </figure>

        </div>

      </div>


      {/* ===================================================
          06. INTERACTIVE INTELLIGENCE UNIVERSE
          =================================================== */}

      <div className="dm-hero-universe-panel">

        <div className="dm-hero-universe-introduction">

          <p className="dm-eyebrow">

            Interdisciplinary intelligence

          </p>

          <h2>

            Connected thinking.

            <br />

            Meaningful impact.

          </h2>

          <p>

            Exploring the connections between data,
            artificial intelligence, engineering,
            research and business strategy.

          </p>

        </div>


        {/* Intelligence Constellation visualization */}

        <div className="dm-hero-visual">

          <IntelligenceConstellation />

        </div>

      </div>


      {/* ===================================================
          07. SIGNATURE PROFESSIONAL PHILOSOPHY
          =================================================== */}

      <div className="dm-hero-bottomline">

        <div className="dm-hero-philosophy">

          {identity.philosophy.map((word, index) => (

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

          ))}

        </div>


        {/* Continue exploring */}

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
   END — PROFESSIONAL HOMEPAGE HERO V2.1
   ========================================================= */