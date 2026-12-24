/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Statistical Computation Engine
   Version: 1.0
   ========================================================= */

export type DistributionType =
  | "normal"
  | "uniform"
  | "exponential";

export type SamplingParameters = {
  distribution: DistributionType;
  sampleSize: number;
  mean: number;
  standardDeviation: number;
  seed: number;
};

export type DescriptiveStatistics = {
  count: number;
  mean: number;
  median: number;
  variance: number;
  standardDeviation: number;
  standardError: number;
  minimum: number;
  maximum: number;
  range: number;
  firstQuartile: number;
  thirdQuartile: number;
  interquartileRange: number;
};

export type HistogramBin = {
  index: number;
  lower: number;
  upper: number;
  count: number;
  proportion: number;
};


/* =========================================================
   01 — SEEDED RANDOM NUMBER GENERATOR

   Deterministic linear congruential generator.
   Intended for educational simulations, not cryptography.
   ========================================================= */

export function createRandomGenerator(
  seed: number
): () => number {

  let state = seed >>> 0;

  return () => {

    state =
      (
        Math.imul(1664525, state) +
        1013904223
      ) >>> 0;

    return (state + 0.5) / 4294967296;

  };

}


/* =========================================================
   02 — NORMAL DISTRIBUTION

   Box-Muller transformation.
   Generates a standard normal random variable.
   ========================================================= */

export function generateStandardNormal(
  random: () => number
): number {

  const u1 = Math.max(
    Number.EPSILON,
    random()
  );

  const u2 = random();

  return (
    Math.sqrt(-2 * Math.log(u1)) *
    Math.cos(2 * Math.PI * u2)
  );

}


/* =========================================================
   03 — STANDARDIZED RANDOM DISTRIBUTIONS

   Each distribution is standardized to theoretical
   mean 0 and standard deviation 1.
   ========================================================= */

function generateStandardizedValue(
  distribution: DistributionType,
  random: () => number
): number {

  switch (distribution) {

    case "normal":

      return generateStandardNormal(random);

    case "uniform":

      return (
        (random() - 0.5) *
        Math.sqrt(12)
      );

    case "exponential":

      return (
        -Math.log(
          Math.max(Number.EPSILON, random())
        ) - 1
      );

    default:

      throw new Error("Unsupported distribution.");

  }

}


/* =========================================================
   04 — GENERATE SAMPLE
   ========================================================= */

export function generateSample({
  distribution,
  sampleSize,
  mean,
  standardDeviation,
  seed,
}: SamplingParameters): number[] {

  if (
    !Number.isInteger(sampleSize) ||
    sampleSize < 2 ||
    sampleSize > 100000
  ) {
    throw new RangeError(
      "Sample size must be between 2 and 100,000."
    );
  }

  if (
    !Number.isFinite(mean) ||
    !Number.isFinite(standardDeviation) ||
    standardDeviation <= 0 ||
    !Number.isFinite(seed)
  ) {
    throw new RangeError(
      "Sampling parameters must be finite, with positive standard deviation."
    );
  }

  const random = createRandomGenerator(seed);

  return Array.from(
    { length: sampleSize },
    () => {

      const standardizedValue =
        generateStandardizedValue(
          distribution,
          random
        );

      const observation =
        mean +
        standardDeviation *
        standardizedValue;

      return Number(
        observation.toFixed(8)
      );

    }
  );

}


/* =========================================================
   05 — ARITHMETIC MEAN
   ========================================================= */

export function calculateMean(
  values: readonly number[]
): number {

  if (values.length === 0) {

    throw new RangeError(
      "At least one value is required."
    );

  }

  return (
    values.reduce(
      (total, value) => total + value,
      0
    ) / values.length
  );

}


/* =========================================================
   06 — QUANTILES

   Linear interpolation between sorted observations.
   ========================================================= */

