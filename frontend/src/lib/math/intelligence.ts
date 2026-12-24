/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Computational Intelligence Engine
   Version: 1.0
   ========================================================= */

import {
  createRandomGenerator,
  generateStandardNormal,
} from "@/lib/math/statistics";


/* =========================================================
   01 — NUMERICAL UTILITIES
   ========================================================= */

export function roundNumber(
  value: number,
  digits = 6
): number {
  return Number(value.toFixed(digits));
}

export function average(
  values: readonly number[]
): number {
  return values.length
    ? values.reduce((sum, value) => sum + value, 0) /
        values.length
    : 0;
}

export function divide(
  numerator: number,
  denominator: number
): number {
  return denominator === 0
    ? 0
    : numerator / denominator;
}

export function sigmoid(value: number): number {
  const bounded = Math.max(-60, Math.min(60, value));

  return 1 / (1 + Math.exp(-bounded));
}

export function formatNumber(
  value: number,
  digits = 2
): string {
  return Number.isFinite(value)
    ? value.toFixed(digits)
    : "Unavailable";
}


/* =========================================================
   02 — MACHINE LEARNING
   ========================================================= */

export type BinaryLabel = 0 | 1;

export type ClassificationPoint = {
  id: number;
  x: number;
  y: number;
  label: BinaryLabel;
};

export type ClassificationDataset =
  | "linear"
  | "xor"
  | "circles";

export type ClassificationAlgorithm =
  | "logistic"
  | "knn";

export type ClassificationMetrics = {
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  truePositive: number;
  trueNegative: number;
  falsePositive: number;
  falseNegative: number;
};

export type LogisticModel = {
  weightX: number;
  weightY: number;
  bias: number;
  loss: number[];
};

export function generateClassificationDataset(
  size: number,
  noise: number,
  seed: number,
  dataset: ClassificationDataset
): ClassificationPoint[] {

  const random = createRandomGenerator(seed);

  return Array.from(
    { length: size },
    (_, id) => {

      const x = roundNumber(random() * 2 - 1);
      const y = roundNumber(random() * 2 - 1);

      const perturbation =
        generateStandardNormal(random) * noise;

      let score = 0;

      switch (dataset) {

        case "linear":
          score = x + y * 0.7;
          break;

        case "xor":
          score = x * y;
          break;

        case "circles":
          score = x * x + y * y - 0.45;
          break;

      }

      return {
        id,
        x,
        y,
        label: score + perturbation >= 0 ? 1 : 0,
      };

    }
  );

}

export function splitClassificationDataset(
  points: ClassificationPoint[],
  trainingRatio = 0.75
) {

  const boundary = Math.floor(
    points.length * trainingRatio
  );

  return {
    training: points.slice(0, boundary),
    testing: points.slice(boundary),
  };

}

export function trainLogisticRegression(
  points: ClassificationPoint[],
  epochs = 150,
  learningRate = 0.15
): LogisticModel {

  let weightX = 0;
  let weightY = 0;
  let bias = 0;

  const loss: number[] = [];

  if (points.length === 0) {
    return { weightX, weightY, bias, loss };
  }

  for (let epoch = 0; epoch < epochs; epoch++) {

    let gradientX = 0;
    let gradientY = 0;
    let gradientBias = 0;
    let totalLoss = 0;

    for (const point of points) {

      const probability = sigmoid(
        weightX * point.x +
        weightY * point.y +
        bias
      );

      const error = probability - point.label;

      gradientX += error * point.x;
      gradientY += error * point.y;
      gradientBias += error;

      const safeProbability = Math.max(
        1e-10,
        Math.min(1 - 1e-10, probability)
      );

      totalLoss += -(
        point.label * Math.log(safeProbability) +
        (1 - point.label) *
          Math.log(1 - safeProbability)
      );

    }

    weightX -= learningRate *
      gradientX / points.length;

    weightY -= learningRate *
      gradientY / points.length;

    bias -= learningRate *
      gradientBias / points.length;

    loss.push(
      roundNumber(totalLoss / points.length)
    );

  }

  return {
    weightX: roundNumber(weightX),
    weightY: roundNumber(weightY),
    bias: roundNumber(bias),
    loss,
  };

}

export function predictLogistic(
  model: LogisticModel,
  x: number,
  y: number
): number {

  return sigmoid(
    model.weightX * x +
    model.weightY * y +
    model.bias
  );

}

