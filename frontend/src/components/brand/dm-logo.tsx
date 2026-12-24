/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Original Brand Identity Component v1.0

   Understand. Analyze. Activate.
   ========================================================= */

/* 01 — COMPONENT PROPERTIES */

type DMLogoProps = {
  size?: number;
  animated?: boolean;
  showWordmark?: boolean;
  className?: string;
};

/* 02 — ORIGINAL DM BRAND COMPONENT */

export default function DMLogo({
  size = 56,
  animated = true,
  showWordmark = true,
  className = "",
}: DMLogoProps) {
  return (
    <span className={`dm-brand ${className}`}>

      {/* Signature intelligence symbol */}

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 200 200"
        className="dm-brand-symbol"
        role={showWordmark ? undefined : "img"}
        aria-label={
          showWordmark ? undefined : "Drashti Mehta"
        }
        aria-hidden={showWordmark ? true : undefined}
        focusable="false"
      >

        {/* Outer intelligence boundary */}

        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="0.8"
          opacity="0.5"
        />

        {/* Bandhani-inspired data ring */}

        <circle
          cx="100"
          cy="100"
          r="78"
          fill="none"
          stroke="var(--accent-secondary)"
          strokeWidth="0.8"
          strokeDasharray="2 7"
          opacity="0.5"
        />

        {/* Interconnected intelligence orbits */}

        <g
          className={
            animated ? "dm-brand-orbits" : undefined
          }
        >
          <g
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.4"
          >
            <ellipse
              cx="100"
              cy="100"
              rx="90"
              ry="35"
              transform="rotate(-45 100 100)"
            />

            <ellipse
              cx="100"
              cy="100"
              rx="90"
              ry="35"
              transform="rotate(45 100 100)"
            />
          </g>

          {/* Signature intelligence nodes */}

          <circle
            cx="163.64"
            cy="36.36"
            r="5"
            fill="var(--accent)"
          />

          <circle
            cx="36.36"
            cy="163.64"
            r="4"
            fill="var(--accent-secondary)"
          />

          <circle
            cx="163.64"
            cy="163.64"
            r="3.5"
            fill="var(--dm-jade)"
          />
        </g>

        {/* Central intelligence core */}

        <circle
          cx="100"
          cy="100"
          r="49"
          fill="var(--background)"
        />

        {/* Original DM monogram */}

        <text
          x="100"
          y="118"
          textAnchor="middle"
          fontFamily="var(--font-editorial)"
          fontSize="56"
          fontWeight="400"
          letterSpacing="-4"
          fill="var(--foreground)"
        >
          dm.
        </text>

      </svg>

      {/* Professional wordmark */}

      {showWordmark && (
        <span className="dm-brand-wordmark">

          <span className="dm-brand-name">
            Drashti Mehta
          </span>

          <span className="dm-brand-tagline">
            The Intelligence Universe
          </span>

        </span>
      )}

    </span>
  );
}

/* =========================================================
   END — DM BRAND IDENTITY COMPONENT
   ========================================================= */