export function calculateQuantile(
  sortedValues: readonly number[],
  probability: number
): number {

  if (sortedValues.length === 0) {

    throw new RangeError(
      "Cannot calculate a quantile from an empty sample."
    );

  }

  if (
    !Number.isFinite(probability) ||
    probability < 0 ||
    probability > 1
  ) {

    throw new RangeError(
      "Probability must be between zero and one."
    );

  }

  const position =
    (sortedValues.length - 1) *
    probability;

  const lowerIndex =
    Math.floor(position);

  const upperIndex =
    Math.ceil(position);

  const fraction =
    position - lowerIndex;

  return (
    sortedValues[lowerIndex] +
    fraction *
      (
        sortedValues[upperIndex] -
        sortedValues[lowerIndex]
      )
  );

}


/* =========================================================
   07 — DESCRIPTIVE STATISTICS

   Sample variance uses Bessel's correction: n - 1.
   ========================================================= */

export function calculateStatistics(
  values: readonly number[]
): DescriptiveStatistics {

  if (
    values.length < 2 ||
    values.some(
      (value) => !Number.isFinite(value)
    )
  ) {

    throw new RangeError(
      "At least two finite observations are required."
    );

  }

  const count = values.length;

  const sorted = [...values].sort(
    (a, b) => a - b
  );

  const mean = calculateMean(values);

  const variance =
    values.reduce(
      (total, value) =>
        total + (value - mean) ** 2,
      0
    ) / (count - 1);

  const standardDeviation =
    Math.sqrt(variance);

  const firstQuartile =
    calculateQuantile(sorted, 0.25);

  const thirdQuartile =
    calculateQuantile(sorted, 0.75);

  const minimum = sorted[0];

  const maximum = sorted[count - 1];

  return {

    count,

    mean,

    median:
      calculateQuantile(sorted, 0.5),

    variance,

    standardDeviation,

    standardError:
      standardDeviation / Math.sqrt(count),

    minimum,

    maximum,

    range: maximum - minimum,

    firstQuartile,

    thirdQuartile,

    interquartileRange:
      thirdQuartile - firstQuartile,

  };

}


/* =========================================================
   08 — HISTOGRAM COMPUTATION
   ========================================================= */

export function createHistogram(
  values: readonly number[],
  numberOfBins = 20
): HistogramBin[] {

  if (values.length === 0) {
    return [];
  }

  if (
    !Number.isInteger(numberOfBins) ||
    numberOfBins < 1 ||
    numberOfBins > 200
  ) {

    throw new RangeError(
      "Histogram bin count must be between 1 and 200."
    );

  }

  if (
    values.some(
      (value) => !Number.isFinite(value)
    )
  ) {

    throw new RangeError(
      "Histogram values must be finite."
    );

  }

  let minimum = Infinity;

  let maximum = -Infinity;

  for (const value of values) {

    minimum = Math.min(minimum, value);

    maximum = Math.max(maximum, value);

  }

  if (minimum === maximum) {

    minimum -= 0.5;

    maximum += 0.5;

  }

  const binWidth =
    (maximum - minimum) /
    numberOfBins;

  const bins: HistogramBin[] =
    Array.from(
      { length: numberOfBins },
      (_, index) => ({

        index,

        lower:
          minimum + index * binWidth,

        upper:
          minimum + (index + 1) * binWidth,

        count: 0,

        proportion: 0,

      })
    );

  for (const value of values) {

    const index = Math.min(
      numberOfBins - 1,
      Math.max(
        0,
        Math.floor(
          (value - minimum) / binWidth
        )
      )
    );

    bins[index].count += 1;

  }

  return bins.map((bin) => ({

    ...bin,

    proportion:
      bin.count / values.length,

  }));

}


/* =========================================================
   09 — DISPLAY FORMATTING
   ========================================================= */

/* =========================================================
   09 — DETERMINISTIC DISPLAY FORMATTING
   ========================================================= */

export function formatStatistic(
  value: number,
  digits = 2
): string {

  if (!Number.isFinite(value)) {
    return "—";
  }

  const normalizedValue =
    Object.is(value, -0) ? 0 : value;

  return normalizedValue.toFixed(digits);

}


/* =========================================================
   END — STATISTICAL COMPUTATION ENGINE
   ========================================================= */