export function predictKNN(
  training: ClassificationPoint[],
  x: number,
  y: number,
  neighbors: number
): number {

  const nearest = training
    .map((point) => ({
      label: point.label,
      distance:
        (point.x - x) ** 2 +
        (point.y - y) ** 2,
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, Math.max(1, neighbors));

  return average(
    nearest.map((point) => point.label)
  );

}

export function evaluateClassifier(
  points: ClassificationPoint[],
  predictor: (x: number, y: number) => number
): ClassificationMetrics {

  let truePositive = 0;
  let trueNegative = 0;
  let falsePositive = 0;
  let falseNegative = 0;

  for (const point of points) {

    const predicted =
      predictor(point.x, point.y) >= 0.5
        ? 1
        : 0;

    if (predicted === 1 && point.label === 1) {
      truePositive++;
    } else if (
      predicted === 0 &&
      point.label === 0
    ) {
      trueNegative++;
    } else if (predicted === 1) {
      falsePositive++;
    } else {
      falseNegative++;
    }

  }

  const precision = divide(
    truePositive,
    truePositive + falsePositive
  );

  const recall = divide(
    truePositive,
    truePositive + falseNegative
  );

  return {

    accuracy: divide(
      truePositive + trueNegative,
      points.length
    ),

    precision,
    recall,

    f1: divide(
      2 * precision * recall,
      precision + recall
    ),

    truePositive,
    trueNegative,
    falsePositive,
    falseNegative,

  };

}


/* =========================================================
   03 — NATURAL LANGUAGE PROCESSING
   ========================================================= */

const positiveWords = new Set([
  "good", "great", "excellent", "amazing",
  "wonderful", "love", "happy", "helpful",
  "effective", "successful", "positive",
  "beautiful", "impressive", "enjoy",
  "improved", "reliable", "useful",
  "fantastic", "best", "efficient",
]);

const negativeWords = new Set([
  "bad", "poor", "terrible", "awful",
  "hate", "sad", "negative", "failure",
  "broken", "difficult", "disappointing",
  "unreliable", "slow", "worst",
  "ineffective", "frustrating", "problem",
  "horrible", "weak", "confusing",
]);

const stopWords = new Set([
  "a", "an", "the", "is", "are", "was",
  "were", "and", "or", "but", "of",
  "to", "in", "on", "at", "for", "with",
  "this", "that", "it", "as", "by",
  "from", "be", "has", "have", "had",
]);

export function tokenizeText(
  text: string
): string[] {

  return text
    .toLowerCase()
    .match(/[\p{L}\p{N}]+/gu) ?? [];

}

export function analyzeText(
  text: string,
  removeStopWords = true
) {

  const tokens = tokenizeText(text);

  const processed = removeStopWords
    ? tokens.filter((word) => !stopWords.has(word))
    : tokens;

  const frequencies = new Map<string, number>();

  for (const token of processed) {

    frequencies.set(
      token,
      (frequencies.get(token) ?? 0) + 1
    );

  }

  const keywords = [...frequencies.entries()]
    .map(([word, count]) => ({ word, count }))
    .sort(
      (a, b) =>
        b.count - a.count ||
        (a.word < b.word ? -1 : a.word > b.word ? 1 : 0)
    )
    .slice(0, 12);

  const positive = tokens.filter(
    (word) => positiveWords.has(word)
  ).length;

  const negative = tokens.filter(
    (word) => negativeWords.has(word)
  ).length;

  const sentimentScore = divide(
    positive - negative,
    positive + negative
  );

  return {

    tokens,

    processed,

    keywords,

    wordCount: tokens.length,

    uniqueWords: new Set(tokens).size,

    lexicalDiversity: divide(
      new Set(tokens).size,
      tokens.length
    ),

    positive,

    negative,

    sentimentScore,

    sentiment:
      sentimentScore > 0
        ? "Positive"
        : sentimentScore < 0
          ? "Negative"
          : "Neutral / undetermined",

  };

}


/* =========================================================
   04 — NEURAL INTELLIGENCE
   ========================================================= */

export type ActivationFunction =
  | "relu"
  | "sigmoid"
  | "tanh";

export function activate(
  value: number,
  activation: ActivationFunction
): number {

  switch (activation) {

    case "relu":
      return Math.max(0, value);

    case "sigmoid":
      return sigmoid(value);

    case "tanh":
      return Math.tanh(value);

  }

}

export function forwardNeuralNetwork(
  inputX: number,
  inputY: number,
  weight: number,
  bias: number,
  activation: ActivationFunction
) {

  const hiddenInputs = [

    inputX * weight +
    inputY * 0.4 + bias,

    inputX * -0.6 +
    inputY * weight - bias,

    inputX * 0.8 -
    inputY * 0.7 + bias,

  ];

  const hidden = hiddenInputs.map(
    (value) => activate(value, activation)
  );

  const output = sigmoid(
    hidden[0] * 0.9 +
    hidden[1] * -0.7 +
    hidden[2] * 0.6 +
    bias
  );

  return {
    hiddenInputs,
    hidden,
    output,
  };

}


/* =========================================================
   05 — FORECASTING & TIME SERIES
   ========================================================= */

export type ForecastMethod =
  | "moving-average"
  | "exponential-smoothing";

export function generateTimeSeries(
  length: number,
  trend: number,
  seasonality: number,
  noise: number,
  seed: number
): number[] {

  const random = createRandomGenerator(seed);

  return Array.from(
    { length },
    (_, index) => roundNumber(

      50 +
      trend * index +

      seasonality *
        Math.sin(index * Math.PI / 6) +

      generateStandardNormal(random) * noise

    )
  );

}

export function forecastTimeSeries(
  values: number[],
  horizon: number,
  method: ForecastMethod,
  windowSize: number,
  alpha: number
): number[] {

  if (!values.length) {
    return [];
  }

  if (method === "moving-average") {

    const history = [...values];

    const forecast: number[] = [];

    for (let index = 0; index < horizon; index++) {

      const next = average(
        history.slice(-Math.max(1, windowSize))
      );

      forecast.push(roundNumber(next));

      history.push(next);

    }

    return forecast;

  }

  let level = values[0];

  for (let index = 1; index < values.length; index++) {

    level =
      alpha * values[index] +
      (1 - alpha) * level;

  }

  return Array.from(
    { length: horizon },
    () => roundNumber(level)
  );

}

export function evaluateForecast(
  observed: number[],
  predicted: number[]
) {

  const count = Math.min(
    observed.length,
    predicted.length
  );

  const errors = Array.from(
    { length: count },
    (_, index) =>
      observed[index] - predicted[index]
  );

  return {

    mae: average(
      errors.map((error) => Math.abs(error))
    ),

    rmse: Math.sqrt(
      average(
        errors.map((error) => error ** 2)
      )
    ),

  };

}


/* =========================================================
   06 — EXPERIMENTATION & STATISTICAL INFERENCE

   Normal approximation for a two-proportion z-test.
   ========================================================= */

function normalCDF(value: number): number {

  const sign = value < 0 ? -1 : 1;

  const x = Math.abs(value) / Math.sqrt(2);

  const t = 1 / (1 + 0.3275911 * x);

  const erf = sign * (

    1 -
    (
      (
        (
          (
            1.061405429 * t -
            1.453152027
          ) * t +
          1.421413741
        ) * t -
        0.284496736
      ) * t +
      0.254829592
    ) * t *
    Math.exp(-x * x)

  );

  return (1 + erf) / 2;

}

export function evaluateABTest(
  visitorsA: number,
  conversionsA: number,
  visitorsB: number,
  conversionsB: number
) {

  if (
    visitorsA <= 0 ||
    visitorsB <= 0 ||
    conversionsA < 0 ||
    conversionsB < 0 ||
    conversionsA > visitorsA ||
    conversionsB > visitorsB
  ) {
    throw new RangeError(
      "Invalid experiment counts."
    );
  }

  const rateA = conversionsA / visitorsA;
  const rateB = conversionsB / visitorsB;

  const difference = rateB - rateA;

  const pooledRate =
    (conversionsA + conversionsB) /
    (visitorsA + visitorsB);

  const pooledError = Math.sqrt(

    pooledRate *
    (1 - pooledRate) *
    (1 / visitorsA + 1 / visitorsB)

  );

  const z = divide(difference, pooledError);

  const pValue = pooledError === 0
    ? 1
    : Math.max(
        0,
        Math.min(
          1,
          2 * (1 - normalCDF(Math.abs(z)))
        )
      );

  const standardError = Math.sqrt(

    rateA * (1 - rateA) / visitorsA +

    rateB * (1 - rateB) / visitorsB

  );

  const approximationValid = [

    visitorsA * pooledRate,
    visitorsA * (1 - pooledRate),

    visitorsB * pooledRate,
    visitorsB * (1 - pooledRate),

  ].every((count) => count >= 10);

  return {

    rateA,
    rateB,
    difference,

    relativeLift:
      rateA === 0
        ? null
        : difference / rateA,

    z,
    pValue,

    lower: difference - 1.96 * standardError,

    upper: difference + 1.96 * standardError,

    approximationValid,

    significant:
      approximationValid && pValue < 0.05,

  };

}


/* =========================================================
   07 — DATA ENGINEERING & QUALITY
   ========================================================= */

export type DataRecord = {
  id: string;
  category: string;
  value: number | null;
};

export const exampleRecords: DataRecord[] = [

  { id: "R001", category: "North", value: 48 },
  { id: "R002", category: "South", value: 52 },
  { id: "R003", category: "North", value: null },
  { id: "R004", category: "West", value: 46 },
  { id: "R005", category: "South", value: 55 },
  { id: "R005", category: "South", value: 55 },
  { id: "R006", category: "West", value: 49 },
  { id: "R007", category: "North", value: 500 },
  { id: "R008", category: "South", value: null },
  { id: "R009", category: "West", value: 51 },
  { id: "R010", category: "North", value: 47 },
  { id: "R011", category: "South", value: 53 },
  { id: "R012", category: "West", value: 50 },

];

export function inspectDataQuality(
  records: DataRecord[]
) {

  const seen = new Set<string>();

  let duplicates = 0;

  for (const record of records) {

    if (seen.has(record.id)) {
      duplicates++;
    }

    seen.add(record.id);

  }

  const missing = records.filter(
    (record) => record.value === null
  ).length;

  const outliers = records.filter(
    (record) =>
      record.value !== null &&
      (record.value < 0 || record.value > 100)
  ).length;

  return {

    records: records.length,

    missing,

    duplicates,

    outliers,

    completeness: divide(
      records.length - missing,
      records.length
    ),

  };

}

export function cleanDataset(
  records: DataRecord[],
  removeDuplicates: boolean,
  fillMissing: boolean,
  removeOutliers: boolean
): DataRecord[] {

  let result = records.map(
    (record) => ({ ...record })
  );

  if (removeDuplicates) {

    const seen = new Set<string>();

    result = result.filter((record) => {

      if (seen.has(record.id)) {
        return false;
      }

      seen.add(record.id);

      return true;

    });

  }

  if (removeOutliers) {

    result = result.filter(
      (record) =>
        record.value === null ||
        (record.value >= 0 && record.value <= 100)
    );

  }

  if (fillMissing) {

    const values = result.flatMap(
      (record) =>
        record.value === null
          ? []
          : [record.value]
    ).sort((a, b) => a - b);

    if (values.length) {

      const middle = (values.length - 1) / 2;

      const median = (

        values[Math.floor(middle)] +
        values[Math.ceil(middle)]

      ) / 2;

      result = result.map((record) => ({

        ...record,

        value: record.value ?? median,

      }));

    }

  }

  return result;

}


/* =========================================================
   08 — LANGUAGE MODEL EVALUATION

   Lexical overlap and manually supplied rubric scores.
   These are not automated LLM judgments.
   ========================================================= */

export function evaluateTextOverlap(
  reference: string,
  candidate: string
) {

  const referenceTokens = tokenizeText(reference);

  const candidateTokens = tokenizeText(candidate);

  const counts = new Map<string, number>();

  for (const token of referenceTokens) {

    counts.set(
      token,
      (counts.get(token) ?? 0) + 1
    );

  }

  let overlap = 0;

  for (const token of candidateTokens) {

    const available = counts.get(token) ?? 0;

    if (available > 0) {

      overlap++;

      counts.set(token, available - 1);

    }

  }

  const precision = divide(
    overlap,
    candidateTokens.length
  );

  const recall = divide(
    overlap,
    referenceTokens.length
  );

  return {

    precision,
    recall,

    f1: divide(
      2 * precision * recall,
      precision + recall
    ),

    overlap,

    referenceLength: referenceTokens.length,

    candidateLength: candidateTokens.length,

  };

}

export function weightedRubricScore(
  scores: number[],
  weights: number[]
): number {

  const totalWeight = weights.reduce(
    (sum, weight) => sum + weight,
    0
  );

  return divide(

    scores.reduce(
      (sum, score, index) =>
        sum + score * (weights[index] ?? 0),
      0
    ),

    totalWeight

  );

}


/* =========================================================
   END — COMPUTATIONAL INTELLIGENCE ENGINE
   ========================================================= */