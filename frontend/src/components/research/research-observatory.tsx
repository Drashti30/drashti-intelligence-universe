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
} from "@/config/research";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Scientific Research Observatory v1.0
   ========================================================= */

/* 01 — REUSABLE RESEARCH CONTENT BLOCK */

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

      <h4>{title}</h4>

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

/* 02 — MAIN RESEARCH OBSERVATORY */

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

      {/* 03 — EDITORIAL INTRODUCTION */}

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

      {/* 04 — RESEARCH AREA SELECTORS */}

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

      {/* 05 — RESEARCH DETAIL PANEL */}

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

        {/* Research identity and status */}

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

        {/* 06 — CENTRAL RESEARCH QUESTION */}

        <div className="dm-research-question">

          <p className="dm-eyebrow">
            Central Research Question
          </p>

          <p className="dm-research-question-text">
            {active.question}
          </p>

        </div>

        {/* 07 — SCIENTIFIC ABSTRACT */}

        <section className="dm-research-abstract">

          <h4>Research Overview</h4>

          <p>{active.abstract}</p>

        </section>

        {/* 08 — RESEARCH WORKFLOW */}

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

        {/* 09 — OBJECTIVES */}

        <ResearchContentBlock
          index="01 / OBJECTIVES"
          title="Research Objectives"
          items={active.objectives}
        />

        {/* 10 — SCIENTIFIC METHODOLOGIES */}

        <section className="dm-research-content-block">

          <p className="dm-research-block-index">
            02 / METHODOLOGIES
          </p>

          <h4>Scientific & Technical Methods</h4>

          <ul className="dm-research-tags">

            {active.methodologies.map((method) => (
              <li key={method}>
                {method}
              </li>
            ))}

          </ul>

        </section>

        {/* 11 — MODEL ECOSYSTEM */}

        {active.models.length > 0 && (
          <section className="dm-research-content-block">

            <p className="dm-research-block-index">
              MODEL ECOSYSTEM
            </p>

            <h4>Models & Architectures</h4>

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

                  <span>{model}</span>

                </div>
              ))}

            </div>

          </section>
        )}

        {/* 12 — PERSONAL CONTRIBUTIONS */}

        <ResearchContentBlock
          index="03 / CONTRIBUTIONS"
          title="My Research Contributions"
          items={active.contributions}
        />

        {/* 13 — SCIENTIFIC OBSERVATIONS */}

        <ResearchContentBlock
          index="04 / OBSERVATIONS"
          title="Findings & Scientific Observations"
          items={active.findings}
        />

        {/* 14 — RESEARCH LIMITATIONS */}

        <ResearchContentBlock
          index="05 / LIMITATIONS"
          title="Limitations & Considerations"
          items={active.limitations}
        />

        {/* 15 — FUTURE INVESTIGATIONS */}

        <ResearchContentBlock
          index="06 / FUTURE DIRECTIONS"
          title="Future Research Opportunities"
          items={active.futureDirections}
        />

        {/* 16 — RESEARCH INTEGRITY NOTE */}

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

            <h4>Research Integrity</h4>

            <p>
              {isFutureResearch
                ? "This research direction represents developing scientific interests rather than completed experimental work."
                : "This overview summarizes academic research activities. Experimental conclusions remain bounded by the original datasets, methodologies and evaluation conditions."}
            </p>

          </div>

        </aside>

      </article>

      {/* 17 — SCIENTIFIC RESEARCH PHILOSOPHY */}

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

              <h4>{principle.title}</h4>

              <p>{principle.description}</p>

            </div>
          ))}

        </div>

      </div>

      {/* 18 — RESEARCH COLLABORATION */}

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
            <span aria-hidden="true">↗</span>
          </a>

          <a
            href="#connect"
            className="dm-button dm-button-primary"
          >
            Research collaboration
            <span aria-hidden="true">↗</span>
          </a>

        </div>

      </div>

    </section>
  );
}

/* =========================================================
   END — SCIENTIFIC RESEARCH OBSERVATORY
   ========================================================= */