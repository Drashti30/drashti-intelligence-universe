import { industries } from "@/config/industries";

import {
  generateParticleField,
  radialPosition,
} from "@/lib/math/geometry";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Industry Network Visualization v1.2

   Shared Mathematical Geometry Engine
   Normalized SVG Coordinates
   Responsive Visualization Architecture

   Understand. Analyze. Activate.
   ========================================================= */

/* =========================================================
   01 — COMPONENT PROPERTIES
   ========================================================= */

type IndustryNetworkProps = {
  activeId: string;
};

/* =========================================================
   02 — GEOMETRIC CONFIGURATION
   ========================================================= */

const CENTER = 300;

const NODE_RADIUS = 185;

const LABEL_RADIUS = 225;

const PARTICLE_COUNT = 160;

/* =========================================================
   03 — SHARED MATHEMATICAL PARTICLE FIELD

   Generate normalized particle coordinates through
   the centralized mathematical geometry engine.
   ========================================================= */

const particles = generateParticleField({
  count: PARTICLE_COUNT,

  centerX: CENTER,

  centerY: CENTER,

  spacing: 19,

  highlightEvery: 13,
});

/* =========================================================
   04 — INDUSTRY NODE GEOMETRY

   Generate normalized radial positions for
   industry nodes and their reference labels.
   ========================================================= */

const industryNodes = industries.map(
  (industry, index) => {
    const position = radialPosition(
      index,
      industries.length,
      NODE_RADIUS,
      CENTER,
      CENTER
    );

    const labelPosition = radialPosition(
      index,
      industries.length,
      LABEL_RADIUS,
      CENTER,
      CENTER
    );

    return {
      ...industry,

      ...position,

      labelX: labelPosition.x,

      labelY: labelPosition.y,
    };
  }
);

/* =========================================================
   05 — INDUSTRY NETWORK COMPONENT
   ========================================================= */

export default function IndustryNetwork({
  activeId,
}: IndustryNetworkProps) {
  return (
    <figure className="dm-industry-network">

      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 600 600"
        className="dm-industry-network-svg"
        aria-hidden="true"
        focusable="false"
      >

        {/* ===============================================
            06 — MATHEMATICAL PARTICLE FIELD
            =============================================== */}

        <g className="dm-industry-particles">

          {particles.map((particle) => (
            <circle
              key={particle.id}
              cx={particle.x}
              cy={particle.y}
              r={particle.size}
              fill="var(--accent)"
              opacity={particle.opacity}
            />
          ))}

        </g>

        {/* ===============================================
            07 — CONCENTRIC INTELLIGENCE BOUNDARIES
            =============================================== */}

        <g
          fill="none"
          stroke="var(--accent-secondary)"
          opacity="0.25"
        >

          {[85, 130, 185, 230, 270].map(
            (radius) => (
              <circle
                key={radius}
                cx={CENTER}
                cy={CENTER}
                r={radius}
                strokeWidth="0.8"
                strokeDasharray="2 6"
              />
            )
          )}

        </g>

        {/* ===============================================
            08 — INDUSTRY ORBITAL PATHWAYS
            =============================================== */}

        <g
          fill="none"
          stroke="var(--accent)"
          strokeWidth="0.7"
          opacity="0.15"
        >

          {[-45, 0, 45, 90].map(
            (angle) => (
              <ellipse
                key={angle}
                cx={CENTER}
                cy={CENTER}
                rx="245"
                ry="110"
                transform={
                  `rotate(${angle} ${CENTER} ${CENTER})`
                }
              />
            )
          )}

        </g>

        {/* ===============================================
            09 — INDUSTRY CONNECTION PATHWAYS
            =============================================== */}

        {industryNodes.map((node) => {
          const isActive =
            activeId === node.id;

          return (
            <line
              key={`connection-${node.id}`}
              x1={CENTER}
              y1={CENTER}
              x2={node.x}
              y2={node.y}
              stroke={node.color}
              strokeWidth={
                isActive ? 2.5 : 0.8
              }
              opacity={
                isActive ? 1 : 0.3
              }
              className="dm-industry-connection"
            />
          );
        })}

        {/* ===============================================
            10 — INTERCONNECTED INDUSTRY NODES
            =============================================== */}

        {industryNodes.map((node) => {
          const isActive =
            activeId === node.id;

          return (
            <g key={node.id}>

              {/* Active industry outer boundary */}

              {isActive && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="29"
                  fill="none"
                  stroke={node.color}
                  strokeWidth="0.9"
                  strokeDasharray="3 5"
                  opacity="0.65"
                />
              )}

              {/* Primary industry node boundary */}

              <circle
                cx={node.x}
                cy={node.y}
                r={
                  isActive ? 19 : 13
                }
                fill="var(--background)"
                stroke={node.color}
                strokeWidth="1.5"
                className="dm-industry-node"
              />

              {/* Central industry node indicator */}

              <circle
                cx={node.x}
                cy={node.y}
                r={
                  isActive ? 8 : 4
                }
                fill={node.color}
                className="dm-industry-node"
              />

              {/* Industry reference number */}

              <text
                x={node.labelX}
                y={node.labelY}
                textAnchor="middle"
                dominantBaseline="middle"
                fontFamily="var(--font-technical)"
                fontSize="13"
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

        {/* ===============================================
            11 — CENTRAL INTELLIGENCE CORE
            =============================================== */}

        {/* Primary intelligence boundary */}

        <circle
          cx={CENTER}
          cy={CENTER}
          r="79"
          fill="var(--background)"
          stroke="var(--accent)"
          strokeWidth="1.2"
        />

        {/* Secondary intelligence boundary */}

        <circle
          cx={CENTER}
          cy={CENTER}
          r="70"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="0.7"
          opacity="0.4"
        />

        {/* Inner intelligence boundary */}

        <circle
          cx={CENTER}
          cy={CENTER}
          r="61"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="0.5"
          strokeDasharray="2 5"
          opacity="0.2"
        />

        {/* ===============================================
            12 — SIGNATURE DM BRAND IDENTITY
            =============================================== */}

        <text
          x={CENTER}
          y={CENTER - 3}
          textAnchor="middle"
          fontFamily="var(--font-editorial)"
          fontSize="68"
          letterSpacing="-4"
          fill="var(--foreground)"
        >
          dm.
        </text>

        <text
          x={CENTER}
          y={CENTER + 25}
          textAnchor="middle"
          fontFamily="var(--font-technical)"
          fontSize="10"
          letterSpacing="1"
          fill="var(--accent)"
        >
          DATA SCIENTIST
        </text>

      </svg>

      {/* ===============================================
          13 — VISUALIZATION METADATA
          =============================================== */}

      <figcaption className="dm-industry-network-caption">

        <span>
          FIG. 02 — INDUSTRY INTELLIGENCE NETWORK
        </span>

        <span>
          {String(industries.length).padStart(2, "0")}
          {" "}INDUSTRY DOMAINS
        </span>

      </figcaption>

    </figure>
  );
}

/* =========================================================
   END — INDUSTRY NETWORK VISUALIZATION v1.2
   ========================================================= */