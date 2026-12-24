"use client";

import {
  useState,
  type CSSProperties,
} from "react";

import StatisticalPlayground
  from "@/components/lab/statistical-playground";

import {

  MachineLearningPlayground,

  LanguagePlayground,

  NeuralPlayground,

  ForecastingPlayground,

  ExperimentationPlayground,

  DataQualityPlayground,

  LLMEvaluationPlayground,

} from "@/components/lab/advanced-experiments";

import {

  laboratoryExperiments,

  laboratoryPrinciples,

  type ExperimentIcon,

} from "@/config/laboratory";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Integrated Intelligence Laboratory
   Version: 2.0
   ========================================================= */

const experimentComponents = [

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
   01 — SYMBOL SYSTEM
   ========================================================= */

function LaboratorySymbol({
  icon,
}: {
  icon: ExperimentIcon;
}) {

  const symbols = {

    statistics: (

      <>

        <path d="M3 3v18h18" />

        <path d="M5 18c4 0 4-13 7-13s3 13 7 13" />

      </>

    ),

    "machine-learning": (

      <>

        <circle cx="5" cy="6" r="2" />

        <circle cx="5" cy="18" r="2" />

        <circle cx="12" cy="12" r="2" />

        <circle cx="19" cy="6" r="2" />

        <circle cx="19" cy="18" r="2" />

        <path d="m7 7 3 4m-3 6 3-4m4-2 3-4m-3 6 3 4" />

      </>

    ),

    language: (

      <>

        <path d="M4 4h16v12H9l-5 4Z" />

        <path d="M7 8h10M7 12h7" />

      </>

    ),

    neural: (

      <>

        <circle cx="5" cy="6" r="2" />

        <circle cx="5" cy="18" r="2" />

        <circle cx="12" cy="6" r="2" />

        <circle cx="12" cy="18" r="2" />

        <circle cx="19" cy="12" r="2" />

        <path d="M7 6h3M7 18h3m-4-10 5 8m-5 0 5-8m3-1 4 4m-4 6 4-4" />

      </>

    ),

    forecast: (

      <>

        <path d="M3 3v18h18" />

        <path d="m5 16 4-5 4 2" />

        <path
          d="m13 13 4-6 4-3"
          strokeDasharray="2 2"
        />

      </>

    ),

    experiment: (

      <>

        <path d="M9 3h6M10 3v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3" />

        <path d="M7 15h10" />

        <circle cx="12" cy="18" r="1" />

      </>

    ),

    engineering: (

      <>

        <ellipse cx="12" cy="5" rx="8" ry="3" />

        <path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" />

      </>

    ),

    evaluation: (

      <>

        <rect
          x="4"
          y="3"
          width="16"
          height="18"
          rx="2"
        />

        <path d="m7 8 2 2 4-4M7 15h10M7 18h7" />

      </>

    ),

  };

  return (

    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >

      {symbols[icon]}

    </svg>

  );

}


/* =========================================================
   02 — LABORATORY INTRODUCTION
   ========================================================= */

function LaboratoryIntroduction() {

  return (

    <div className="dm-lab-introduction">

      <p className="dm-eyebrow">

        06 / The Intelligence Universe

      </p>

      <h2 id="lab-heading">

        Intelligence

        <span>in motion.</span>

      </h2>

      <p className="dm-lead">

        A computational space for curiosity,
        experimentation and discovery.

        Explore the scientific and mathematical
        principles that transform observations
        into meaningful intelligence.

      </p>

      <div className="dm-lab-universe-summary">

        <div>

          <strong>08</strong>

          <span>Interactive experiments</span>

        </div>

        <div>

          <strong>100%</strong>

          <span>Local experiment computation</span>

        </div>

        <div>

          <strong>01</strong>

          <span>Connected intelligence ecosystem</span>

        </div>

      </div>

      <div className="dm-lab-principles">

        {laboratoryPrinciples.map(
          (principle, index) => (

            <div key={principle.title}>

              <span
                className="dm-lab-principle-index"
                aria-hidden="true"
              >

                {`0${index + 1}`}

              </span>

              <h3>{principle.title}</h3>

              <p>{principle.description}</p>

            </div>

          )
        )}

      </div>

    </div>

  );

}


/* =========================================================
   03 — INTEGRATED LABORATORY
   ========================================================= */

export default function IntelligenceLaboratory() {

  const [activeExperiment, setActiveExperiment] =
    useState<number | null>(null);

  const [mountedExperiments, setMountedExperiments] =
    useState<number[]>([]);

  function launchExperiment(index: number) {

    setActiveExperiment(index);

    setMountedExperiments((previous) =>

      previous.includes(index)
        ? previous
        : [...previous, index]

    );

    requestAnimationFrame(() => {

      requestAnimationFrame(() => {

        const element = document.getElementById(
          `dm-lab-workspace-${index}`
        );

        element?.scrollIntoView({
          behavior: "instant",
          block: "start",
        });

        element?.focus({
          preventScroll: true,
        });

      });

    });

  }

  function closeExperiment(index: number) {

    setActiveExperiment(null);

    document.getElementById(
      `dm-lab-launch-${index}`
    )?.focus();

  }

  return (

    <section
      id="lab"
      className="dm-laboratory"
      aria-labelledby="lab-heading"
    >

      <LaboratoryIntroduction />


      {/* Experiment directory */}

      <section
        className="dm-lab-directory"
        aria-labelledby="lab-directory-heading"
      >

        <p className="dm-eyebrow">

          Computational explorations

        </p>

        <h3 id="lab-directory-heading">

          Choose a field of investigation.

        </h3>

        <div className="dm-lab-directory-grid">

          {laboratoryExperiments.map(
            (experiment, index) => (

              <article
                key={experiment.id}
                className="dm-lab-experiment-card"
                data-status={experiment.status}
                data-active={
                  activeExperiment === index
                }
                style={{

                  "--experiment-color":
                    experiment.color,

                } as CSSProperties}
              >

                <div className="dm-lab-experiment-top">

                  <span className="dm-lab-experiment-symbol">

                    <LaboratorySymbol
                      icon={experiment.icon}
                    />

                  </span>

                  <span className="dm-lab-experiment-index">

                    {`LAB / ${experiment.index}`}

                  </span>

                </div>

                <h4>{experiment.title}</h4>

                <p className="dm-lab-experiment-subtitle">

                  {experiment.subtitle}

                </p>

                <p className="dm-lab-experiment-description">

                  {experiment.description}

                </p>

                <ul
                  className="dm-lab-concepts"
                  aria-label={`${experiment.title} concepts`}
                >

                  {experiment.concepts.map(
                    (concept) => (

                      <li key={concept}>
                        {concept}
                      </li>

                    )
                  )}

                </ul>

                <button
                  id={`dm-lab-launch-${index}`}
                  type="button"
                  className="dm-lab-launch"
                  aria-expanded={
                    activeExperiment === index
                  }
                  aria-controls={
                    `dm-lab-workspace-${index}`
                  }
                  onClick={() => {

                    if (activeExperiment === index) {

                      closeExperiment(index);

                    } else {

                      launchExperiment(index);

                    }

                  }}
                >

                  {activeExperiment === index

                    ? "Close experiment"

                    : "Launch experiment"}

                  <span aria-hidden="true">

                    {activeExperiment === index
                      ? "−"
                      : "↗"}

                  </span>

                </button>

              </article>

            )
          )}

        </div>

      </section>


      {/* Experiment workspace */}

      {activeExperiment === null && (

        <div className="dm-lab-awaiting-selection">

          <span
            className="dm-lab-awaiting-symbol"
            aria-hidden="true"
          >

            ◈

          </span>

          <h3>

            Curiosity is the beginning of intelligence.

          </h3>

          <p>

            Select any experiment above to open its
            interactive computational workspace.

            Each experiment runs locally, and its
            settings are retained while you explore
            other laboratories on this page.

          </p>

        </div>

      )}

      {experimentComponents.map(
        (Experiment, index) => (

          <div
            key={laboratoryExperiments[index].id}
            id={`dm-lab-workspace-${index}`}
            className="dm-lab-experiment-workspace"
            hidden={activeExperiment !== index}
            tabIndex={-1}
            aria-label={
              laboratoryExperiments[index].title
            }
          >

            {mountedExperiments.includes(index) && (

              <>

                <div className="dm-lab-workspace-navigation">

                  <p className="dm-eyebrow">

                    {`ACTIVE LAB / ${
                      laboratoryExperiments[index].index
                    }`}

                  </p>

                  <button
                    type="button"
                    className="dm-lab-secondary-button"
                    onClick={() =>
                      closeExperiment(index)
                    }
                  >

                    Return to experiments

                  </button>

                </div>

                <Experiment />

                <div className="dm-lab-workspace-navigation">

                  <button
                    type="button"
                    className="dm-lab-secondary-button"
                    onClick={() =>
                      closeExperiment(index)
                    }
                  >

                    Close experiment

                  </button>

                  {index < experimentComponents.length - 1 && (

                    <button
                      type="button"
                      className="dm-lab-primary-button"
                      onClick={() =>
                        launchExperiment(index + 1)
                      }
                    >

                      {`Next: ${
                        laboratoryExperiments[index + 1].title
                      }`}

                      <span aria-hidden="true">→</span>

                    </button>

                  )}

                </div>

              </>

            )}

          </div>

        )
      )}


      {/* Laboratory closing signature */}

      <div className="dm-lab-footer">

        <p>

          Intelligence is not simply knowing
          the answer. It is understanding
          how the answer emerges.

        </p>

        <a
          href="#research"
          className="dm-button dm-button-secondary"
        >

          Explore scientific research

          <span aria-hidden="true">↗</span>

        </a>

      </div>

    </section>

  );

}


/* =========================================================
   END — INTEGRATED INTELLIGENCE LABORATORY V2.0
   ========================================================= */