import type {
  CSSProperties,
  ReactNode,
} from "react";

import type {
  EditorialArtworkType,
} from "@/config/perspectives";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Generative Editorial Artwork
   Version: 1.0
   ========================================================= */

type EditorialArtworkProps = {
  type: EditorialArtworkType;
  color: string;
  title: string;
};

const WIDTH = 640;

const HEIGHT = 360;

const CENTER_X = 320;

const CENTER_Y = 180;

function normalize(value: number): number {
  return Number(value.toFixed(4));
}

function polarPoint(
  radius: number,
  angle: number
) {

  return {

    x: normalize(
      CENTER_X + Math.cos(angle) * radius
    ),

    y: normalize(
      CENTER_Y + Math.sin(angle) * radius
    ),

  };

}


/* =========================================================
   01 — EDITORIAL FRAME
   ========================================================= */

function EditorialFrame({
  children,
}: {
  children: ReactNode;
}) {

  return (

    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className="dm-editorial-artwork-svg"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >

      <rect
        width={WIDTH}
        height={HEIGHT}
        fill="var(--editorial-art-background)"
      />

      {/* Fine mathematical texture */}

      <g opacity="0.12">

        {Array.from(
          { length: 19 },
          (_, column) =>

            Array.from(
              { length: 11 },
              (_, row) => (

                <circle
                  key={`${column}-${row}`}
                  cx={32 + column * 32}
                  cy={20 + row * 32}
                  r="0.9"
                  fill="var(--muted)"
                />

              )
            )
        )}

      </g>

      <g className="dm-editorial-artwork-depth">

        {children}

      </g>

      {/* Editorial registration marks */}

      <g
        fill="none"
        stroke="var(--editorial-color)"
        opacity="0.5"
        strokeWidth="1"
      >

        <path d="M20 42V20H42" />

        <path d="M598 20H620V42" />

        <path d="M20 318V340H42" />

        <path d="M598 340H620V318" />

      </g>

      <circle
        cx="320"
        cy="340"
        r="2"
        fill="var(--editorial-color)"
      />

    </svg>

  );

}


/* =========================================================
   02 — AI TRANSFORMATION

   Multiple disciplines converging into an
   organizational intelligence system.
   ========================================================= */

function TransformationArtwork() {

  return (

    <EditorialFrame>

      {Array.from(
        { length: 30 },
        (_, index) => (

          <ellipse
            key={index}
            cx="320"
            cy="180"
            rx={180 + index}
            ry={35 + index * 2}
            transform={
              `rotate(${index * 6} 320 180)`
            }
            fill="none"
            stroke={
              index % 5 === 0
                ? "var(--editorial-color)"
                : "var(--dm-data-blue)"
            }
            strokeWidth={
              index % 5 === 0 ? "1.4" : "0.7"
            }
            opacity={
              index % 5 === 0 ? "0.65" : "0.3"
            }
          />

        )
      )}

      <circle
        cx="320"
        cy="180"
        r="54"
        fill="var(--editorial-art-background)"
        stroke="var(--editorial-color)"
        strokeWidth="1.2"
      />

      <circle
        cx="320"
        cy="180"
        r="36"
        fill="none"
        stroke="var(--editorial-color)"
        strokeDasharray="3 6"
        opacity="0.6"
      />

      <circle
        cx="320"
        cy="180"
        r="13"
        fill="var(--editorial-color)"
      />

      {[0, 1, 2, 3, 4, 5].map((index) => {

        const point = polarPoint(
          126,
          index * Math.PI / 3
        );

        return (

          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r="4"
            fill="var(--editorial-color)"
          />

        );

      })}

    </EditorialFrame>

  );

}


/* =========================================================
   03 — THE ART OF QUESTIONS

   Observations, curiosity and emergent patterns.
   ========================================================= */

function QuestionsArtwork() {

  const points = Array.from(
    { length: 75 },
    (_, index) => {

      const radius =
        Math.sqrt(index) * 15;

      const angle =
        index * 2.399963229728653;

      return polarPoint(radius, angle);

    }
  );

  return (

    <EditorialFrame>

      {[55, 95, 135, 157].map(
        (radius, index) => (

          <circle
            key={radius}
            cx="320"
            cy="180"
            r={radius}
            fill="none"
            stroke="var(--editorial-color)"
            strokeWidth="0.8"
            strokeDasharray={
              index % 2 === 0
                ? "3 7"
                : undefined
            }
            opacity="0.3"
          />

        )
      )}

      {points.map((point, index) => {

        const next =
          points[
            (index + 13) % points.length
          ];

        return (

          <line
            key={`connection-${index}`}
            x1={point.x}
            y1={point.y}
            x2={next.x}
            y2={next.y}
            stroke="var(--editorial-color)"
            strokeWidth="0.7"
            opacity="0.15"
          />

        );

      })}

      {points.map((point, index) => (

        <circle
          key={index}
          cx={point.x}
          cy={point.y}
          r={index % 7 === 0 ? 4.8 : 2.3}
          fill={
            index % 7 === 0
              ? "var(--accent)"
              : "var(--editorial-color)"
          }
          opacity={index % 3 === 0 ? "0.9" : "0.5"}
        />

      ))}

      <circle
        cx="320"
        cy="180"
        r="16"
        fill="var(--editorial-art-background)"
        stroke="var(--editorial-color)"
        strokeWidth="1.3"
      />

      <circle
        cx="320"
        cy="180"
        r="4"
        fill="var(--editorial-color)"
      />

    </EditorialFrame>

  );

}


