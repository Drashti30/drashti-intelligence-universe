"use client";

import {
  useId,
  useState,
  type CSSProperties,
} from "react";

import {
  professionalExperience,
  experienceFilters,
  type ExperienceFilter,
} from "@/config/experience";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Professional Experience Archive v1.0
   ========================================================= */

export default function ExperienceArchive() {
  const [filter, setFilter] =
    useState<ExperienceFilter>("All");

  const [selectedId, setSelectedId] =
    useState(professionalExperience[0].id);

  const panelId = useId();

  /* 01 — EXPERIENCE FILTERING */

  const filteredExperience =
    professionalExperience.filter(
      (experience) =>
        filter === "All" ||
        experience.category === filter
    );

  const active =
    filteredExperience.find(
      (experience) =>
        experience.id === selectedId
    ) ?? filteredExperience[0];

  function handleFilter(
    nextFilter: ExperienceFilter
  ) {
    setFilter(nextFilter);

    const firstMatch =
      professionalExperience.find(
        (experience) =>
          nextFilter === "All" ||
          experience.category === nextFilter
      );

    if (firstMatch) {
      setSelectedId(firstMatch.id);
    }
  }

  return (
    <section
      id="work"
      className="dm-experience-section"
      aria-labelledby="experience-heading"
    >

      {/* 02 — EDITORIAL INTRODUCTION */}

      <div className="dm-experience-introduction">

        <p className="dm-eyebrow">
          03 / Professional Experience
        </p>

        <h2 id="experience-heading">
          Intelligence
          <span className="dm-experience-heading-accent">
            in action.
          </span>
        </h2>

        <p className="dm-lead">
          A multidisciplinary professional journey
          connecting data science, scientific research,
          engineering, analytics and business strategy
          with practical impact.
        </p>

      </div>

      {/* 03 — EXPERIENCE CATEGORY FILTERS */}

      <div
        className="dm-experience-filters"
        role="group"
        aria-label="Filter professional experience"
      >
        {experienceFilters.map((item) => (
          <button
            key={item}
            type="button"
            className="dm-experience-filter"
            aria-pressed={filter === item}
            onClick={() => handleFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <p
        className="dm-experience-count"
        role="status"
      >
        {filteredExperience.length} career
        {filteredExperience.length === 1
          ? " entry"
          : " entries"}
      </p>

      {/* 04 — EXPERIENCE ARCHIVE GRID */}

      <div className="dm-experience-grid">

        {/* Interactive career timeline */}

        <div
          className="dm-experience-timeline"
          role="group"
          aria-label="Select a professional experience"
        >

          {filteredExperience.map((experience) => (
            <button
              key={experience.id}
              type="button"
              className="dm-experience-timeline-item"
              aria-pressed={
                active?.id === experience.id
              }
              aria-controls={panelId}
              onClick={() =>
                setSelectedId(experience.id)
              }
              style={
                {
                  "--experience-color":
                    experience.color,
                } as CSSProperties
              }
            >

              <span
                className="dm-experience-timeline-node"
                aria-hidden="true"
              />

              <span className="dm-experience-timeline-content">

                <span className="dm-experience-period">
                  {experience.period}
                </span>

                <span className="dm-experience-company">
                  {experience.company}
                </span>

                <span className="dm-experience-role">
                  {experience.role}
                </span>

              </span>

              <span
                className="dm-experience-arrow"
                aria-hidden="true"
              >
                ↗
              </span>

            </button>
          ))}

        </div>

        {/* 05 — DYNAMIC EXPERIENCE DETAIL PANEL */}

        {active && (
          <article
            id={panelId}
            className="dm-experience-panel"
            aria-label="Selected experience details"
            style={
              {
                "--experience-color":
                  active.color,
              } as CSSProperties
            }
          >

            <div aria-live="polite">

              <p className="dm-eyebrow">
                {active.category}
              </p>

              <h3 className="dm-experience-panel-title">
                {active.role}
              </h3>

              <p className="dm-experience-panel-company">
                {active.company}
              </p>

              <div className="dm-experience-meta">
                <span>{active.period}</span>
                <span>{active.location}</span>
              </div>

              <p className="dm-experience-summary">
                {active.summary}
              </p>

            </div>

            {/* 06 — IMPACT METRICS */}

            {active.metrics.length > 0 && (
              <div className="dm-experience-block">

                <h4>Selected Impact</h4>

                <div className="dm-experience-metrics">

                  {active.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="dm-experience-metric"
                    >

                      <span className="dm-experience-metric-value">
                        {metric.value}
                      </span>

                      <span className="dm-experience-metric-label">
                        {metric.label}
                      </span>

                      <span className="dm-experience-metric-context">
                        {metric.context}
                      </span>

                    </div>
                  ))}

                </div>

              </div>
            )}

            {/* 07 — PROFESSIONAL CONTRIBUTIONS */}

            <div className="dm-experience-block">

              <h4>
                Responsibilities & Contributions
              </h4>

              <ul className="dm-experience-responsibilities">

                {active.responsibilities.map(
                  (responsibility) => (
                    <li key={responsibility}>

                      <span aria-hidden="true">
                        ↗
                      </span>

                      <span>
                        {responsibility}
                      </span>

                    </li>
                  )
                )}

              </ul>

            </div>

            {/* 08 — TECHNOLOGY ECOSYSTEM */}

            <div className="dm-experience-block">

              <h4>
                Technologies & Capabilities
              </h4>

              <ul className="dm-experience-tags">

                {active.technologies.map(
                  (technology) => (
                    <li key={technology}>
                      {technology}
                    </li>
                  )
                )}

              </ul>

            </div>

            {/* 09 — RELATED RESEARCH */}

            <a
              href="#research"
              className="dm-button dm-button-secondary"
            >
              Explore research
              <span aria-hidden="true">↗</span>
            </a>

          </article>
        )}

      </div>

    </section>
  );
}

/* =========================================================
   END — PROFESSIONAL EXPERIENCE ARCHIVE
   ========================================================= */