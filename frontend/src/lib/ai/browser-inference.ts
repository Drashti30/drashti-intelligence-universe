"use client";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Browser-Based Machine Learning Engine
   Version: 1.0

   Transformers.js
   WebAssembly inference
   On-demand model loading
   No paid API dependencies
   ========================================================= */

export type ModelProgress = {
  status: string;
  message: string;
  progress?: number;
};

export type ProgressCallback = (
  progress: ModelProgress
) => void;

export type SentimentResult = {
  label: string;
  score: number;
  model: string;
  latency: number;
};

export type SimilarityResult = {
  similarity: number;
  dimensions: number;
  model: string;
  latency: number;
};

export type QuestionAnswerResult = {
  answer: string;
  score: number;
  model: string;
  latency: number;
};

export const browserModels = {
  sentiment: {
    id: "Xenova/distilbert-base-uncased-finetuned-sst-2-english",
    name: "DistilBERT SST-2",
  },

  embeddings: {
    id: "Xenova/all-MiniLM-L6-v2",
    name: "MiniLM-L6-v2",
  },

  questionAnswering: {
    id: "Xenova/distilbert-base-cased-distilled-squad",
    name: "DistilBERT SQuAD",
  },
} as const;


/* =========================================================
   MODEL LOADING PROGRESS
   ========================================================= */

function reportProgress(
  callback: ProgressCallback | undefined,
  value: unknown
) {
  if (!callback || !value || typeof value !== "object") {
    return;
  }

  const event = value as Record<string, unknown>;

  callback({
    status:
      typeof event.status === "string"
        ? event.status
        : "loading",

    message:
      typeof event.file === "string"
        ? `Preparing ${event.file}`
        : "Preparing pretrained model",

    progress:
      typeof event.progress === "number"
        ? event.progress
        : undefined,
  });
}


/* =========================================================
   LAZY MODEL INITIALIZATION
   ========================================================= */

async function createSentimentPipeline(
  callback?: ProgressCallback
) {
  const { pipeline } = await import(
    "@huggingface/transformers"
  );

  return pipeline(
    "sentiment-analysis",
    browserModels.sentiment.id,
    {
      device: "wasm",
      dtype: "q8",
      progress_callback: (event) =>
        reportProgress(callback, event),
    }
  );
}

async function createEmbeddingPipeline(
  callback?: ProgressCallback
) {
  const { pipeline } = await import(
    "@huggingface/transformers"
  );

  return pipeline(
    "feature-extraction",
    browserModels.embeddings.id,
    {
      device: "wasm",
      dtype: "q8",
      progress_callback: (event) =>
        reportProgress(callback, event),
    }
  );
}

async function createQuestionAnsweringPipeline(
  callback?: ProgressCallback
) {
  const { pipeline } = await import(
    "@huggingface/transformers"
  );

  return pipeline(
    "question-answering",
    browserModels.questionAnswering.id,
    {
      device: "wasm",
      dtype: "q8",
      progress_callback: (event) =>
        reportProgress(callback, event),
    }
  );
}


/* =========================================================
   MODEL CACHE
   ========================================================= */

let sentimentPromise:
  ReturnType<typeof createSentimentPipeline> | null = null;

let embeddingPromise:
  ReturnType<typeof createEmbeddingPipeline> | null = null;

let questionAnsweringPromise:
  ReturnType<typeof createQuestionAnsweringPipeline> | null = null;


/* =========================================================
   SENTIMENT CLASSIFICATION
   ========================================================= */

export async function analyzeSentiment(
  text: string,
  callback?: ProgressCallback
): Promise<SentimentResult> {
  const input = text.trim().slice(0, 2000);

  if (!input) {
    throw new Error("Please provide text for analysis.");
  }

  if (!sentimentPromise) {
    sentimentPromise = createSentimentPipeline(callback)
      .catch((error: unknown) => {
        sentimentPromise = null;
        throw error;
      });
  }

  const classifier = await sentimentPromise;

  callback?.({
    status: "inference",
    message: "Running sentiment classification",
  });

  const start = performance.now();

  const output = await classifier(input, {
    top_k: 1,
  });

  const result = output[0];

  if (!result) {
    throw new Error("The model returned no prediction.");
  }

  return {
    label: result.label,
    score: result.score,
    model: browserModels.sentiment.name,
    latency: performance.now() - start,
  };
}


