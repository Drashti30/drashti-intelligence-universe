"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
  type PointerEvent,
} from "react";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Creative Project Visualization Engine
   Version: 3.2

   Features:
   - Seven original animated project covers
   - Procedural SVG artwork
   - Mathematical geometry
   - Theme-aware rendering
   - Viewport-controlled animation
   - Reduced-motion accessibility
   - Browser visibility management
   - Pointer-responsive depth
   - Manual animation controls
   ========================================================= */


/* =========================================================
   01 — TYPES & CONFIGURATION
   ========================================================= */

type ProjectIntelligenceVisualProps = {
  projectId: string;
  projectTitle: string;
  color: string;
};

type ArtworkProps = {
  id: string;
};

type Point = {
  x: number;
  y: number;
};

const WIDTH = 640;
const HEIGHT = 360;

const palette = {
  background: "var(--dm-art-background)",
  surface: "var(--dm-art-surface)",
  foreground: "var(--foreground)",
  muted: "var(--muted)",
  border: "var(--border)",
  accent: "var(--accent)",
  blue: "var(--dm-data-blue)",
  green: "var(--dm-data-green)",
  jade: "var(--dm-jade)",
  purple: "var(--dm-data-purple)",
  coral: "var(--dm-data-coral)",
  champagne: "var(--dm-champagne)",
};


/* =========================================================
   02 — DETERMINISTIC MATHEMATICAL GEOMETRY
   ========================================================= */

function round(value: number): number {
  return Number(value.toFixed(4));
}

function polar(
  centerX: number,
  centerY: number,
  radius: number,
  angle: number
): Point {
  return {
    x: round(centerX + Math.cos(angle) * radius),
    y: round(centerY + Math.sin(angle) * radius),
  };
}

function ellipticalPoint(
  centerX: number,
  centerY: number,
  radiusX: number,
  radiusY: number,
  angle: number
): Point {
  return {
    x: round(centerX + Math.cos(angle) * radiusX),
    y: round(centerY + Math.sin(angle) * radiusY),
  };
}

function createWave(index: number): string {

  const points: string[] = [];

  for (let x = -40; x <= WIDTH + 40; x += 5) {

    const y =
      HEIGHT / 2 +
      Math.sin(x * 0.012 + index * 0.13) * 52 +
      Math.cos(x * 0.025 - index * 0.16) * 24 +
      (index - 14) * 5;

    points.push(`${x} ${round(y)}`);

  }

  return `M${points.join(" L")}`;
}


/* =========================================================
   03 — ANIMATION STYLE HELPERS
   ========================================================= */

function animationStyle(
  delay: number,
  duration?: number
): CSSProperties {

  return {
    animationDelay: `${delay}s`,

    ...(duration
      ? {
          animationDuration: `${duration}s`,
        }
      : {}),
  };

}


/* =========================================================
   04 — BROWSER MOTION PREFERENCE STORE
   ========================================================= */

const REDUCED_MOTION_QUERY =
  "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(
  callback: () => void
): () => void {

  const media = window.matchMedia(
    REDUCED_MOTION_QUERY
  );

  media.addEventListener("change", callback);

  return () => {
    media.removeEventListener("change", callback);
  };

}

function getMotionPreference(): boolean {

  return !window.matchMedia(
    REDUCED_MOTION_QUERY
  ).matches;

}

function getServerMotionPreference(): boolean {
  return false;
}


/* =========================================================
   05 — BROWSER VISIBILITY STORE
   ========================================================= */

function subscribeToPageVisibility(
  callback: () => void
): () => void {

  document.addEventListener(
    "visibilitychange",
    callback
  );

  return () => {

    document.removeEventListener(
      "visibilitychange",
      callback
    );

  };

}

function getPageVisibility(): boolean {

  return document.visibilityState === "visible";

}

function getServerPageVisibility(): boolean {
  return true;
}


/* =========================================================
   06 — SHARED ARTWORK FRAME
   ========================================================= */

