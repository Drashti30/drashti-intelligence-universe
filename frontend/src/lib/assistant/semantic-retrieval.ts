"use client";

import {
  knowledgeBase,
  retrieveKnowledge,
  type KnowledgeDocument,
} from "./knowledge-base";

import {
  generateEmbedding,
  cosineSimilarity,
  type ProgressCallback,
} from "@/lib/ai/browser-inference";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Hybrid Semantic Knowledge Retrieval
   Version: 1.0

   MiniLM embeddings.
   Lexical retrieval.
   Semantic ranking.
   Public portfolio evidence.
   ========================================================= */

type IndexedDocument = {
  document: KnowledgeDocument;
  embedding: number[];
};

export type SemanticMatch = {
  document: KnowledgeDocument;
  similarity: number;
  relevance: number;
};

let documentIndex: IndexedDocument[] | null = null;

let indexingPromise:
  Promise<IndexedDocument[]> | null = null;


/* =========================================================
   01 — DOCUMENT REPRESENTATION
   ========================================================= */

function createDocumentText(
  document: KnowledgeDocument
): string {

  return [
    document.title,
    document.category,
    document.keywords.join(", "),
    document.content.slice(0, 1200),
  ].join("\n");

}


/* =========================================================
   02 — SEMANTIC INDEX
   ========================================================= */

export async function buildSemanticIndex(
  callback?: ProgressCallback
): Promise<IndexedDocument[]> {

  if (documentIndex) {
    return documentIndex;
  }

  if (indexingPromise) {
    return indexingPromise;
  }

  indexingPromise = (async () => {

    const index: IndexedDocument[] = [];

    for (
      let position = 0;
      position < knowledgeBase.length;
      position++
    ) {

      const document = knowledgeBase[position];

      const embedding = await generateEmbedding(
        createDocumentText(document),
        callback
      );

      index.push({
        document,
        embedding,
      });

      callback?.({
        status: "indexing",

        message:
          `Indexing portfolio knowledge: ` +
          `${position + 1}/${knowledgeBase.length}`,

        progress:
          ((position + 1) / knowledgeBase.length)
          * 100,
      });

    }

    documentIndex = index;

    return index;

  })();

  try {

    return await indexingPromise;

  } finally {

    indexingPromise = null;

  }

}


/* =========================================================
   03 — HYBRID SEMANTIC SEARCH
   ========================================================= */

export async function retrieveSemanticKnowledge(
  query: string,
  limit = 4,
  callback?: ProgressCallback
): Promise<SemanticMatch[]> {

  const text = query.trim();

  if (!text) {
    return [];
  }

  const index = await buildSemanticIndex(callback);

  const queryEmbedding = await generateEmbedding(
    text,
    callback
  );

  const lexicalMatches = retrieveKnowledge(
    text,
    8
  );

  const lexicalRanks = new Map(
    lexicalMatches.map((document, position) => [
      document.id,
      position,
    ])
  );

  return index

    .map((entry) => {

      const similarity = cosineSimilarity(
        queryEmbedding,
        entry.embedding
      );

      const lexicalRank = lexicalRanks.get(
        entry.document.id
      );

      const lexicalBoost =
        lexicalRank !== undefined
          ? 0.15 / (1 + lexicalRank)
          : 0;

      return {

        document: entry.document,

        similarity,

        relevance:
          similarity + lexicalBoost,

      };

    })

    .filter((entry) =>

      entry.similarity >= 0.35 ||

      lexicalRanks.has(entry.document.id)

    )

    .sort(
      (first, second) =>
        second.relevance - first.relevance
    )

    .slice(
      0,
      Math.max(1, Math.min(limit, 6))
    );

}


/* =========================================================
   04 — BOUNDED MODEL CONTEXT
   ========================================================= */

export function createEvidenceContext(
  documents: readonly KnowledgeDocument[],
  maxCharacters = 1800
): string {

  if (!documents.length) {
    return "";
  }

  const selected = documents.slice(0, 3);

  const allocation = Math.floor(
    maxCharacters / selected.length
  );

  return selected

    .map((document, position) => {

      const prefix =
        `[SOURCE ${position + 1}]\n` +
        `${document.title}\n`;

      return (

        prefix +

        document.content.slice(
          0,
          Math.max(
            0,
            allocation - prefix.length - 2
          )
        )

      );

    })

    .join("\n\n")

    .slice(0, maxCharacters);

}


/* =========================================================
   05 — INDEX STATUS
   ========================================================= */

export function isSemanticIndexReady(): boolean {

  return documentIndex !== null;

}


/* =========================================================
   06 — RELEASE SEMANTIC INDEX
   ========================================================= */

export function clearSemanticIndex(): void {

  if (indexingPromise) {

    throw new Error(
      "Wait for semantic indexing to finish."
    );

  }

  documentIndex = null;

}