/* =========================================================
   04 — SCIENTIFIC EVALUATION

   Multiple perspectives on a single system.
   Decorative geometry, not experimental scores.
   ========================================================= */

function EvaluationArtwork() {

  return (

    <EditorialFrame>

      {[50, 80, 110, 140].map(
        (radius, index) => {

          const points = Array.from(
            { length: 6 },
            (_, vertex) => {

              const point = polarPoint(
                radius,
                vertex * Math.PI / 3 -
                  Math.PI / 2
              );

              return `${point.x},${point.y}`;

            }
          ).join(" ");

          return (

            <polygon
              key={radius}
              points={points}
              fill="none"
              stroke="var(--editorial-color)"
              strokeWidth="1"
              strokeDasharray={
                index % 2 === 0
                  ? "4 6"
                  : undefined
              }
              opacity="0.4"
            />

          );

        }
      )}

      {Array.from(
        { length: 6 },
        (_, index) => {

          const point = polarPoint(
            140,
            index * Math.PI / 3 -
              Math.PI / 2
          );

          return (

            <g key={index}>

              <line
                x1="320"
                y1="180"
                x2={point.x}
                y2={point.y}
                stroke="var(--editorial-color)"
                opacity="0.25"
              />

              <circle
                cx={point.x}
                cy={point.y}
                r="12"
                fill="var(--editorial-art-background)"
                stroke="var(--editorial-color)"
              />

              <circle
                cx={point.x}
                cy={point.y}
                r="4"
                fill="var(--editorial-color)"
              />

            </g>

          );

        }
      )}

      {[0, 45, 90].map((angle) => (

        <rect
          key={angle}
          x="280"
          y="140"
          width="80"
          height="80"
          rx="8"
          transform={
            `rotate(${angle} 320 180)`
          }
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.4"
          opacity="0.65"
        />

      ))}

      <circle
        cx="320"
        cy="180"
        r="20"
        fill="var(--editorial-art-background)"
        stroke="var(--accent)"
      />

      <path
        d="M310 180L317 187L331 173"
        stroke="var(--accent)"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

    </EditorialFrame>

  );

}


/* =========================================================
   05 — BUSINESS INTELLIGENCE

   Abstract information waves becoming aligned.
   ========================================================= */

function DecisionsArtwork() {

  return (

    <EditorialFrame>

      {Array.from(
        { length: 25 },
        (_, index) => {

          const points: string[] = [];

          for (
            let x = 20;
            x <= 620;
            x += 6
          ) {

            const amplitude =
              34 * (1 - x / 750);

            const y =

              180 +

              Math.sin(
                x * 0.013 +
                index * 0.13
              ) * amplitude +

              (index - 12) * 7;

            points.push(
              `${x} ${normalize(y)}`
            );

          }

          return (

            <path
              key={index}
              d={`M${points.join(" L")}`}
              fill="none"
              stroke={
                index % 5 === 0
                  ? "var(--accent)"
                  : "var(--editorial-color)"
              }
              strokeWidth={
                index % 5 === 0
                  ? "1.7"
                  : "0.8"
              }
              opacity={
                index % 5 === 0
                  ? "0.7"
                  : "0.4"
              }
            />

          );

        }
      )}

      {[160, 320, 480].map(
        (x, index) => (

          <g key={x}>

            <line
              x1={x}
              y1="65"
              x2={x}
              y2="295"
              stroke="var(--muted)"
              strokeDasharray="3 7"
              opacity="0.25"
            />

            <circle
              cx={x}
              cy={180 + (index - 1) * 25}
              r="16"
              fill="var(--editorial-art-background)"
              stroke="var(--accent)"
            />

            <circle
              cx={x}
              cy={180 + (index - 1) * 25}
              r="5"
              fill="var(--accent)"
            />

          </g>

        )
      )}

    </EditorialFrame>

  );

}


/* =========================================================
   06 — INTERDISCIPLINARY INNOVATION

   Overlapping structures and shared possibilities.
   ========================================================= */

