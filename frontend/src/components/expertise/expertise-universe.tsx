"use client";

import {
  useId,
  useState,
  type CSSProperties,
} from "react";

import {
  expertiseDisciplines,
} from "@/config/expertise";

import {
  radialPosition,
} from "@/lib/math/geometry";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Interactive Expertise Universe v1.1

   Shared Mathematical Geometry Engine
   Normalized SVG Coordinates
   Responsive Interactive Architecture

   Understand. Analyze. Activate.
   ========================================================= */

/* =========================================================
   01 — GEOMETRIC CONFIGURATION
   ========================================================= */

const CENTER = 250;
const NODE_RADIUS = 165;

/* =========================================================
   02 — SHARED MATHEMATICAL GEOMETRY

   Generate normalized orbital coordinates using
   the centralized mathematical geometry engine.
   ========================================================= */

const nodes = expertiseDisciplines.map(
  (discipline, index) => ({
    ...discipline,

    ...radialPosition(
      index,
      expertiseDisciplines.length,
      NODE_RADIUS,
      CENTER,
      CENTER
    ),
  })
);

/* =========================================================
   03 — INTERACTIVE EXPERTISE UNIVERSE
   ========================================================= */

export default function ExpertiseUniverse() {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const panelId = useId();
  const panelHeadingId = useId();

  const active =
    expertiseDisciplines[activeIndex];

  return (
    <section
      id="expertise"
      className="dm-expertise-section"
      aria-labelledby="expertise-heading"
    >

      {/* ===============================================
          04 — EDITORIAL INTRODUCTION
          =============================================== */}

      <div className="dm-expertise-introduction">

        <p className="dm-eyebrow">
          02 / The Expertise Universe
        </p>

        <h2 id="expertise-heading">
          One identity.

          <span className="dm-expertise-heading-accent">
            Multiple dimensions.
          </span>
        </h2>

        <p className="dm-lead">
          Eight interconnected disciplines, united by
          a data scientist&apos;s approach to
          understanding complexity and creating
          meaningful impact.
        </p>

      </div>

      {/* ===============================================
          05 — MAIN INTERACTIVE ARCHITECTURE
          =============================================== */}

      <div className="dm-expertise-grid">

        {/* =============================================
            06 — ORBITAL VISUALIZATION
            ============================================= */}

        <div className="dm-expertise-visual">

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 500 500"
            className="dm-expertise-orbit"
            aria-hidden="true"
            focusable="false"
          >

            {/* Concentric intelligence boundaries */}

            {[85, 120, 165, 210].map((radius) => (
              <circle
                key={radius}
                cx={CENTER}
                cy={CENTER}
                r={radius}
                fill="none"
                stroke="var(--accent-secondary)"
                strokeWidth="0.8"
                strokeDasharray="2 6"
                opacity="0.25"
              />
            ))}

            {/* =========================================
                07 — DISCIPLINE CONNECTIONS
                ========================================= */}

            {nodes.map((node, index) => (
              <line
                key={`connection-${node.id}`}
                x1={CENTER}
                y1={CENTER}
                x2={node.x}
                y2={node.y}
                stroke={node.color}
                strokeWidth={
                  activeIndex === index ? 2.5 : 0.8
                }
                opacity={
                  activeIndex === index ? 1 : 0.3
                }
                className="dm-expertise-connection"
              />
            ))}

            {/* =========================================
                08 — INTERCONNECTED DISCIPLINE NODES
                ========================================= */}

            {nodes.map((node, index) => {
              const isActive =
                activeIndex === index;

              return (
                <g key={node.id}>

                  {/* Active node boundary */}

                  {isActive && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="30"
                      fill="none"
                      stroke={node.color}
                      strokeWidth="0.8"
                      strokeDasharray="3 5"
                      opacity="0.6"
                    />
                  )}

                  {/* Primary node boundary */}

                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isActive ? 22 : 15}
                    stroke={node.color}
                    strokeWidth="1.5"
                    fill="var(--background)"
                    className="dm-expertise-node"
                  />

                  {/* Central node indicator */}

                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isActive ? 9 : 4}
                    fill={node.color}
                    className="dm-expertise-node"
                  />

                  {/* Discipline reference number */}

                  <text
                    x={node.x}
                    y={Number(
                      (node.y + 37).toFixed(4)
                    )}
                    textAnchor="middle"
                    fontFamily="var(--font-technical)"
                    fontSize="12"
                    fontWeight={
                      isActive ? "600" : "400"
                    }
                    fill="var(--foreground)"
                  >
                    {node.index}
                  </text>

                </g>
              );
            })}

            {/* =========================================
                09 — CENTRAL DATA SCIENTIST IDENTITY
                ========================================= */}

            <circle
              cx={CENTER}
              cy={CENTER}
              r="72"
              fill="var(--background)"
              stroke="var(--accent)"
              strokeWidth="1.2"
            />

            <circle
              cx={CENTER}
              cy={CENTER}
              r="64"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="0.6"
              opacity="0.4"
            />

            {/* Signature DM identity */}

            <text
              x={CENTER}
              y={CENTER - 2}
              textAnchor="middle"
              fontFamily="var(--font-editorial)"
              fontSize="60"
              letterSpacing="-4"
              fill="var(--foreground)"
            >
              dm.
            </text>

            <text
              x={CENTER}
              y={CENTER + 23}
              textAnchor="middle"
              fontFamily="var(--font-technical)"
              fontSize="10"
              letterSpacing="1"
              fill="var(--accent)"
            >
              DATA SCIENTIST
            </text>

          </svg>

          {/* =============================================
              10 — ACCESSIBLE DISCIPLINE SELECTORS
              ============================================= */}

          <div
            className="dm-expertise-selectors"
            role="group"
            aria-label="Choose a professional discipline"
          >

            {expertiseDisciplines.map(
              (discipline, index) => {
                const isActive =
                  activeIndex === index;

                return (
                  <button
                    key={discipline.id}
                    type="button"
                    className="dm-expertise-selector"
                    aria-pressed={isActive}
                    aria-controls={panelId}
                    onClick={() =>
                      setActiveIndex(index)
                    }
                    style={
                      {
                        "--discipline-color":
                          discipline.color,
                      } as CSSProperties
                    }
                  >

                    <span
                      className="dm-expertise-selector-dot"
                      aria-hidden="true"
                    />

                    <span className="dm-expertise-selector-index">
                      {discipline.index}
                    </span>

                    <span className="dm-expertise-selector-label">
                      {discipline.title}
                    </span>

                  </button>
                );
              }
            )}

          </div>

        </div>

        {/* =============================================
            11 — DYNAMIC PROFESSIONAL KNOWLEDGE PANEL
            ============================================= */}

        <article
          id={panelId}
          className="dm-expertise-panel"
          aria-labelledby={panelHeadingId}
          style={
            {
              "--discipline-color": active.color,
            } as CSSProperties
          }
        >

          {/* Professional discipline identity */}

          <div
            aria-live="polite"
            aria-atomic="true"
          >

            <p className="dm-eyebrow">
              Discipline / {active.index}
            </p>

            <h3
              id={panelHeadingId}
              className="dm-expertise-panel-title"
            >
              {active.title}
            </h3>

            <p className="dm-expertise-subtitle">
              {active.subtitle}
            </p>

            <p className="dm-expertise-description">
              {active.description}
            </p>

          </div>

          {/* ===========================================
              12 — TECHNOLOGIES & TOOLS
              =========================================== */}

          <div className="dm-expertise-content-block">

            <h4>
              Technologies & Tools
            </h4>

            <ul
              className="dm-expertise-tags"
              aria-label="Technologies and tools"
            >

              {active.technologies.map(
                (technology) => (
                  <li key={technology}>
                    {technology}
                  </li>
                )
              )}

            </ul>

          </div>

          {/* ===========================================
              13 — SCIENTIFIC & TECHNICAL METHODOLOGIES
              =========================================== */}

          <div className="dm-expertise-content-block">

            <h4>
              Methodologies
            </h4>

            <ul
              className="dm-expertise-tags"
              aria-label="Scientific and technical methodologies"
            >

              {active.methodologies.map(
                (method) => (
                  <li key={method}>
                    {method}
                  </li>
                )
              )}

            </ul>

          </div>

          {/* ===========================================
              14 — PRACTICAL APPLICATIONS
              =========================================== */}

          <div className="dm-expertise-content-block">

            <h4>
              Practical Applications
            </h4>

            <ul className="dm-expertise-applications">

              {active.applications.map(
                (application) => (
                  <li key={application}>

                    <span aria-hidden="true">
                      ↗
                    </span>

                    <span>
                      {application}
                    </span>

                  </li>
                )
              )}

            </ul>

          </div>

          {/* ===========================================
              15 — RELATED PROFESSIONAL EXPERIENCE
              =========================================== */}

          <a
            href="#work"
            className="dm-button dm-button-secondary"
          >
            Explore related work

            <span aria-hidden="true">
              ↗
            </span>
          </a>

        </article>

      </div>

    </section>
  );
}

/* =========================================================
   END — INTERACTIVE EXPERTISE UNIVERSE v1.1
   ========================================================= */