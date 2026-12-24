"use client";

import {
  useId,
  useState,
  type CSSProperties,
} from "react";

import IndustryNetwork
  from "@/components/visualizations/industry-network";

import {
  industries,
  type IndustryExperience,
} from "@/config/industries";

/* =========================================================
   DM INTELLIGENCE UNIVERSE

   Industry Intelligence Explorer v1.0
   ========================================================= */

/* 01 — Industry filters */

const industryFilters = [
  "All",
  "Experience & Projects",
  "Transferable & Future",
] as const;

type IndustryFilter =
  (typeof industryFilters)[number];

const demonstratedExperience:
  readonly IndustryExperience[] = [
    "Professional Experience",
    "Research Experience",
    "Project Experience",
  ];

function matchesFilter(
  experience: IndustryExperience,
  filter: IndustryFilter
) {
  if (filter === "All") {
    return true;
  }

  if (filter === "Experience & Projects") {
    return demonstratedExperience.includes(
      experience
    );
  }

  return !demonstratedExperience.includes(
    experience
  );
}

/* 02 — Reusable content block */

type IndustryContentBlockProps = {
  index: string;
  title: string;
  items: readonly string[];
};

function IndustryContentBlock({
  index,
  title,
  items,
}: IndustryContentBlockProps) {
  return (
    <section className="dm-industry-content-block">

      <p className="dm-industry-block-index">
        {index}
      </p>

      <h4>{title}</h4>

      <ul className="dm-industry-list">

        {items.map((item) => (
          <li key={item}>

            <span aria-hidden="true">↗</span>

            <span>{item}</span>

          </li>
        ))}

      </ul>

    </section>
  );
}

/* 03 — Main interactive explorer */

