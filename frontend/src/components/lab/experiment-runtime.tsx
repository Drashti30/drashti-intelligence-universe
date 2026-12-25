"use client";

import dynamic from "next/dynamic";

import type { ComponentType } from "react";

import Link from "next/link";

import {
  laboratoryExperiments,
} from "@/config/laboratory";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Dedicated Laboratory Runtime
   Version: 1.1

   Features:
   - Dynamic experiment loading
   - Client-side computational execution
   - Next.js App Router compatibility
   - Turbopack-compatible dynamic imports
   - Accessible loading states
   - Independent laboratory routes

   Understand. Analyze. Activate.
   ========================================================= */


/* =========================================================
   01 — EXPERIMENT LOADING COMPONENT
   ========================================================= */

function ExperimentLoading() {
  return (
    <div
      className="dm-experiment-loading"
      role="status"
      aria-live="polite"
    >
      <p className="dm-eyebrow">
        THE INTELLIGENCE UNIVERSE
      </p>

      <p>
        Preparing your computational workspace...
      </p>
    </div>
  );
}


/* =========================================================
   02 — STATISTICAL INTELLIGENCE
   ========================================================= */

const StatisticalPlayground = dynamic(
  () =>
    import(
      "@/components/lab/statistical-playground"
    ),
  {
    ssr: false,
    loading: ExperimentLoading,
  }
);


/* =========================================================
   03 — MACHINE LEARNING
   ========================================================= */

const MachineLearningPlayground = dynamic(
  () =>
    import(
      "@/components/lab/advanced-experiments"
    ).then(
      (module) => module.MachineLearningPlayground
    ),
  {
    ssr: false,
    loading: ExperimentLoading,
  }
);


/* =========================================================
   04 — NATURAL LANGUAGE PROCESSING
   ========================================================= */

const LanguagePlayground = dynamic(
  () =>
    import(
      "@/components/lab/advanced-experiments"
    ).then(
      (module) => module.LanguagePlayground
    ),
  {
    ssr: false,
    loading: ExperimentLoading,
  }
);


/* =========================================================
   05 — NEURAL INTELLIGENCE
   ========================================================= */

const NeuralPlayground = dynamic(
  () =>
    import(
      "@/components/lab/advanced-experiments"
    ).then(
      (module) => module.NeuralPlayground
    ),
  {
    ssr: false,
    loading: ExperimentLoading,
  }
);


/* =========================================================
   06 — FORECASTING & TIME SERIES
   ========================================================= */

const ForecastingPlayground = dynamic(
  () =>
    import(
      "@/components/lab/advanced-experiments"
    ).then(
      (module) => module.ForecastingPlayground
    ),
  {
    ssr: false,
    loading: ExperimentLoading,
  }
);


/* =========================================================
   07 — EXPERIMENTATION & A/B TESTING
   ========================================================= */

const ExperimentationPlayground = dynamic(
  () =>
    import(
      "@/components/lab/advanced-experiments"
    ).then(
      (module) => module.ExperimentationPlayground
    ),
  {
    ssr: false,
    loading: ExperimentLoading,
  }
);


/* =========================================================
   08 — DATA ENGINEERING & QUALITY
   ========================================================= */

const DataQualityPlayground = dynamic(
  () =>
    import(
      "@/components/lab/advanced-experiments"
    ).then(
      (module) => module.DataQualityPlayground
    ),
  {
    ssr: false,
    loading: ExperimentLoading,
  }
);


/* =========================================================
   09 — LANGUAGE MODEL EVALUATION
   ========================================================= */

const LLMEvaluationPlayground = dynamic(
  () =>
    import(
      "@/components/lab/advanced-experiments"
    ).then(
      (module) => module.LLMEvaluationPlayground
    ),
  {
    ssr: false,
    loading: ExperimentLoading,
  }
);


/* =========================================================
   10 — LIVE ARTIFICIAL INTELLIGENCE
   ========================================================= */

const LiveAILaboratory = dynamic(
  () =>
    import(
      "@/components/ai/live-ai-laboratory"
    ),
  {
    ssr: false,
    loading: ExperimentLoading,
  }
);


/* =========================================================
   11 — LIVE MULTI-MODEL COMPARISON ARENA
   ========================================================= */

const ModelComparisonArena = dynamic(
  () =>
    import(
      "@/components/ai/model-comparison-arena"
    ),
  {
    ssr: false,
    loading: ExperimentLoading,
  }
);


/* =========================================================
   12 — COMPUTATIONAL EXPERIMENT COLLECTION
   ========================================================= */

const computationalExperiments = [
  StatisticalPlayground,
  MachineLearningPlayground,
  LanguagePlayground,
  NeuralPlayground,
  ForecastingPlayground,
  ExperimentationPlayground,
  DataQualityPlayground,
  LLMEvaluationPlayground,
];


/* =========================================================
   13 — EXPERIMENT REGISTRY

   Maps existing laboratory configuration identifiers
   to their respective computational components.
   ========================================================= */

const experimentRegistry: Record<
  string,
  ComponentType
> = {

  ...Object.fromEntries(
    laboratoryExperiments.map(
      (experiment, index) => [
        experiment.id,
        computationalExperiments[index],
      ]
    )
  ),

  "live-ai": LiveAILaboratory,

  "model-arena": ModelComparisonArena,

};


/* =========================================================
   14 — DEDICATED EXPERIMENT RUNTIME
   ========================================================= */

export default function ExperimentRuntime({
  id,
}: {
  id: string;
}) {

  const Experiment = experimentRegistry[id];


  /* Handle unavailable experiments */

  if (!Experiment) {
    return (
      <div className="dm-experiment-loading">

        <p className="dm-eyebrow">
          LABORATORY / EXPERIMENT UNAVAILABLE
        </p>

        <h2>
          This experiment is currently unavailable.
        </h2>

        <p>
          Explore another computational experiment
          in The Intelligence Universe.
        </p>

        <Link
          href="/lab"
          className="dm-button dm-button-secondary"
        >
          Return to the laboratory

          <span aria-hidden="true">
            ↗
          </span>
        </Link>

      </div>
    );
  }


  /* Render the selected experiment */

  return (
    <div className="dm-dedicated-experiment">

      <Experiment key={id} />

    </div>
  );

}


/* =========================================================
   END — DEDICATED LABORATORY RUNTIME V1.1

   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Understand. Analyze. Activate.
   ========================================================= */