function ArtworkFrame({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {

  return (

    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className="dm-project-artwork-svg"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >

      <defs>

        {/* Atmospheric illumination */}

        <radialGradient
          id={`${id}-ambient`}
          cx="55%"
          cy="45%"
          r="65%"
        >

          <stop
            offset="0%"
            stopColor="var(--project-color)"
            stopOpacity="0.14"
          />

          <stop
            offset="65%"
            stopColor="var(--project-color)"
            stopOpacity="0.035"
          />

          <stop
            offset="100%"
            stopColor={palette.background}
            stopOpacity="0"
          />

        </radialGradient>


        {/* Subtle paper-like texture */}

        <pattern
          id={`${id}-dots`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >

          <circle
            cx="12"
            cy="12"
            r="0.75"
            fill={palette.muted}
            opacity="0.18"
          />

        </pattern>


        {/* Artwork boundaries */}

        <clipPath id={`${id}-clip`}>

          <rect
            width={WIDTH}
            height={HEIGHT}
          />

        </clipPath>


        {/* Fine diagonal texture */}

        <pattern
          id={`${id}-texture`}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >

          <path
            d="M0 8 8 0"
            stroke={palette.muted}
            strokeWidth="0.35"
            opacity="0.12"
          />

        </pattern>

      </defs>


      {/* Artwork background */}

      <rect
        width={WIDTH}
        height={HEIGHT}
        fill={palette.background}
      />

      <rect
        width={WIDTH}
        height={HEIGHT}
        fill={`url(#${id}-dots)`}
      />

      <rect
        width={WIDTH}
        height={HEIGHT}
        fill={`url(#${id}-ambient)`}
      />


      {/* Project-specific artwork */}

      <g clipPath={`url(#${id}-clip)`}>

        <g className="dm-art-depth">

          {children}

        </g>

      </g>


      {/* Editorial framing */}

      <g
        stroke={palette.accent}
        strokeWidth="1"
        opacity="0.45"
        fill="none"
      >

        <path d="M20 43V20H43" />

        <path d="M597 20H620V43" />

        <path d="M20 317V340H43" />

        <path d="M597 340H620V317" />

      </g>

      <circle
        cx="320"
        cy="340"
        r="2"
        fill={palette.accent}
        opacity="0.65"
      />

    </svg>

  );

}


/* =========================================================
   07 — MEDEVAL

   Clinical information transforming into an
   interconnected neural intelligence structure.
   ========================================================= */

function MedEvalArtwork({ id }: ArtworkProps) {

  const particles = Array.from(
    { length: 62 },
    (_, index) => {

      const angle =
        index * 2.399963229728653;

      const radius =
        20 + Math.sqrt(index) * 13;

      return polar(
        408,
        176,
        radius,
        angle
      );

    }
  );

  return (

    <ArtworkFrame id={id}>

      <defs>

        <linearGradient
          id={`${id}-scan`}
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >

          <stop
            offset="0%"
            stopColor={palette.blue}
            stopOpacity="0"
          />

          <stop
            offset="50%"
            stopColor={palette.blue}
            stopOpacity="0.25"
          />

          <stop
            offset="100%"
            stopColor={palette.blue}
            stopOpacity="0"
          />

        </linearGradient>

      </defs>


      {/* Orbital architecture */}

      <g
        className="dm-art-orbit-slow"
        style={{
          transformOrigin: "408px 176px",
        }}
      >

        {[78, 108, 136].map(
          (radius, index) => (

            <circle
              key={radius}
              cx="408"
              cy="176"
              r={radius}
              fill="none"
              stroke={palette.blue}
              strokeWidth="0.8"
              strokeDasharray={
                index === 1
                  ? "4 8"
                  : undefined
              }
              opacity="0.32"
            />

          )
        )}

        <ellipse
          cx="408"
          cy="176"
          rx="148"
          ry="58"
          transform="rotate(-32 408 176)"
          fill="none"
          stroke={palette.accent}
          strokeWidth="0.8"
          opacity="0.45"
        />

        <circle
          cx="544"
          cy="176"
          r="4"
          fill={palette.accent}
        />

      </g>


      {/* Layered clinical documents */}

      {[0, 1, 2].map((index) => (

        <g
          key={index}
          transform={
            `translate(
              ${78 + index * 17}
              ${83 - index * 12}
            )
            rotate(
              ${-13 + index * 8}
              76 100
            )`
          }
        >

          <rect
            width="152"
            height="198"
            rx="9"
            fill={palette.surface}
            stroke={palette.border}
            strokeWidth="1.2"
          />

          <rect
            x="18"
            y="20"
            width="34"
            height="34"
            rx="7"
            fill={palette.blue}
            opacity="0.12"
          />

          <path
            d="M35 27V47 M25 37H45"
            stroke={palette.blue}
            strokeWidth="3"
            strokeLinecap="round"
          />

          {[76, 90, 104, 132, 146, 160].map(
            (y, lineIndex) => (

              <line
                key={y}
                x1="20"
                y1={y}
                x2={
                  lineIndex % 3 === 1
                    ? 105
                    : 131
                }
                y2={y}
                stroke={palette.muted}
                strokeWidth="2"
                opacity="0.42"
                strokeLinecap="round"
              />

            )
          )}

          {index === 2 && (

            <rect
              x="1"
              y="1"
              width="150"
              height="24"
              rx="5"
              fill={`url(#${id}-scan)`}
              className="dm-art-document-scan"
            />

          )}

        </g>

      ))}


      {/* Information transmission */}

      {Array.from(
        { length: 9 },
        (_, index) => (

          <path
            key={index}
            d={
              `M${238 + index * 3}
              ${118 + index * 15}
              C285 ${75 + index * 19},
              315 ${220 - index * 9},
              349 ${139 + index * 8}`
            }
            stroke={
              index % 3 === 0
                ? palette.accent
                : palette.blue
            }
            strokeWidth="1"
            strokeDasharray="4 8"
            opacity="0.5"
            fill="none"
            className="dm-art-data-flow"
            style={animationStyle(-index * 0.35)}
          />

        )
      )}


      {/* Neural information sculpture */}

      <g
        className="dm-art-orbit-slow"
        style={{
          transformOrigin: "408px 176px",
          animationDuration: "42s",
        }}
      >

        {particles.map((point, index) => {

          const next =
            particles[
              (index + 11) % particles.length
            ];

          return (

            <line
              key={`line-${index}`}
              x1={point.x}
              y1={point.y}
              x2={next.x}
              y2={next.y}
              stroke={palette.blue}
              strokeWidth="0.7"
              opacity="0.22"
            />

          );

        })}

        {particles.map((point, index) => (

          <circle
            key={`point-${index}`}
            cx={point.x}
            cy={point.y}
            r={index % 7 === 0 ? 3.4 : 1.9}
            fill={
              index % 7 === 0
                ? palette.accent
                : palette.blue
            }
            className="dm-art-pulse"
            style={animationStyle(-index * 0.11)}
          />

        ))}

      </g>


      {/* Evaluation ripple */}

      <circle
        cx="408"
        cy="176"
        r="43"
        fill="none"
        stroke={palette.accent}
        strokeWidth="1"
        className="dm-art-ring-pulse"
        style={{
          transformOrigin: "408px 176px",
        }}
      />


      {/* Central clinical intelligence symbol */}

      <circle
        cx="408"
        cy="176"
        r="28"
        fill={palette.surface}
        stroke={palette.accent}
        strokeWidth="1.4"
      />

      <path
        d="M395 176H421 M408 163V189"
        stroke={palette.accent}
        strokeWidth="2.4"
        strokeLinecap="round"
      />

    </ArtworkFrame>

  );

}


/* =========================================================
   08 — RETRIEVAL-AUGMENTED INTELLIGENCE

   Distributed knowledge fragments converging
   into a connected intelligence ecosystem.
   ========================================================= */

function RetrievalArtwork({ id }: ArtworkProps) {

  const fragments = Array.from(
    { length: 24 },
    (_, index) => {

      const angle =
        index * 2.399963229728653;

      return ellipticalPoint(
        320,
        180,
        135 + (index % 4) * 26,
        75 + (index % 4) * 15,
        angle
      );

    }
  );

  return (

    <ArtworkFrame id={id}>

      {/* Outer knowledge orbits */}

      <g
        className="dm-art-orbit-slow"
        style={{
          transformOrigin: "320px 180px",
          animationDuration: "48s",
        }}
      >

        {[70, 103, 139].map(
          (radius, index) => (

            <circle
              key={radius}
              cx="320"
              cy="180"
              r={radius}
              fill="none"
              stroke={palette.purple}
              strokeWidth="0.9"
              strokeDasharray={
                index % 2 === 0
                  ? "3 7"
                  : undefined
              }
              opacity="0.38"
            />

          )
        )}

      </g>


      {/* Retrieval paths */}

      {fragments.map((point, index) => (

        <path
          key={`path-${index}`}
          d={
            `M${point.x} ${point.y}
            Q${round(
              (point.x + 320) / 2 +
              Math.sin(index) * 40
            )}
            ${round(
              (point.y + 180) / 2 +
              Math.cos(index) * 30
            )}
            320 180`
          }
          fill="none"
          stroke={
            index % 5 === 0
              ? palette.accent
              : palette.purple
          }
          strokeWidth="0.9"
          strokeDasharray="3 7"
          opacity="0.45"
          className="dm-art-data-flow"
          style={animationStyle(-index * 0.2)}
        />

      ))}


      {/* Distributed knowledge fragments */}

      {fragments.map((point, index) => (

        <g
          key={`fragment-${index}`}
          transform={
            `translate(${point.x} ${point.y})`
          }
        >

          <g
            className="dm-art-fragment-float"
            style={animationStyle(-index * 0.3)}
          >

            <rect
              x="-17"
              y="-13"
              width="34"
              height="26"
              rx="4"
              fill={palette.surface}
              stroke={
                index % 5 === 0
                  ? palette.accent
                  : palette.purple
              }
              strokeWidth="1"
            />

            <path
              d="M-9 -4H9 M-9 3H5"
              stroke={palette.muted}
              strokeWidth="1.4"
              opacity="0.65"
              strokeLinecap="round"
            />

          </g>

        </g>

      ))}


      {/* Central knowledge sculpture */}

      {[68, 49, 30].map((size, index) => (

        <g
          key={size}
          transform={
            `rotate(${45 + index * 20} 320 180)`
          }
        >

          <rect
            x={320 - size / 2}
            y={180 - size / 2}
            width={size}
            height={size}
            rx="8"
            fill={palette.surface}
            stroke={
              index === 2
                ? palette.accent
                : palette.purple
            }
            strokeWidth="1.5"
            opacity={0.65 + index * 0.15}
          />

        </g>

      ))}

      <circle
        cx="320"
        cy="180"
        r="9"
        fill={palette.purple}
        className="dm-art-pulse"
      />

    </ArtworkFrame>

  );

}


/* =========================================================
   09 — SENTIMENT INTELLIGENCE

   Cinematic storytelling transforming into emotional
   signals and computational interpretation.
   ========================================================= */

function SentimentArtwork({ id }: ArtworkProps) {

  const emotions = [

    {
      x: 172,
      y: 232,
      color: palette.jade,
      mouth: "M-18 3 Q0 24 18 3",
    },

    {
      x: 320,
      y: 244,
      color: palette.accent,
      mouth: "M-17 12 H17",
    },

    {
      x: 468,
      y: 232,
      color: palette.coral,
      mouth: "M-18 19 Q0 -4 18 19",
    },

  ];

  return (

    <ArtworkFrame id={id}>

      {/* Atmospheric geometry */}

      {[115, 145].map((radius) => (

        <circle
          key={radius}
          cx="320"
          cy="180"
          r={radius}
          stroke={palette.jade}
          strokeWidth="0.7"
          strokeDasharray="3 8"
          fill="none"
          opacity="0.22"
        />

      ))}


      {/* Moving cinematic film ribbon */}

      <g transform="rotate(-12 320 125)">

        <rect
          x="-100"
          y="55"
          width="860"
          height="122"
          rx="5"
          fill={palette.surface}
          stroke={palette.jade}
          strokeWidth="1.3"
        />

        <g className="dm-art-film-scroll">

          {Array.from(
            { length: 10 },
            (_, index) => (

              <g
                key={index}
                transform={
                  `translate(${index * 104 - 108} 0)`
                }
              >

                <rect
                  x="6"
                  y="75"
                  width="91"
                  height="80"
                  rx="4"
                  fill={palette.background}
                  stroke={palette.border}
                />

                <circle
                  cx="51"
                  cy="115"
                  r="24"
                  stroke={palette.jade}
                  strokeWidth="1"
                  fill="none"
                  opacity="0.5"
                />

                <path
                  d="M43 101L67 115 43 129Z"
                  fill={palette.jade}
                  opacity="0.55"
                />

                {[12, 42, 72].map((x) => (

                  <g key={x}>

                    <rect
                      x={x}
                      y="62"
                      width="14"
                      height="7"
                      rx="2"
                      fill={palette.muted}
                      opacity="0.7"
                    />

                    <rect
                      x={x}
                      y="162"
                      width="14"
                      height="7"
                      rx="2"
                      fill={palette.muted}
                      opacity="0.7"
                    />

                  </g>

                ))}

              </g>

            )
          )}

        </g>

      </g>


      {/* Linguistic particles */}

      {Array.from(
        { length: 21 },
        (_, index) => (

          <rect
            key={index}
            x={105 + (index % 7) * 68}
            y={190 + Math.floor(index / 7) * 12}
            width={10 + (index % 4) * 6}
            height="2"
            rx="1"
            fill={palette.jade}
            opacity="0.25"
            className="dm-art-pulse"
            style={animationStyle(-index * 0.16)}
          />

        )
      )}


      {/* Emotional intelligence symbols */}

      {emotions.map((emotion, index) => (

        <g
          key={index}
          transform={
            `translate(${emotion.x} ${emotion.y})`
          }
        >

          <g
            className="dm-art-emotion-float"
            style={animationStyle(-index * 1.2)}
          >

            <circle
              r="56"
              stroke={emotion.color}
              strokeWidth="0.8"
              strokeDasharray="4 7"
              fill="none"
              opacity="0.42"
            />

            <circle
              r="43"
              fill={palette.surface}
              stroke={emotion.color}
              strokeWidth="1.5"
            />

            <circle
              cx="-13"
              cy="-12"
              r="3.5"
              fill={emotion.color}
            />

            <circle
              cx="13"
              cy="-12"
              r="3.5"
              fill={emotion.color}
            />

            <path
              d={emotion.mouth}
              fill="none"
              stroke={emotion.color}
              strokeWidth="3"
              strokeLinecap="round"
            />

          </g>

        </g>

      ))}

    </ArtworkFrame>

  );

}


/* =========================================================
   10 — FINANCIAL MARKET INTELLIGENCE

   Mathematical market dynamics and uncertainty.

   Decorative curves do not represent financial data.
   ========================================================= */

function FinancialArtwork({ id }: ArtworkProps) {

  return (

    <ArtworkFrame id={id}>

      {/* Mathematical reference geometry */}

      <g
        opacity="0.22"
        fill="none"
        stroke={palette.accent}
        strokeWidth="0.8"
      >

        <circle
          cx="320"
          cy="180"
          r="132"
        />

        <circle
          cx="320"
          cy="180"
          r="95"
          strokeDasharray="3 7"
        />

        <path d="M320 35V325" />

        <path d="M100 180H540" />

      </g>


      {/* Procedural mathematical waves */}

      {Array.from(
        { length: 29 },
        (_, index) => (

          <path
            key={index}
            d={createWave(index)}
            fill="none"
            stroke={
              index % 5 === 0
                ? palette.accent
                : palette.blue
            }
            strokeWidth={
              index % 5 === 0 ? 1.8 : 0.85
            }
            opacity={
              index % 5 === 0 ? 0.85 : 0.38
            }
            className="dm-art-wave"
            style={
              animationStyle(
                -index * 0.16,
                5 + (index % 4) * 0.5
              )
            }
          />

        )
      )}


      {/* Central uncertainty envelope */}

      <ellipse
        cx="320"
        cy="180"
        rx="145"
        ry="65"
        transform="rotate(-18 320 180)"
        fill="none"
        stroke={palette.accent}
        strokeWidth="1"
        strokeDasharray="5 8"
        opacity="0.6"
      />


      {/* Decorative orbital markers */}

      <g
        className="dm-art-orbit-slow"
        style={{
          transformOrigin: "320px 180px",
          animationDuration: "40s",
        }}
      >

        {[0, 1, 2, 3].map((index) => {

          const point = polar(
            320,
            180,
            132,
            index * Math.PI / 2
          );

          return (

            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="4"
              fill={palette.accent}
            />

          );

        })}

      </g>

    </ArtworkFrame>

  );

}


/* =========================================================
   11 — ENTERPRISE DATA ARCHITECTURE

   Layered information structures and interconnected
   architectural geometry.
   ========================================================= */

function EnterpriseArtwork({ id }: ArtworkProps) {

  const layers = [

    {
      y: 194,
      color: palette.coral,
    },

    {
      y: 134,
      color: palette.blue,
    },

    {
      y: 74,
      color: palette.accent,
    },

  ];

  return (

    <ArtworkFrame id={id}>

      {/* Architectural axis */}

      <path
        d="M320 29V330"
        stroke={palette.accent}
        strokeWidth="1"
        strokeDasharray="4 7"
        opacity="0.4"
        className="dm-art-data-flow"
      />


      {/* Floating structural platforms */}

      {layers.map((layer, index) => (

        <g
          key={layer.y}
          transform={`translate(0 ${layer.y})`}
        >

          <g
            className="dm-art-platform-float"
            style={animationStyle(-index * 0.65)}
          >

            {/* Left depth surface */}

            <path
              d="M145 50L320 112V129L145 67Z"
              fill={palette.surface}
              stroke={layer.color}
              strokeWidth="1"
              opacity="0.75"
            />


            {/* Right depth surface */}

            <path
              d="M320 112L495 50V67L320 129Z"
              fill={palette.surface}
              stroke={layer.color}
              strokeWidth="1"
              opacity="0.6"
            />


            {/* Top surface */}

            <path
              d="M320 -12L495 50 320 112 145 50Z"
              fill={palette.surface}
              stroke={layer.color}
              strokeWidth="1.4"
            />


            {/* Isometric information grid */}

            {[0.25, 0.5, 0.75].map(
              (fraction) => (

                <g key={fraction}>

                  <line
                    x1={320 - 175 * fraction}
                    y1={-12 + 62 * fraction}
                    x2={495 - 175 * fraction}
                    y2={50 + 62 * fraction}
                    stroke={layer.color}
                    strokeWidth="0.7"
                    opacity="0.4"
                  />

                  <line
                    x1={320 + 175 * fraction}
                    y1={-12 + 62 * fraction}
                    x2={145 + 175 * fraction}
                    y2={50 + 62 * fraction}
                    stroke={layer.color}
                    strokeWidth="0.7"
                    opacity="0.4"
                  />

                </g>

              )
            )}


            {/* Embedded information blocks */}

            {[
              { x: 250, y: 28 },
              { x: 320, y: 5 },
              { x: 390, y: 28 },
              { x: 320, y: 52 },
            ].map((block, blockIndex) => (

              <g
                key={blockIndex}
                transform={
                  `translate(${block.x} ${block.y})`
                }
              >

                <path
                  d="M0 -13L25 -4L0 5L-25 -4Z"
                  fill={layer.color}
                  opacity="0.2"
                  stroke={layer.color}
                />

                <path
                  d="M-25 -4L0 5V19L-25 10Z"
                  fill={palette.surface}
                  stroke={layer.color}
                  opacity="0.9"
                />

                <path
                  d="M0 5L25 -4V10L0 19Z"
                  fill={palette.surface}
                  stroke={layer.color}
                  opacity="0.7"
                />

              </g>

            ))}

          </g>

        </g>

      ))}


      {/* Floating data markers */}

      {Array.from(
        { length: 8 },
        (_, index) => (

          <circle
            key={index}
            cx={index % 2 === 0 ? 122 : 518}
            cy={65 + Math.floor(index / 2) * 65}
            r="3"
            fill={palette.accent}
            className="dm-art-pulse"
            style={animationStyle(-index * 0.3)}
          />

        )
      )}

    </ArtworkFrame>

  );

}


/* =========================================================
   12 — OBESITY & HEALTH ANALYTICS

   Human-centered health surrounded by interconnected
   lifestyle dimensions.

   No diagnostic predictions or risk scores.
   ========================================================= */

function HealthArtwork({ id }: ArtworkProps) {

  const factors = [

    {
      x: 155,
      y: 88,
      color: palette.jade,
      symbol: "nutrition",
    },

    {
      x: 485,
      y: 88,
      color: palette.blue,
      symbol: "activity",
    },

    {
      x: 155,
      y: 265,
      color: palette.accent,
      symbol: "technology",
    },

    {
      x: 485,
      y: 265,
      color: palette.purple,
      symbol: "family",
    },

  ];

  return (

    <ArtworkFrame id={id}>

      {/* Interconnected lifestyle geometry */}

      <g
        className="dm-art-orbit-slow"
        style={{
          transformOrigin: "320px 180px",
          animationDuration: "52s",
        }}
      >

        {[0, 60, 120].map((angle, index) => (

          <ellipse
            key={angle}
            cx="320"
            cy="180"
            rx="188"
            ry="83"
            transform={
              `rotate(${angle} 320 180)`
            }
            stroke={
              index === 0
                ? palette.jade
                : index === 1
                  ? palette.blue
                  : palette.accent
            }
            strokeWidth="1"
            strokeDasharray={
              index === 1
                ? "4 7"
                : undefined
            }
            fill="none"
            opacity="0.45"
          />

        ))}

        {Array.from(
          { length: 12 },
          (_, index) => {

            const point = ellipticalPoint(
              320,
              180,
              188,
              83,
              index * Math.PI / 6
            );

            return (

              <circle
                key={index}
                cx={point.x}
                cy={point.y}
                r={index % 3 === 0 ? 4 : 2}
                fill={
                  index % 3 === 0
                    ? palette.accent
                    : palette.jade
                }
              />

            );

          }
        )}

      </g>


      {/* Lifestyle factor connections */}

      {factors.map((factor) => (

        <line
          key={factor.symbol}
          x1="320"
          y1="180"
          x2={factor.x}
          y2={factor.y}
          stroke={factor.color}
          strokeWidth="1"
          strokeDasharray="4 7"
          opacity="0.5"
          className="dm-art-data-flow"
        />

      ))}


      {/* Human-centered composition */}

      <circle
        cx="320"
        cy="180"
        r="112"
        fill={palette.background}
        stroke={palette.jade}
        strokeWidth="0.8"
        opacity="0.9"
      />

      <circle
        cx="320"
        cy="180"
        r="96"
        fill="none"
        stroke={palette.jade}
        strokeWidth="0.8"
        strokeDasharray="3 6"
        opacity="0.4"
      />


      {/* Animated human illustration */}

      <g className="dm-art-human-breathe">

        <circle
          cx="320"
          cy="109"
          r="21"
          fill={palette.surface}
          stroke={palette.jade}
          strokeWidth="1.8"
        />

        <path
          d={
            "M293 146" +
            "Q320 135 347 146" +
            "L377 204" +
            "L360 213" +
            "L340 179" +
            "L345 270" +
            "H326" +
            "L320 225" +
            "L314 270" +
            "H295" +
            "L300 179" +
            "L280 213" +
            "L263 204Z"
          }
          fill={palette.surface}
          stroke={palette.jade}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        <path
          d={
            "M302 173" +
            "H310L316 162" +
            "L324 187" +
            "L330 173H338"
          }
          fill="none"
          stroke={palette.accent}
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

      </g>


      {/* Lifestyle factor illustrations */}

      {factors.map((factor, index) => (

        <g
          key={factor.symbol}
          transform={
            `translate(${factor.x} ${factor.y})`
          }
        >

          <g
            className="dm-art-fragment-float"
            style={animationStyle(-index * 0.8)}
          >

            <circle
              r="35"
              fill={palette.surface}
              stroke={factor.color}
              strokeWidth="1.3"
            />

            <g
              fill="none"
              stroke={factor.color}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >

              {/* Nutrition */}

              {factor.symbol === "nutrition" && (

                <>

                  <path
                    d={
                      "M-15 12" +
                      "Q-19 -17 18 -19" +
                      "Q20 18 -15 12Z"
                    }
                  />

                  <path d="M-18 18L9 -8" />

                </>

              )}


              {/* Physical activity */}

              {factor.symbol === "activity" && (

                <path
                  d={
                    "M-21 0H-10" +
                    "L-4 -14" +
                    "L5 17" +
                    "L12 0H21"
                  }
                />

              )}


              {/* Technology use */}

              {factor.symbol === "technology" && (

                <>

                  <rect
                    x="-17"
                    y="-13"
                    width="34"
                    height="23"
                    rx="3"
                  />

                  <path d="M0 10V18" />

                  <path d="M-10 18H10" />

                </>

              )}


              {/* Family history */}

              {factor.symbol === "family" && (

                <>

                  <circle
                    cx="-9"
                    cy="-9"
                    r="7"
                  />

                  <circle
                    cx="10"
                    cy="-9"
                    r="7"
                  />

                  <path
                    d={
                      "M-22 17" +
                      "Q-22 2 -9 2" +
                      "Q4 2 4 17"
                    }
                  />

                  <path
                    d={
                      "M-3 17" +
                      "Q-3 2 10 2" +
                      "Q23 2 23 17"
                    }
                  />

                </>

              )}

            </g>

          </g>

        </g>

      ))}

    </ArtworkFrame>

  );

}


/* =========================================================
   13 — MANUFACTURING INTELLIGENCE

   Industrial production as an interconnected,
   continuously moving intelligence system.

   No confidential client information.
   ========================================================= */

function ManufacturingArtwork({
  id,
}: ArtworkProps) {

  return (

    <ArtworkFrame id={id}>

      <defs>

        <clipPath id={`${id}-conveyor-clip`}>

          <rect
            x="48"
            y="205"
            width="544"
            height="78"
          />

        </clipPath>

      </defs>


      {/* Industrial network backdrop */}

      <g
        fill="none"
        stroke={palette.accent}
        strokeWidth="0.8"
        opacity="0.25"
      >

        <path d="M60 80H580" />

        <path d="M105 50V295" />

        <path d="M320 40V310" />

        <path d="M535 50V295" />

      </g>


      {/* Industrial production stations */}

      {[110, 320, 530].map((x, index) => (

        <g
          key={x}
          transform={
            `translate(
              ${x}
              ${index === 1 ? 40 : 65}
            )`
          }
        >

          <rect
            x="-62"
            y="0"
            width="124"
            height="148"
            rx="7"
            fill={palette.surface}
            stroke={palette.accent}
            strokeWidth="1.2"
          />

          <rect
            x="-46"
            y="24"
            width="92"
            height="100"
            rx="4"
            fill={palette.background}
            stroke={palette.border}
          />

          <path
            d="M-46 46H46"
            stroke={palette.border}
          />


          {/* Machine status signals */}

          <circle
            cx="-43"
            cy="11"
            r="3"
            fill={palette.jade}
            className="dm-art-pulse"
            style={animationStyle(-index * 0.6)}
          />

          <circle
            cx="-31"
            cy="11"
            r="3"
            fill={palette.accent}
            opacity="0.6"
          />


          {/* Rotating mechanical elements */}

          <g
            className="dm-art-gear-spin"
            style={{
              transformOrigin: "0px 83px",
              animationDuration:
                index === 1 ? "14s" : "20s",
            }}
          >

            <circle
              cx="0"
              cy="83"
              r="25"
              fill="none"
              stroke={palette.accent}
              strokeWidth="4"
            />

            {Array.from(
              { length: 8 },
              (_, tooth) => (

                <rect
                  key={tooth}
                  x="-5"
                  y="52"
                  width="10"
                  height="12"
                  rx="2"
                  transform={
                    `rotate(${tooth * 45} 0 83)`
                  }
                  fill={palette.accent}
                  opacity="0.8"
                />

              )
            )}

            <circle
              cx="0"
              cy="83"
              r="10"
              fill={palette.surface}
              stroke={palette.accent}
              strokeWidth="2"
            />

          </g>

        </g>

      ))}


      {/* Mechanical arm */}

      <g
        className="dm-art-robot-arm"
        style={{
          transformOrigin: "320px 179px",
        }}
      >

        <circle
          cx="320"
          cy="179"
          r="11"
          fill={palette.surface}
          stroke={palette.accent}
          strokeWidth="2"
        />

        <path
          d="M320 179L358 197 350 223"
          stroke={palette.accent}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        <circle
          cx="358"
          cy="197"
          r="7"
          fill={palette.surface}
          stroke={palette.accent}
        />

        <path
          d="M340 224L350 230 360 224"
          stroke={palette.jade}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />

      </g>


      {/* Moving production units */}

      <g
        clipPath={`url(#${id}-conveyor-clip)`}
      >

        <g className="dm-art-conveyor-scroll">

          {Array.from(
            { length: 8 },
            (_, index) => (

              <g
                key={index}
                transform={
                  `translate(
                    ${index * 100 - 115}
                    218
                  )`
                }
              >

                <rect
                  width="52"
                  height="39"
                  rx="3"
                  fill={palette.surface}
                  stroke={palette.accent}
                  strokeWidth="1.4"
                />

                <path
                  d="M26 0V39"
                  stroke={palette.accent}
                  opacity="0.6"
                />

                <path
                  d="M0 9H52"
                  stroke={palette.accent}
                  opacity="0.6"
                />

              </g>

            )
          )}

        </g>

      </g>


      {/* Conveyor structure */}

      <rect
        x="48"
        y="258"
        width="544"
        height="35"
        rx="6"
        fill={palette.surface}
        stroke={palette.blue}
        strokeWidth="1.2"
      />

      {Array.from(
        { length: 22 },
        (_, index) => (

          <circle
            key={index}
            cx={62 + index * 24.5}
            cy="275.5"
            r="9"
            fill={palette.background}
            stroke={palette.border}
            strokeWidth="1.3"
          />

        )
      )}


      {/* Operational data signals */}

      {[110, 320, 530].map((x, index) => (

        <g key={x}>

          <path
            d={`M${x} 304V321`}
            fill="none"
            stroke={palette.jade}
            strokeDasharray="3 5"
            className="dm-art-data-flow"
          />

          <circle
            cx={x}
            cy="322"
            r="4"
            fill={palette.jade}
            className="dm-art-pulse"
            style={animationStyle(-index * 0.8)}
          />

        </g>

      ))}

    </ArtworkFrame>

  );

}


/* =========================================================
   14 — FALLBACK ARTWORK

   Reusable mathematical geometry for future projects.
   ========================================================= */

function FallbackArtwork({ id }: ArtworkProps) {

  return (

    <ArtworkFrame id={id}>

      <g
        className="dm-art-orbit-slow"
        style={{
          transformOrigin: "320px 180px",
        }}
      >

        {Array.from(
          { length: 18 },
          (_, index) => (

            <ellipse
              key={index}
              cx="320"
              cy="180"
              rx="190"
              ry="65"
              transform={
                `rotate(${index * 10} 320 180)`
              }
              fill="none"
              stroke={palette.accent}
              strokeWidth="0.8"
              opacity="0.3"
            />

          )
        )}

      </g>

      <circle
        cx="320"
        cy="180"
        r="22"
        fill={palette.surface}
        stroke={palette.accent}
        strokeWidth="1.5"
      />

    </ArtworkFrame>

  );

}


/* =========================================================
   15 — PROJECT ARTWORK ROUTER
   ========================================================= */

function ProjectArtwork({
  projectId,
  id,
}: {
  projectId: string;
  id: string;
}) {

  switch (projectId) {

    case "medeval":
      return <MedEvalArtwork id={id} />;

    case "retrieval-intelligence":
      return <RetrievalArtwork id={id} />;

    case "sentiment-intelligence":
      return <SentimentArtwork id={id} />;

    case "financial-intelligence":
      return <FinancialArtwork id={id} />;

    case "enterprise-data-architecture":
      return <EnterpriseArtwork id={id} />;

    case "health-analytics":
      return <HealthArtwork id={id} />;

    case "manufacturing-intelligence":
      return <ManufacturingArtwork id={id} />;

    default:
      return <FallbackArtwork id={id} />;

  }

}


/* =========================================================
   16 — VIEWPORT & MOTION CONTROLLER

   Version 3.2 corrections:

   - Avoids synchronous state updates inside effects.
   - Uses safe browser capability detection.
   - Prevents TypeScript never-type narrowing.
   - Preserves hydration-safe rendering.
   - Cleans up all browser subscriptions.
   ========================================================= */

export default function ProjectIntelligenceVisual({
  projectId,
  projectTitle,
  color,
}: ProjectIntelligenceVisualProps) {

  const artworkRef = useRef<HTMLDivElement>(null);

  const uniqueId = useId();

  const id = `dm-art-${uniqueId.replace(
    /[^a-zA-Z0-9_-]/g,
    ""
  )}`;


  /* =======================================================
     Local animation state
     ======================================================= */

  const [inViewport, setInViewport] =
    useState(false);

  const [manuallyPaused, setManuallyPaused] =
    useState(false);


  /* =======================================================
     Browser motion preference

     useSyncExternalStore ensures the browser preference
     is synchronized without an effect-based state update.
     ======================================================= */

  const motionAllowed = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    getServerMotionPreference
  );


  /* =======================================================
     Browser tab visibility
     ======================================================= */

  const pageVisible = useSyncExternalStore(
    subscribeToPageVisibility,
    getPageVisibility,
    getServerPageVisibility
  );


  /* =======================================================
     Observe artwork visibility

     Corrected in Version 3.2.

     The typeof capability check avoids narrowing window
     to never in TypeScript.

     State updates occur inside browser callbacks,
     not synchronously inside the effect body.
     ======================================================= */

  useEffect(() => {

    const element = artworkRef.current;

    if (!element) {
      return;
    }


    /* Browser compatibility fallback */

    if (typeof IntersectionObserver === "undefined") {

      const frameId = requestAnimationFrame(() => {

        setInViewport(true);

      });

      return () => {

        cancelAnimationFrame(frameId);

      };

    }


    /* Observe actual artwork visibility */

    const observer = new IntersectionObserver(

      (entries) => {

        for (const entry of entries) {

          if (entry.target !== element) {
            continue;
          }

          setInViewport(
            entry.isIntersecting &&
            entry.intersectionRatio >= 0.05
          );

        }

      },

      {
        threshold: [0, 0.05],
      }

    );

    observer.observe(element);


    /* Observer cleanup */

    return () => {

      observer.disconnect();

    };

  }, []);


  /* =======================================================
     Computed animation state

     Animation runs only when:
     1. Artwork is visible.
     2. Reduced motion is not requested.
     3. Browser tab is visible.
     4. User has not manually paused the animation.
     ======================================================= */

  const isAnimating =
    inViewport &&
    motionAllowed &&
    pageVisible &&
    !manuallyPaused;


  /* =======================================================
     Pointer-responsive depth

     Updates CSS properties directly without causing
     React re-renders on every pointer movement.
     ======================================================= */

  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>
  ) {

    if (
      !isAnimating ||
      event.pointerType !== "mouse"
    ) {
      return;
    }

    const element = artworkRef.current;

    if (!element) {
      return;
    }

    const bounds =
      element.getBoundingClientRect();

    if (
      bounds.width === 0 ||
      bounds.height === 0
    ) {
      return;
    }

    const x =
      (
        (event.clientX - bounds.left) /
        bounds.width -
        0.5
      ) * 10;

    const y =
      (
        (event.clientY - bounds.top) /
        bounds.height -
        0.5
      ) * 10;

    element.style.setProperty(
      "--art-pointer-x",
      `${round(x)}px`
    );

    element.style.setProperty(
      "--art-pointer-y",
      `${round(y)}px`
    );

  }


  /* =======================================================
     Reset pointer depth
     ======================================================= */

  function resetPointer() {

    const element = artworkRef.current;

    if (!element) {
      return;
    }

    element.style.setProperty(
      "--art-pointer-x",
      "0px"
    );

    element.style.setProperty(
      "--art-pointer-y",
      "0px"
    );

  }


  /* =======================================================
     Manual animation controller
     ======================================================= */

  function toggleAnimation() {

    resetPointer();

    setManuallyPaused(
      (previous) => !previous
    );

  }


  /* =======================================================
     Main artwork presentation
     ======================================================= */

  return (

    <div
      ref={artworkRef}
      className="dm-project-artwork"
      data-motion={
        isAnimating
          ? "playing"
          : "paused"
      }
      data-project={projectId}
      style={
        {
          "--project-color": color,
        } as CSSProperties
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >

      {/* Creative project artwork */}

      <div
        className="dm-project-artwork-canvas"
        role="img"
        aria-label={
          `Conceptual editorial artwork representing ${projectTitle}`
        }
      >

        <ProjectArtwork
          projectId={projectId}
          id={id}
        />

      </div>


      {/* Accessible animation control */}

      {motionAllowed && (

        <button
          type="button"
          className="dm-art-motion-control"
          aria-label={
            `${
              manuallyPaused
                ? "Play"
                : "Pause"
            } ${projectTitle} artwork animation`
          }
          title={
            manuallyPaused
              ? "Play artwork animation"
              : "Pause artwork animation"
          }
          onClick={toggleAnimation}
        >

          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >

            {manuallyPaused ? (

              /* Play symbol */

              <path d="m8 5 12 7-12 7Z" />

            ) : (

              /* Pause symbol */

              <>

                <path d="M9 5V19" />

                <path d="M15 5V19" />

              </>

            )}

          </svg>

        </button>

      )}

    </div>

  );

}


/* =========================================================
   END — CREATIVE PROJECT VISUALIZATION ENGINE V3.2

   Understand. Analyze. Activate.
   ========================================================= */