export default function IndustryExplorer() {
  const [filter, setFilter] =
    useState<IndustryFilter>("All");

  const [activeId, setActiveId] =
    useState(industries[0].id);

  const panelId = useId();
  const panelHeadingId = useId();

  const visibleIndustries = industries.filter(
    (industry) =>
      matchesFilter(industry.experience, filter)
  );

  const active =
    visibleIndustries.find(
      (industry) => industry.id === activeId
    ) ?? visibleIndustries[0];

  function handleFilter(nextFilter: IndustryFilter) {
    setFilter(nextFilter);

    const matchingIndustries = industries.filter(
      (industry) =>
        matchesFilter(
          industry.experience,
          nextFilter
        )
    );

    const currentIsVisible =
      matchingIndustries.some(
        (industry) => industry.id === activeId
      );

    if (
      !currentIsVisible &&
      matchingIndustries.length > 0
    ) {
      setActiveId(matchingIndustries[0].id);
    }
  }

  return (
    <section
      id="industries"
      className="dm-industry-section"
      aria-labelledby="industry-heading"
    >

      {/* 04 — Editorial introduction */}

      <div className="dm-industry-introduction">

        <p className="dm-eyebrow">
          05 / The Industry Intelligence Explorer
        </p>

        <h2 id="industry-heading">
          Intelligence

          <span className="dm-industry-heading-accent">
            across boundaries.
          </span>
        </h2>

        <p className="dm-lead">
          One scientific mindset, multiple industry
          applications. Exploring how data science,
          engineering, research and strategy can
          contribute to meaningful decisions across
          diverse organizational environments.
        </p>

      </div>

      {/* 05 — Industry relationship filters */}

      <div
        className="dm-industry-filters"
        role="group"
        aria-label="Filter industry relationships"
      >

        {industryFilters.map((item) => (
          <button
            key={item}
            type="button"
            className="dm-industry-filter"
            aria-pressed={filter === item}
            onClick={() => handleFilter(item)}
          >
            {item}
          </button>
        ))}

      </div>

      <p
        className="dm-industry-count"
        role="status"
      >
        {visibleIndustries.length} industry
        {visibleIndustries.length === 1
          ? " domain"
          : " domains"}
      </p>

      {/* 06 — Industry exploration architecture */}

      {active && (
        <div className="dm-industry-grid">

          {/* Visualization and industry navigation */}

          <div className="dm-industry-navigation">

            <IndustryNetwork
              activeId={active.id}
            />

            <div
              className="dm-industry-selectors"
              role="group"
              aria-label="Choose an industry"
            >

              {visibleIndustries.map(
                (industry) => (
                  <button
                    key={industry.id}
                    type="button"
                    className="dm-industry-selector"
                    aria-pressed={
                      active.id === industry.id
                    }
                    aria-controls={panelId}
                    onClick={() =>
                      setActiveId(industry.id)
                    }
                    style={
                      {
                        "--industry-color":
                          industry.color,
                      } as CSSProperties
                    }
                  >

                    <span className="dm-industry-selector-topline">

                      <span className="dm-industry-selector-index">
                        {industry.index}
                      </span>

                      <span
                        className="dm-industry-selector-dot"
                        aria-hidden="true"
                      />

                    </span>

                    <span className="dm-industry-selector-title">
                      {industry.title}
                    </span>

                    <span className="dm-industry-selector-status">
                      {industry.experience}
                    </span>

                  </button>
                )
              )}

            </div>

          </div>

          {/* 07 — Dynamic industry detail panel */}

          <article
            id={panelId}
            className="dm-industry-panel"
            aria-labelledby={panelHeadingId}
            style={
              {
                "--industry-color": active.color,
              } as CSSProperties
            }
          >

            <header aria-live="polite">

              <div className="dm-industry-panel-meta">

                <p className="dm-eyebrow">
                  Industry / {active.index}
                </p>

                <span className="dm-industry-status">
                  {active.experience}
                </span>

              </div>

              <h3
                id={panelHeadingId}
                className="dm-industry-panel-title"
              >
                {active.title}
              </h3>

              <p className="dm-industry-tagline">
                {active.tagline}
              </p>

              <p className="dm-industry-description">
                {active.description}
              </p>

            </header>

            {/* 08 — Industry challenges */}

            <IndustryContentBlock
              index="01 / CHALLENGES"
              title="Understanding the Industry"
              items={active.challenges}
            />

            {/* 09 — Scientific methodologies */}

            <section className="dm-industry-content-block">

              <p className="dm-industry-block-index">
                02 / METHODOLOGIES
              </p>

              <h4>
                Applicable Analytical Methods
              </h4>

              <ul className="dm-industry-tags">

                {active.methodologies.map(
                  (method) => (
                    <li key={method}>
                      {method}
                    </li>
                  )
                )}

              </ul>

            </section>

            {/* 10 — Industry applications */}

            <section className="dm-industry-content-block">

              <p className="dm-industry-block-index">
                03 / APPLICATIONS
              </p>

              <h4>
                Intelligence in Practice
              </h4>

              <div className="dm-industry-applications">

                {active.applications.map(
                  (application, index) => (
                    <div
                      key={application.title}
                      className="dm-industry-application"
                    >

                      <span className="dm-industry-application-index">
                        {String(index + 1).padStart(
                          2,
                          "0"
                        )}
                      </span>

                      <div>

                        <h5>
                          {application.title}
                        </h5>

                        <p>
                          {application.description}
                        </p>

                      </div>

                    </div>
                  )
                )}

              </div>

            </section>

            {/* 11 — Technology ecosystem */}

            <section className="dm-industry-content-block">

              <p className="dm-industry-block-index">
                04 / TECHNOLOGIES
              </p>

              <h4>
                Relevant Technical Ecosystem
              </h4>

              <ul className="dm-industry-tags">

                {active.technologies.map(
                  (technology) => (
                    <li key={technology}>
                      {technology}
                    </li>
                  )
                )}

              </ul>

            </section>

            {/* 12 — Potential organizational value */}

            <IndustryContentBlock
              index="05 / POTENTIAL VALUE"
              title="From Analysis to Business Value"
              items={active.potentialValue}
            />

            {/* 13 — Supporting professional evidence */}

            <section className="dm-industry-content-block">

              <p className="dm-industry-block-index">
                06 / RELEVANT BACKGROUND
              </p>

              <h4>
                Connecting Capabilities with Evidence
              </h4>

              <div className="dm-industry-evidence">

                {active.evidence.map(
                  (evidence) => (
                    <a
                      key={evidence.title}
                      href={evidence.href}
                      className="dm-industry-evidence-link"
                    >

                      <div>

                        <span className="dm-industry-evidence-title">
                          {evidence.title}
                        </span>

                        <span className="dm-industry-evidence-description">
                          {evidence.description}
                        </span>

                      </div>

                      <span
                        className="dm-industry-evidence-arrow"
                        aria-hidden="true"
                      >
                        ↗
                      </span>

                    </a>
                  )
                )}

              </div>

            </section>

            {/* 14 — Professional integrity disclosure */}

            <aside
              className="dm-industry-disclosure"
              aria-label="Industry experience disclosure"
            >

              <span
                className="dm-industry-disclosure-symbol"
                aria-hidden="true"
              >
                i
              </span>

              <div>

                <h4>Experience & Applicability</h4>

                <p>
                  {
                    demonstratedExperience.includes(
                      active.experience
                    )
                      ? "This industry relates to my professional, academic or project background. Additional applications and potential business benefits are presented as possibilities rather than measured achievements."
                      : "This industry represents transferable capabilities, potential applications or developing interests. Direct professional industry experience is not claimed."
                  }
                </p>

              </div>

            </aside>

          </article>

        </div>
      )}

      {/* 15 — Global professional positioning */}

      <div className="dm-industry-global">

        <div>

          <p className="dm-eyebrow">
            Global Perspective
          </p>

          <h3>
            Different industries.
            <span>
              A shared scientific foundation.
            </span>
          </h3>

          <p className="dm-industry-global-description">
            Adaptable analytical thinking, scientific
            curiosity and technical problem-solving
            are not limited by geography, technology
            or organizational boundaries.
          </p>

        </div>

        <a
          href="#connect"
          className="dm-button dm-button-primary"
        >
          Explore collaboration
          <span aria-hidden="true">↗</span>
        </a>

      </div>

    </section>
  );
}

/* =========================================================
   END — INDUSTRY INTELLIGENCE EXPLORER
   ========================================================= */