function InnovationArtwork() {

  return (

    <EditorialFrame>

      {[0, 1, 2, 3, 4, 5].map(
        (index) => {

          const point = polarPoint(
            66,
            index * Math.PI / 3
          );

          return (

            <g key={index}>

              <circle
                cx={point.x}
                cy={point.y}
                r="104"
                fill={
                  index % 2 === 0
                    ? "var(--editorial-color)"
                    : "var(--dm-jade)"
                }
                fillOpacity="0.05"
                stroke={
                  index % 2 === 0
                    ? "var(--editorial-color)"
                    : "var(--dm-jade)"
                }
                strokeWidth="1"
                strokeOpacity="0.5"
              />

              <circle
                cx={point.x}
                cy={point.y}
                r="4"
                fill="var(--editorial-color)"
              />

            </g>

          );

        }
      )}

      {Array.from(
        { length: 12 },
        (_, index) => (

          <rect
            key={index}
            x="268"
            y="128"
            width="104"
            height="104"
            rx="6"
            transform={
              `rotate(${index * 15} 320 180)`
            }
            fill="none"
            stroke="var(--editorial-color)"
            opacity="0.17"
            strokeWidth="0.7"
          />

        )
      )}

      <circle
        cx="320"
        cy="180"
        r="27"
        fill="var(--editorial-art-background)"
        stroke="var(--accent)"
      />

      <path
        d="M320 164L324 176L336 180L324 184L320 196L316 184L304 180L316 176Z"
        fill="var(--accent)"
      />

    </EditorialFrame>

  );

}


/* =========================================================
   07 — HUMAN INTELLIGENCE

   An abstract human profile and cognitive geometry.
   ========================================================= */

function HumanArtwork() {

  return (

    <EditorialFrame>

      <g
        stroke="var(--editorial-color)"
        fill="none"
        opacity="0.35"
      >

        <circle
          cx="320"
          cy="180"
          r="140"
          strokeWidth="0.8"
        />

        <circle
          cx="320"
          cy="180"
          r="115"
          strokeDasharray="4 7"
        />

        <ellipse
          cx="320"
          cy="180"
          rx="200"
          ry="65"
          transform="rotate(-25 320 180)"
        />

        <ellipse
          cx="320"
          cy="180"
          rx="200"
          ry="65"
          transform="rotate(25 320 180)"
        />

      </g>

      {/* Abstract profile */}

      <path
        d="
          M276 286
          L276 243
          Q241 212 241 162
          Q241 92 310 82
          Q377 73 394 139
          L394 157
          L416 190
          L393 198
          L392 225
          Q390 240 367 240
          L346 240
          L346 286
        "
        fill="var(--editorial-art-background)"
        stroke="var(--editorial-color)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {Array.from(
        { length: 25 },
        (_, index) => {

          const angle =
            index * 2.399963229728653;

          const radius =
            Math.sqrt(index) * 8;

          const x = normalize(
            318 +
            Math.cos(angle) * radius
          );

          const y = normalize(
            140 +
            Math.sin(angle) * radius
          );

          return (

            <g key={index}>

              <line
                x1="318"
                y1="140"
                x2={x}
                y2={y}
                stroke="var(--editorial-color)"
                opacity="0.23"
              />

              <circle
                cx={x}
                cy={y}
                r={index % 5 === 0 ? 3.5 : 1.8}
                fill={
                  index % 5 === 0
                    ? "var(--accent)"
                    : "var(--editorial-color)"
                }
              />

            </g>

          );

        }
      )}

      <path
        d="M269 211Q319 235 367 209"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="0.9"
        strokeDasharray="4 6"
        opacity="0.6"
      />

      <path
        d="M245 286H382"
        stroke="var(--editorial-color)"
        opacity="0.35"
      />

    </EditorialFrame>

  );

}


/* =========================================================
   08 — ARTWORK ROUTER
   ========================================================= */

function Artwork({
  type,
}: {
  type: EditorialArtworkType;
}) {

  switch (type) {

    case "transformation":
      return <TransformationArtwork />;

    case "questions":
      return <QuestionsArtwork />;

    case "evaluation":
      return <EvaluationArtwork />;

    case "decisions":
      return <DecisionsArtwork />;

    case "innovation":
      return <InnovationArtwork />;

    case "human":
      return <HumanArtwork />;

  }

}


/* =========================================================
   09 — PUBLIC ARTWORK COMPONENT
   ========================================================= */

export default function EditorialArtwork({
  type,
  color,
  title,
}: EditorialArtworkProps) {

  return (

    <div
      className="dm-editorial-artwork"
      role="img"
      aria-label={
        `Conceptual editorial illustration for ${title}`
      }
      style={{

        "--editorial-color": color,

      } as CSSProperties}
    >

      <Artwork type={type} />

    </div>

  );

}


/* =========================================================
   END — GENERATIVE EDITORIAL ARTWORK
   ========================================================= */