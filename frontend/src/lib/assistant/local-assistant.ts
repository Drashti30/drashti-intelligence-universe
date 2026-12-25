"use client";

import {
  retrieveKnowledge,
  createKnowledgeResponse,
  getSources,
  type AssistantResponse,
} from "./knowledge-base";

import {
  createConversationResponse,
} from "./conversation";

import type {
  LocalModel,
} from "@/lib/ai/local-language-model";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Free Local Portfolio Assistant
   Version: 1.0

   Natural conversation.
   Hybrid semantic retrieval.
   On-device language generation.
   Source-grounded fallback.
   ========================================================= */

export type AssistantProgress = {

  message: string;

  progress?: number;

};

type AssistantProgressCallback = (
  event: AssistantProgress
) => void;


/* =========================================================
   01 — DISCOVER COMPATIBLE MODELS
   ========================================================= */

export async function discoverAssistantModels():
  Promise<LocalModel[]> {

  const library = await import(
    "@/lib/ai/local-language-model"
  );

  if (!library.supportsWebGPU()) {

    throw new Error(
      "Local conversational AI requires WebGPU. " +
      "You can continue using instant portfolio search."
    );

  }

  return library.getAvailableLocalModels();

}


/* =========================================================
   02 — PREPARE FREE LOCAL AI
   ========================================================= */

export async function prepareLocalAssistant(
  modelId: string,
  callback?: AssistantProgressCallback
): Promise<void> {

  const library = await import(
    "@/lib/ai/local-language-model"
  );

  await library.loadLocalModel(

    modelId,

    (event) => {

      callback?.({

        message: event.message,

        progress: event.progress * 100,

      });

    }

  );

}


/* =========================================================
   03 — ANSWER PORTFOLIO QUESTIONS
   ========================================================= */

export async function answerPortfolioQuestion(

  question: string,

  options: {

    semantic?: boolean;

    generative?: boolean;

    previousQuestion?: string;

    onProgress?: AssistantProgressCallback;

  } = {}

): Promise<AssistantResponse> {

  const text = question.trim();

  const conversationalResponse =
    createConversationResponse(text);

  if (conversationalResponse) {

    return conversationalResponse;

  }

  const previous =
    options.previousQuestion?.trim() ?? "";

  const retrievalQuery =

    previous && text.split(/\s+/).length <= 7

      ? `${previous} ${text}`

      : text;


  /* Initial lexical retrieval */

  let documents =
    retrieveKnowledge(retrievalQuery, 5);


  /* Optional semantic retrieval */

  if (options.semantic) {

    try {

      options.onProgress?.({

        message:
          "Searching portfolio knowledge by meaning...",

      });

      const semantic = await import(
        "./semantic-retrieval"
      );

      const matches =
        await semantic.retrieveSemanticKnowledge(

          retrievalQuery,

          5,

          (event) => {

            options.onProgress?.({

              message: event.message,

              progress: event.progress,

            });

          }

        );

      if (matches.length) {

        documents = matches.map(
          (match) => match.document
        );

      }

    } catch {

      options.onProgress?.({

        message:
          "Semantic search unavailable. Using instant search.",

      });

    }

  }


  /* No unsupported factual generation */

  if (!documents.length) {

    return createKnowledgeResponse([]);

  }


  /* Instant retrieval mode */

  if (!options.generative) {

    return createKnowledgeResponse(documents);

  }


  /* Local language generation */

  try {

    const library = await import(
      "@/lib/ai/local-language-model"
    );

    if (!library.getLoadedModelId()) {

      return createKnowledgeResponse(documents);

    }

    const semantic = await import(
      "./semantic-retrieval"
    );

    const selected = documents.slice(0, 3);

    const evidence =
      semantic.createEvidenceContext(selected);

    options.onProgress?.({

      message:
        "Generating a response on your device...",

    });

    const result =
      await library.generatePortfolioAnswer(

        retrievalQuery,

        evidence

      );

    return {

      answer: result.text,

      sources: getSources(selected),

      mode: "ai",

    };

  } catch {

    return createKnowledgeResponse(documents);

  }

}