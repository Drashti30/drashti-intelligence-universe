"use client";

import {
  useId,
  useState,
  type CSSProperties,
} from "react";

import ResearchWorkflow
  from "@/components/visualizations/research-workflow";

import {
  researchStudies,
  researchPrinciples,
  type ResearchStudy,
} from "@/config/research";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Scientific Research Observatory
   Version: 2.0
   ========================================================= */


/* =========================================================
   01 — REUSABLE RESEARCH CONTENT
   ========================================================= */

type ResearchContentBlockProps = {
  index: string;
  title: string;
  items: readonly string[];
};

function ResearchContentBlock({
  index,
  title,
  items,
}: ResearchContentBlockProps) {

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="dm-research-content-block">

      <p className="dm-research-block-index">
        {index}
      </p>

      <h4>
        {title}
      </h4>

      <ul className="dm-research-content-list">

        {items.map((item) => (

          <li key={item}>

            <span aria-hidden="true">
              ↗
            </span>

            <span>
              {item}
            </span>

          </li>

        ))}

      </ul>

    </section>
  );
}


/* =========================================================
   02 — SCIENTIFIC EVIDENCE METRICS
   ========================================================= */

function ResearchMetrics({
  study,
}: {
  study: ResearchStudy;
}) {

  if (
    !study.metrics ||
    study.metrics.length === 0
  ) {
    return null;
  }

  return (
    <section className="dm-research-content-block">

      <p className="dm-research-block-index">
        EXPERIMENTAL EVIDENCE
      </p>

      <h4>
        Research at a glance
      </h4>

      <div className="dm-research-metrics">

        {study.metrics.map((metric) => (

          <div
            key={metric.label}
            className="dm-research-metric"
          >

            <strong className="dm-research-metric-value">
              {metric.value}
            </strong>

            <span className="dm-research-metric-label">
              {metric.label}
            </span>

            <p className="dm-research-metric-context">
              {metric.context}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}


/* =========================================================
   03 — OPTIONAL RESEARCH RESOURCES
   ========================================================= */

function ResearchResources({
  study,
}: {
  study: ResearchStudy;
}) {

  if (
    !study.resources ||
    study.resources.length === 0
  ) {
    return null;
  }

  return (
    <section className="dm-research-content-block">

      <p className="dm-research-block-index">
        SUPPORTING MATERIALS
      </p>

      <h4>
        Explore the research
      </h4>

      <div className="dm-research-resources">

        {study.resources.map((resource) => {

          const external =
            resource.href.startsWith("https://") ||
            resource.href.startsWith("http://");

          return (

            <a
              key={resource.href}
              href={resource.href}
              className="dm-button dm-button-secondary"
              target={external ? "_blank" : undefined}
              rel={
                external
                  ? "noopener noreferrer"
                  : undefined
              }
            >

              {resource.label}

              <span aria-hidden="true">
                ↗
              </span>

            </a>

          );

        })}

      </div>

    </section>
  );
}


/* =========================================================
   04 — MAIN RESEARCH OBSERVATORY
   ========================================================= */

export default function ResearchObservatory() {

  const [activeIndex, setActiveIndex] =
    useState(0);

  const panelId = useId();

  const panelHeadingId = useId();

  const active =
    researchStudies[activeIndex];

  const isFutureResearch =
    active.status === "Research Interests";

  return (

    <section
      id="research"
      className="dm-research-section"
      aria-labelledby="research-heading"
    >

      {/* =================================================
          EDITORIAL INTRODUCTION
          ================================================= */}

      <div className="dm-research-introduction">

        <p className="dm-eyebrow">
          04 / The Research Observatory
        </p>

        <h2 id="research-heading">

          Question everything.

          <span className="dm-research-heading-accent">
            Follow the evidence.
          </span>

        </h2>

        <p className="dm-lead">
          Exploring the intersection of scientific inquiry,
          statistical reasoning and artificial intelligence
          through computational experimentation and
          evidence-driven research.
        </p>

      </div>


      {/* =================================================
          RESEARCH SELECTORS
          ================================================= */}

      <div
        className="dm-research-selectors"
        role="group"
        aria-label="Select a scientific research area"
      >

        {researchStudies.map((study, index) => (

          <button
            key={study.id}
            type="button"
            className="dm-research-selector"
            aria-pressed={activeIndex === index}
            aria-controls={panelId}
            onClick={() => setActiveIndex(index)}
            style={
              {
                "--research-color": study.color,
              } as CSSProperties
            }
          >

            <span className="dm-research-selector-topline">

              <span className="dm-research-selector-index">
                RESEARCH / {study.index}
              </span>

              <span
                className="dm-research-selector-dot"
                aria-hidden="true"
              />

            </span>

            <span className="dm-research-selector-title">
              {study.shortTitle}
            </span>

            <span className="dm-research-selector-status">
              {study.status}
            </span>

            <span
              className="dm-research-selector-arrow"
              aria-hidden="true"
            >
              {activeIndex === index ? "●" : "↗"}
            </span>

          </button>

        ))}

      </div>


      {/* =================================================
          RESEARCH DETAIL PANEL
          ================================================= */}

      <article
        id={panelId}
        className="dm-research-panel"
        aria-labelledby={panelHeadingId}
        style={
          {
            "--research-color": active.color,
          } as CSSProperties
        }
      >

        {/* Research identity */}

        <div
          className="dm-research-panel-header"
          aria-live="polite"
          aria-atomic="true"
        >

          <div className="dm-research-panel-meta">

            <span className="dm-eyebrow">
              Investigation / {active.index}
            </span>

            <span className="dm-research-status">
              {active.status}
            </span>

          </div>

          <h3
            id={panelHeadingId}
            className="dm-research-panel-title"
          >
            {active.title}
          </h3>

          <p className="dm-research-subtitle">
            {active.subtitle}
          </p>

          {active.institution && (

            <p className="dm-research-institution">
              {active.institution}
            </p>

          )}

        </div>


        {/* Central research question */}

        <div className="dm-research-question">

          <p className="dm-eyebrow">
            Central Research Question
          </p>

          <p className="dm-research-question-text">
            {active.question}
          </p>

        </div>


        {/* Scientific overview */}

        <section className="dm-research-abstract">

          <h4>
            Research Overview
          </h4>

          <p>
            {active.abstract}
          </p>

        </section>


        {/* Research evidence */}

        {!isFutureResearch && (

          <ResearchMetrics study={active} />

        )}


        {/* Research architecture */}

        <section className="dm-research-workflow-section">

          <h4>
            {isFutureResearch
              ? "Proposed Research Process"
              : "Methodological Architecture"}
          </h4>

          <ResearchWorkflow
            steps={active.workflow}
          />

        </section>


        {/* Research objectives */}

        <ResearchContentBlock
          index="01 / OBJECTIVES"
          title="Research Objectives"
          items={active.objectives}
        />


        {/* Scientific methodology */}

        <section className="dm-research-content-block">

          <p className="dm-research-block-index">
            02 / METHODOLOGIES
          </p>

          <h4>
            Scientific &amp; Technical Methods
          </h4>

          <ul className="dm-research-tags">

            {active.methodologies.map((method) => (

              <li key={method}>
                {method}
              </li>

            ))}

          </ul>

        </section>


        {/* Model ecosystem */}

        {active.models.length > 0 && (

          <section className="dm-research-content-block">

            <p className="dm-research-block-index">
              MODEL ECOSYSTEM
            </p>

            <h4>
              Models &amp; Architectures
            </h4>

            <div className="dm-research-model-grid">

              {active.models.map((model) => (

                <div
                  key={model}
                  className="dm-research-model"
                >

                  <span
                    className="dm-research-model-symbol"
                    aria-hidden="true"
                  >
                    ◈
                  </span>

                  <span>
                    {model}
                  </span>

                </div>

              ))}

            </div>

          </section>

        )}


        {/* Individual research contributions */}

        <ResearchContentBlock
          index="03 / CONTRIBUTIONS"
          title="My Research Contributions"
          items={active.contributions}
        />


        {/* Scientific observations */}

        <ResearchContentBlock
          index="04 / OBSERVATIONS"
          title="Findings & Scientific Observations"
          items={active.findings}
        />


        {/* Research limitations */}

        <ResearchContentBlock
          index="05 / LIMITATIONS"
          title="Limitations & Considerations"
          items={active.limitations}
        />


        {/* Future research */}

        <ResearchContentBlock
          index="06 / FUTURE DIRECTIONS"
          title="Future Research Opportunities"
          items={active.futureDirections}
        />


        {/* Public research resources */}

        {!isFutureResearch && (

          <ResearchResources study={active} />

        )}


        {/* Research integrity disclosure */}

        <aside
          className="dm-research-integrity"
          aria-label="Research integrity disclosure"
        >

          <div
            className="dm-research-integrity-symbol"
            aria-hidden="true"
          >
            i
          </div>

          <div>

            <h4>
              Research Integrity
            </h4>

            <p>
              {isFutureResearch
                ? "This research direction represents developing scientific interests rather than completed experimental work."
                : "This overview summarizes academic research activities. Experimental conclusions remain bounded by the original datasets, methodologies and evaluation conditions."}
            </p>

          </div>

        </aside>

      </article>


      {/* =================================================
          SCIENTIFIC RESEARCH PHILOSOPHY
          ================================================= */}

      <div className="dm-research-principles">

        <p className="dm-eyebrow">
          The Scientific Philosophy
        </p>

        <h3>
          Principles behind the research.
        </h3>

        <div className="dm-research-principles-grid">

          {researchPrinciples.map((principle) => (

            <div
              key={principle.index}
              className="dm-research-principle"
            >

              <span className="dm-research-principle-index">
                {principle.index}
              </span>

              <h4>
                {principle.title}
              </h4>

              <p>
                {principle.description}
              </p>

            </div>

          ))}

        </div>

      </div>


      {/* =================================================
          RESEARCH COLLABORATION
          ================================================= */}

      <div className="dm-research-footer">

        <p>
          Curiosity begins the question.
          Evidence shapes the conclusion.
        </p>

        <div className="dm-research-footer-actions">

          <a
            href="#projects"
            className="dm-button dm-button-secondary"
          >

            Explore related projects

            <span aria-hidden="true">
              ↗
            </span>

          </a>

          <a
            href="#connect"
            className="dm-button dm-button-primary"
          >

            Research collaboration

            <span aria-hidden="true">
              ↗
            </span>

          </a>

        </div>

      </div>

    </section>

  );
}


/* =========================================================
   END — SCIENTIFIC RESEARCH OBSERVATORY V2.0
   ========================================================= */