import type {
  ProjectVisualType,
} from "@/config/projects";

/* =========================================================
   DM INTELLIGENCE UNIVERSE

   Generative Project Visualizations v1.0
   ========================================================= */

type ProjectVisualProps = {
  type: ProjectVisualType;
  color: string;
};

const particles = Array.from(
  { length: 96 },
  (_, index) => ({
    x: 20 + (index % 16) * 24,
    y: 20 + Math.floor(index / 16) * 27,
  })
);

const chartValues = [
  28, 45, 38, 64, 52,
  82, 70, 98, 86, 115,
];

export default function ProjectVisual({
  type,
  color,
}: ProjectVisualProps) {
  return (
    <svg
      viewBox="0 0 400 180"
      className="dm-project-visual-svg"
      aria-hidden="true"
      focusable="false"
    >

      {/* Mathematical background */}

      <rect
        width="400"
        height="180"
        fill="var(--background)"
      />

      {particles.map((particle, index) => (
        <circle
          key={index}
          cx={particle.x}
          cy={particle.y}
          r="1"
          fill={color}
          opacity="0.15"
        />
      ))}

      {/* Neural network illustration */}

      {type === "neural" && (
        <g>

          {[35, 70, 105, 140].map((y, i) => (
            <g key={i}>

              {[25, 57, 89, 121, 153].map(
                (target, j) => (
                  <g key={j}>

                    <line
                      x1="75"
                      y1={y}
                      x2="200"
                      y2={target}
                      stroke={color}
                      opacity="0.2"
                    />

                    <line
                      x1="200"
                      y1={target}
                      x2="325"
                      y2={y}
                      stroke={color}
                      opacity="0.2"
                    />

                  </g>
                )
              )}

              <circle
                cx="75"
                cy={y}
                r="6"
                fill={color}
              />

              <circle
                cx="325"
                cy={y}
                r="6"
                fill={color}
              />

            </g>
          ))}

          {[25, 57, 89, 121, 153].map((y) => (
            <circle
              key={y}
              cx="200"
              cy={y}
              r="7"
              fill="var(--background)"
              stroke={color}
              strokeWidth="2"
            />
          ))}

        </g>
      )}

      {/* Forecasting illustration */}

      {type === "forecast" && (
        <g>

          {[30, 60, 90, 120, 150].map((y) => (
            <line
              key={y}
              x1="20"
              y1={y}
              x2="380"
              y2={y}
              stroke="var(--border)"
              strokeDasharray="3 5"
            />
          ))}

          <path
            d="
              M 20 145
              L 50 120
              L 80 135
              L 110 90
              L 140 110
              L 170 65
              L 200 85
              L 230 45
              L 260 65
              L 290 30
            "
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          <path
            d="M 290 30 L 320 45 L 350 20 L 380 35"
            stroke={color}
            strokeWidth="2"
            strokeDasharray="5 5"
            fill="none"
          />

          <line
            x1="290"
            y1="15"
            x2="290"
            y2="165"
            stroke="var(--muted)"
            strokeDasharray="3 4"
            opacity="0.4"
          />

        </g>
      )}

      {/* Data engineering illustration */}

      {type === "pipeline" && (
        <g>

          {[20, 150, 280].map((x, index) => (
            <g key={x}>

              <rect
                x={x}
                y="55"
                width="100"
                height="70"
                rx="9"
                fill="var(--surface)"
                stroke={color}
              />

              <text
                x={x + 50}
                y="94"
                textAnchor="middle"
                fontFamily="var(--font-technical)"
                fontSize="11"
                fill="var(--foreground)"
              >
                {["SOURCE", "PROCESS", "WAREHOUSE"][index]}
              </text>

              {index < 2 && (
                <path
                  d={
                    `M ${x + 100} 90
                     H ${x + 130}
                     M ${x + 122} 85
                     L ${x + 130} 90
                     L ${x + 122} 95`
                  }
                  stroke={color}
                  fill="none"
                  strokeWidth="1.5"
                />
              )}

            </g>
          ))}

        </g>
      )}

      {/* Business intelligence illustration */}

      {type === "dashboard" && (
        <g>

          <rect
            x="15"
            y="15"
            width="370"
            height="150"
            rx="8"
            fill="none"
            stroke="var(--border)"
          />

          {chartValues.map((height, index) => (
            <rect
              key={index}
              x={30 + index * 22}
              y={145 - height}
              width="13"
              height={height}
              rx="2"
              fill={color}
              opacity={0.35 + index * 0.06}
            />
          ))}

          <circle
            cx="320"
            cy="65"
            r="32"
            stroke="var(--border)"
            strokeWidth="9"
            fill="none"
          />

          <circle
            cx="320"
            cy="65"
            r="32"
            stroke={color}
            strokeWidth="9"
            strokeDasharray="140 202"
            transform="rotate(-90 320 65)"
            fill="none"
          />

          {[65, 45, 75].map((width, index) => (
            <rect
              key={index}
              x="280"
              y={115 + index * 12}
              width={width}
              height="4"
              rx="2"
              fill={color}
              opacity="0.4"
            />
          ))}

        </g>
      )}

    </svg>
  );
}