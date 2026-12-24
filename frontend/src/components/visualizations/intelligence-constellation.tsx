import { identity } from "@/config/identity";

import {
  generateParticleField,
  radialPosition,
} from "@/lib/math/geometry";

/* =========================================================
   DM INTELLIGENCE UNIVERSE

   Intelligence Constellation v1.2
   Shared Mathematical Geometry Engine
   ========================================================= */

const CENTER = 300;

const particles = generateParticleField({
  count: 220,
  centerX: CENTER,
  centerY: CENTER,
  spacing: 17.2,
  highlightEvery: 11,
});

/* =========================================================
   DISCIPLINE GEOMETRY
   ========================================================= */

const nodes = identity.disciplines.map(
  (discipline, index) => {
    const position = radialPosition(
      index,
      identity.disciplines.length,
      175,
      CENTER,
      CENTER
    );

    const labelPosition = radialPosition(
      index,
      identity.disciplines.length,
      218,
      CENTER,
      CENTER
    );

    return {
      ...discipline,

      ...position,

      labelX: labelPosition.x,

      labelY: labelPosition.y,
    };
  }
);

/* =========================================================
   CONSTELLATION COMPONENT
   ========================================================= */

export default function IntelligenceConstellation() {
  return (
    <figure className="dm-constellation">

      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 600 600"
        className="dm-constellation-svg"
        role="img"
        aria-label="Eight interconnected professional disciplines surrounding a central data science identity"
        focusable="false"
      >

        {/* Mathematical particle field */}

        <g className="dm-constellation-particles">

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

        {/* Concentric boundaries */}

        <g
          fill="none"
          stroke="var(--accent-secondary)"
          opacity="0.3"
        >

          {[80, 130, 175, 220, 265].map(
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

        {/* Orbital paths */}

        <g
          className="dm-constellation-orbits"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="0.9"
          opacity="0.35"
        >

          {[-45, 0, 45, 90].map((angle) => (
            <ellipse
              key={angle}
              cx={CENTER}
              cy={CENTER}
              rx="250"
              ry="95"
              transform={
                `rotate(${angle} 300 300)`
              }
            />
          ))}

        </g>

        {/* Interdisciplinary connections */}

        {nodes.map((node) => (
          <line
            key={`connection-${node.id}`}
            x1={CENTER}
            y1={CENTER}
            x2={node.x}
            y2={node.y}
            stroke="var(--accent-secondary)"
            strokeWidth="0.8"
            opacity="0.45"
          />
        ))}

        {/* Intelligence nodes */}

        {nodes.map((node) => (
          <g key={node.id}>

            <circle
              cx={node.x}
              cy={node.y}
              r="11"
              fill="var(--background)"
              stroke={node.color}
              strokeWidth="0.8"
            />

            <circle
              cx={node.x}
              cy={node.y}
              r="5"
              fill={node.color}
            />

            <text
              x={node.labelX}
              y={node.labelY}
              textAnchor="middle"
              dominantBaseline="middle"
              fontFamily="var(--font-technical)"
              fontSize="13"
              fill="var(--foreground)"
            >
              {node.label}
            </text>

          </g>
        ))}

        {/* Central intelligence core */}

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
          strokeWidth="0.5"
          opacity="0.4"
        />

        <text
          x={CENTER}
          y="302"
          textAnchor="middle"
          fontFamily="var(--font-editorial)"
          fontSize="65"
          letterSpacing="-4"
          fill="var(--foreground)"
        >
          dm.
        </text>

        <text
          x={CENTER}
          y="327"
          textAnchor="middle"
          fontFamily="var(--font-technical)"
          fontSize="9"
          letterSpacing="1.2"
          fill="var(--accent)"
        >
          DATA SCIENTIST
        </text>

      </svg>

      <figcaption className="dm-constellation-caption">

        <span>
          FIG. 01 — INTELLIGENCE CONSTELLATION
        </span>

        <span>
          08 CONNECTED DISCIPLINES
        </span>

      </figcaption>

    </figure>
  );
}

/* =========================================================
   END — INTELLIGENCE CONSTELLATION
   ========================================================= */