/* =========================================================
   SEMANTIC EMBEDDINGS
   ========================================================= */

export async function generateEmbedding(
  text: string,
  callback?: ProgressCallback
): Promise<number[]> {
  const input = text.trim().slice(0, 4000);

  if (!input) {
    throw new Error("Please provide text to embed.");
  }

  if (!embeddingPromise) {
    embeddingPromise = createEmbeddingPipeline(callback)
      .catch((error: unknown) => {
        embeddingPromise = null;
        throw error;
      });
  }

  const extractor = await embeddingPromise;

  callback?.({
    status: "inference",
    message: "Generating semantic representation",
  });

  const output = await extractor(input, {
    pooling: "mean",
    normalize: true,
  });

  return Array.from(output.data, Number);
}


/* =========================================================
   COSINE SIMILARITY
   ========================================================= */

export function cosineSimilarity(
  first: readonly number[],
  second: readonly number[]
): number {
  if (
    first.length === 0 ||
    first.length !== second.length
  ) {
    throw new Error("Embedding dimensions do not match.");
  }

  let dotProduct = 0;
  let firstNorm = 0;
  let secondNorm = 0;

  for (let index = 0; index < first.length; index++) {
    dotProduct += first[index] * second[index];

    firstNorm += first[index] ** 2;

    secondNorm += second[index] ** 2;
  }

  const denominator =
    Math.sqrt(firstNorm) * Math.sqrt(secondNorm);

  if (denominator === 0) {
    return 0;
  }

  return Math.max(
    -1,
    Math.min(1, dotProduct / denominator)
  );
}


/* =========================================================
   SEMANTIC SIMILARITY ANALYSIS
   ========================================================= */

export async function compareSemanticMeaning(
  firstText: string,
  secondText: string,
  callback?: ProgressCallback
): Promise<SimilarityResult> {
  if (!firstText.trim() || !secondText.trim()) {
    throw new Error("Both text inputs are required.");
  }

  if (!embeddingPromise) {
    embeddingPromise = createEmbeddingPipeline(callback)
      .catch((error: unknown) => {
        embeddingPromise = null;
        throw error;
      });
  }

  await embeddingPromise;

  const start = performance.now();

  const first = await generateEmbedding(
    firstText,
    callback
  );

  const second = await generateEmbedding(
    secondText,
    callback
  );

  return {
    similarity: cosineSimilarity(first, second),
    dimensions: first.length,
    model: browserModels.embeddings.name,
    latency: performance.now() - start,
  };
}


/* =========================================================
   EXTRACTIVE QUESTION ANSWERING
   ========================================================= */

export async function answerFromContext(
  question: string,
  context: string,
  callback?: ProgressCallback
): Promise<QuestionAnswerResult> {
  if (!question.trim() || !context.trim()) {
    throw new Error("Question and context are required.");
  }

  if (!questionAnsweringPromise) {
    questionAnsweringPromise =
      createQuestionAnsweringPipeline(callback)
        .catch((error: unknown) => {
          questionAnsweringPromise = null;
          throw error;
        });
  }

  const model = await questionAnsweringPromise;

  callback?.({
    status: "inference",
    message: "Extracting an answer from context",
  });

  const start = performance.now();

  const output = await model(
    question.trim().slice(0, 500),
    context.trim().slice(0, 6000)
  );

  const result = Array.isArray(output)
    ? output[0]
    : output;

  if (!result) {
    throw new Error("No answer was returned.");
  }

  return {
    answer: result.answer,
    score: result.score,
    model: browserModels.questionAnswering.name,
    latency: performance.now() - start,
  };
}


/* =========================================================
   RESOURCE RELEASE

   Call only when no inference operation is active.
   Cached downloaded model files may remain in browser storage.
   ========================================================= */

export async function releaseBrowserModels() {
  const pending = [
    sentimentPromise,
    embeddingPromise,
    questionAnsweringPromise,
  ];

  sentimentPromise = null;
  embeddingPromise = null;
  questionAnsweringPromise = null;

  for (const promise of pending) {
    if (!promise) continue;

    try {
      const model = await promise;
      await model.dispose();
    } catch {
      // Failed or unavailable model.
    }
  }
}