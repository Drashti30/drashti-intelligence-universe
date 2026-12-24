/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   DM Mathematical Geometry Engine v1.0

   Normalized SVG coordinate generation
   ========================================================= */

export type Point2D = {
  x: number;
  y: number;
};

export type GeometryParticle = Point2D & {
  id: number;
  size: number;
  opacity: number;
};

export type ParticleFieldOptions = {
  count: number;
  centerX: number;
  centerY: number;
  spacing: number;
  highlightEvery?: number;
};

/* =========================================================
   01 — MATHEMATICAL CONSTANTS
   ========================================================= */

export const GOLDEN_ANGLE =
  Math.PI * (3 - Math.sqrt(5));

export const TAU = Math.PI * 2;

export const SVG_PRECISION = 4;

/* =========================================================
   02 — NUMERICAL NORMALIZATION
   ========================================================= */

export function normalizeCoordinate(
  value: number
): number {
  return Number(
    value.toFixed(SVG_PRECISION)
  );
}

/* =========================================================
   03 — VALUE CLAMPING
   ========================================================= */

export function clamp(
  value: number,
  minimum: number,
  maximum: number
): number {
  return Math.min(
    maximum,
    Math.max(minimum, value)
  );
}

/* =========================================================
   04 — DEGREES TO RADIANS
   ========================================================= */

export function degreesToRadians(
  degrees: number
): number {
  return degrees * (Math.PI / 180);
}

/* =========================================================
   05 — RADIANS TO DEGREES
   ========================================================= */

export function radiansToDegrees(
  radians: number
): number {
  return radians * (180 / Math.PI);
}

/* =========================================================
   06 — POLAR TO CARTESIAN COORDINATES
   ========================================================= */

export function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angle: number
): Point2D {
  return {
    x: normalizeCoordinate(
      centerX + Math.cos(angle) * radius
    ),

    y: normalizeCoordinate(
      centerY + Math.sin(angle) * radius
    ),
  };
}

/* =========================================================
   07 — RADIAL NODE POSITION
   ========================================================= */

export function radialPosition(
  index: number,
  total: number,
  radius: number,
  centerX: number,
  centerY: number,
  rotation: number = -Math.PI / 2
): Point2D {
  if (!Number.isInteger(total) || total <= 0) {
    throw new RangeError(
      "Total must be a positive integer."
    );
  }

  const angle =
    (index / total) * TAU + rotation;

  return polarToCartesian(
    centerX,
    centerY,
    radius,
    angle
  );
}

/* =========================================================
   08 — GOLDEN-ANGLE PARTICLE FIELD
   ========================================================= */

export function generateParticleField({
  count,
  centerX,
  centerY,
  spacing,
  highlightEvery = 11,
}: ParticleFieldOptions): GeometryParticle[] {
  if (
    !Number.isInteger(count) ||
    count < 0 ||
    !Number.isInteger(highlightEvery) ||
    highlightEvery <= 0 ||
    !Number.isFinite(spacing) ||
    spacing < 0 ||
    !Number.isFinite(centerX) ||
    !Number.isFinite(centerY)
  ) {
    throw new RangeError(
      "Invalid particle field configuration."
    );
  }

  return Array.from(
    { length: count },
    (_, index) => {
      const angle =
        index * GOLDEN_ANGLE;

      const radius =
        spacing * Math.sqrt(index);

      const position =
        polarToCartesian(
          centerX,
          centerY,
          radius,
          angle
        );

      const highlighted =
        index % highlightEvery === 0;

      return {
        id: index,

        ...position,

        size:
          highlighted ? 2.1 : 0.9,

        opacity:
          highlighted ? 0.8 : 0.25,
      };
    }
  );
}

/* =========================================================
   09 — EUCLIDEAN DISTANCE
   ========================================================= */

export function distance(
  first: Point2D,
  second: Point2D
): number {
  const dx =
    second.x - first.x;

  const dy =
    second.y - first.y;

  return Math.hypot(dx, dy);
}

/* =========================================================
   10 — LINEAR INTERPOLATION
   ========================================================= */

export function lerp(
  start: number,
  end: number,
  progress: number
): number {
  return start +
    (end - start) * progress;
}

/* =========================================================
   11 — POINT INTERPOLATION
   ========================================================= */

export function interpolatePoint(
  start: Point2D,
  end: Point2D,
  progress: number
): Point2D {
  return {
    x: normalizeCoordinate(
      lerp(start.x, end.x, progress)
    ),

    y: normalizeCoordinate(
      lerp(start.y, end.y, progress)
    ),
  };
}

/* =========================================================
   END — DM MATHEMATICAL GEOMETRY ENGINE
   ========================================================= */