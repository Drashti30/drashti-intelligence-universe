import {
  laboratoryExperiments,
} from "@/config/laboratory";


/* =========================================================
   DEDICATED LABORATORY ROUTE CONFIGURATION
   ========================================================= */

export type LaboratoryRoute = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  color: string;
  concepts: readonly string[];
  category: string;
};


export const laboratoryRoutes:
  readonly LaboratoryRoute[] = [

    ...laboratoryExperiments.map((experiment) => ({
      id: experiment.id,

      index: experiment.index,

      title: experiment.title,

      subtitle: experiment.subtitle,

      description: experiment.description,

      color: experiment.color,

      concepts: experiment.concepts,

      category: "Computational Experiment",
    })),

    {
      id: "live-ai",

      index: "09",

      title: "Live Artificial Intelligence",

      subtitle: "Pretrained Intelligence in Action",

      description:
        "Explore real browser-based sentiment analysis, semantic embeddings, question answering and optional local language generation.",

      color: "var(--dm-data-purple)",

      concepts: [
        "Transformers",
        "Semantic Embeddings",
        "Natural Language Processing",
        "Local Inference",
        "WebAssembly",
        "WebGPU",
      ],

      category: "Live AI Experiment",
    },

    {
      id: "model-arena",

      index: "10",

      title: "Multi-Model Comparison Arena",

      subtitle: "Intelligence, Compared",

      description:
        "Compare actual language model responses using identical prompts, measured computational performance and human evaluation.",

      color: "var(--dm-data-blue)",

      concepts: [
        "Language Models",
        "Comparative Inference",
        "Response Evaluation",
        "Performance Metrics",
        "WebGPU",
      ],

      category: "Comparative Research",
    },

  ];