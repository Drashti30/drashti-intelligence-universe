"use client";

import {
  useId,
  useState,
  type CSSProperties,
} from "react";

import ProjectIntelligenceVisual
  from "@/components/visualizations/project-intelligence-visual";

import ProjectVisual
  from "@/components/visualizations/project-visual";

import {
  projects,
  projectFilters,
  type Project,
  type ProjectFilter,
} from "@/config/projects";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Interactive Project Archive
   Version: 3.0

   Creative Animated Editorial Experience
   ========================================================= */


/* =========================================================
   01 — COMPONENT TYPES
   ========================================================= */

type ProjectCardProps = {
  project: Project;
  expanded: boolean;
  onToggle: () => void;
};

type CaseStudyBlockProps = {
  index: string;
  title: string;
  description?: string;
  items?: readonly string[];
  children?: React.ReactNode;
};


/* =========================================================
   02 — SHARED SYMBOLS
   ========================================================= */

function ArrowSymbol() {

  return (

    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >

      <path d="M7 17 17 7" />

      <path d="M7 7h10v10" />

    </svg>

  );
}

function RepositorySymbol() {

  return (

    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >

      <path d="m8 6-6 6 6 6" />

      <path d="m16 6 6 6-6 6" />

      <path d="m14 4-4 16" />

    </svg>

  );
}


/* =========================================================
   03 — PROJECT EVIDENCE METRICS
   ========================================================= */

function ProjectMetrics({
  project,
}: {
  project: Project;
}) {

  if (
    !project.metrics ||
    project.metrics.length === 0
  ) {
    return null;
  }

  return (

    <section className="dm-project-detail-block">

      <p className="dm-project-detail-index">
        PROJECT AT A GLANCE
      </p>

      <h4>
        Evidence &amp; Scale
      </h4>

      <div
        className="dm-project-metrics"
        role="group"
        aria-label={`${project.title} project metrics`}
      >

        {project.metrics.map((metric) => (

          <div
            key={metric.label}
            className="dm-project-metric"
          >

            <strong
              className="dm-project-metric-value"
            >
              {metric.value}
            </strong>

            <span
              className="dm-project-metric-label"
            >
              {metric.label}
            </span>

            <p
              className="dm-project-metric-context"
            >
              {metric.context}
            </p>

          </div>

        ))}

      </div>

    </section>

  );
}


/* =========================================================
   04 — PROJECT RESOURCE LINKS
   ========================================================= */

function ProjectResources({
  project,
}: {
  project: Project;
}) {

  if (
    !project.links ||
    project.links.length === 0
  ) {
    return null;
  }

  return (

    <section className="dm-project-detail-block">

      <p className="dm-project-detail-index">
        SUPPORTING MATERIALS
      </p>

      <h4>
        Explore the Implementation
      </h4>

      <div className="dm-project-resources">

        {project.links.map((link) => {

          const external =
            link.href.startsWith("https://") ||
            link.href.startsWith("http://");

          return (

            <a
              key={link.href}
              href={link.href}
              className="dm-project-resource-link"
              target={
                external
                  ? "_blank"
                  : undefined
              }
              rel={
                external
                  ? "noopener noreferrer"
                  : undefined
              }
            >

              <RepositorySymbol />

              <span>
                {link.label}
              </span>

              <span
                className="dm-project-resource-arrow"
                aria-hidden="true"
              >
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
   05 — REUSABLE CASE STUDY BLOCK
   ========================================================= */

function CaseStudyBlock({
  index,
  title,
  description,
  items,
  children,
}: CaseStudyBlockProps) {

  return (

    <section className="dm-project-detail-block">

      <p className="dm-project-detail-index">
        {index}
      </p>

      <h4>
        {title}
      </h4>

      {description && (

        <p>
          {description}
        </p>

      )}

      {items && items.length > 0 && (

        <ul>

          {items.map((item) => (

            <li key={item}>
              {item}
            </li>

          ))}

        </ul>

      )}

      {children}

    </section>

  );
}


/* =========================================================
   06 — REUSABLE PROJECT CARD
   ========================================================= */

function ProjectCard({
  project,
  expanded,
  onToggle,
}: ProjectCardProps) {

  const titleId = useId();

  const detailsId = useId();

  /*
    Keep the initial presentation concise.
    Full technical content is available
    inside the expanded case study.
  */

  const previewTechnologies =
    project.technologies.slice(0, 4);

  const remainingTechnologies =
    Math.max(
      0,
      project.technologies.length -
        previewTechnologies.length
    );

  return (

    <article
      className="dm-project-card dm-project-card-editorial"
      aria-labelledby={titleId}
      data-expanded={
        expanded ? "true" : "false"
      }
      style={
        {
          "--project-color": project.color,
        } as CSSProperties
      }
    >

      {/* =================================================
          PROJECT IDENTITY
          ================================================= */}

      <div className="dm-project-topline">

        <span className="dm-project-index">
          PROJECT / {project.index}
        </span>

        {project.featured && (

          <span className="dm-project-featured">
            Selected work
          </span>

        )}

      </div>


      {/* =================================================
          CREATIVE ANIMATED PROJECT COVER
          ================================================= */}

      <div className="dm-project-cover">

        <ProjectIntelligenceVisual
          projectId={project.id}
          projectTitle={project.title}
          color={project.color}
        />

      </div>


      {/* =================================================
          EDITORIAL PROJECT INTRODUCTION
          ================================================= */}

      <div className="dm-project-card-body">

        <div className="dm-project-editorial-intro">

          <p className="dm-eyebrow">
            {project.category}
          </p>

          <h3
            id={titleId}
            className="dm-project-title"
          >
            {project.title}
          </h3>

          <p className="dm-project-subtitle">
            {project.subtitle}
          </p>

          <p className="dm-project-context">
            {project.context}
          </p>

          <p className="dm-project-summary">
            {project.summary}
          </p>

        </div>


        {/* =================================================
            SELECTED TECHNOLOGY PREVIEW
            ================================================= */}

        <ul
          className="dm-project-tags dm-project-preview-tags"
          aria-label="Selected project technologies"
        >

          {previewTechnologies.map(
            (technology) => (

              <li key={technology}>
                {technology}
              </li>

            )
          )}

          {remainingTechnologies > 0 && (

            <li
              className="dm-project-extra-tags"
            >
              +{remainingTechnologies} more
            </li>

          )}

        </ul>


        {/* =================================================
            CASE STUDY CONTROLLER
            ================================================= */}

        <button
          type="button"
          className="dm-project-expand dm-project-editorial-expand"
          aria-expanded={expanded}
          aria-controls={detailsId}
          onClick={onToggle}
        >

          <span>
            {expanded
              ? "Close case study"
              : "Explore case study"}
          </span>

          <span
            className="dm-project-editorial-arrow"
            aria-hidden="true"
          >

            {expanded ? (

              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              >

                <path d="M5 12H19" />

              </svg>

            ) : (

              <ArrowSymbol />

            )}

          </span>

        </button>


        {/* =================================================
            COMPLETE EXPANDED CASE STUDY
            ================================================= */}

        <div
          id={detailsId}
          className="dm-project-details"
          hidden={!expanded}
        >

          {/* Actual project evidence */}

          <ProjectMetrics
            project={project}
          />


          {/* Problem */}

          <CaseStudyBlock
            index="01 / PROBLEM"
            title="Problem Definition"
            description={project.problem}
          />


          {/* Scientific methodology */}

          <CaseStudyBlock
            index="02 / METHODOLOGY"
            title="Scientific & Technical Approach"
            items={project.methodology}
          />


          {/* Implementation */}

          <CaseStudyBlock
            index="03 / IMPLEMENTATION"
            title="Implementation Details"
            items={project.implementation}
          >

            <figure
              className="dm-project-visual dm-project-architecture"
            >

              <ProjectVisual
                type={project.visual}
                color={project.color}
              />

              <figcaption>
                Conceptual technical illustration —
                not measured experimental results.
              </figcaption>

            </figure>

          </CaseStudyBlock>


          {/* Results */}

          <CaseStudyBlock
            index="04 / OUTCOMES"
            title="Results & Contributions"
            items={project.outcomes}
          />


          {/* Full technology ecosystem */}

          <CaseStudyBlock
            index="05 / TECHNOLOGIES"
            title="Technical Ecosystem"
          >

            <ul
              className="dm-project-tags"
              aria-label="Complete project technologies"
            >

              {project.technologies.map(
                (technology) => (

                  <li key={technology}>
                    {technology}
                  </li>

                )
              )}

            </ul>

          </CaseStudyBlock>


          {/* Scientific and technical limitations */}

          <CaseStudyBlock
            index="06 / LIMITATIONS"
            title="Limitations & Considerations"
            items={project.limitations}
          />


          {/* Actual public repositories */}

          <ProjectResources
            project={project}
          />


          {/* Case study ending */}

          <div className="dm-project-case-ending">

            <span
              className="dm-project-case-ending-symbol"
              aria-hidden="true"
            >
              ◈
            </span>

            <p>
              Understand. Analyze. Activate.
            </p>

            <button
              type="button"
              className="dm-project-close-bottom"
              onClick={() => {

                const details =
                  document.getElementById(
                    detailsId
                  );

                const trigger =
                  details?.previousElementSibling;

                if (
                  trigger instanceof
                    HTMLButtonElement
                ) {

                  trigger.focus({
                    preventScroll: true,
                  });

                }

                onToggle();

                if (
                  trigger instanceof
                    HTMLButtonElement
                ) {

                  trigger.scrollIntoView({
                    block: "center",

                    behavior: "instant",
                  });

                }

              }}
            >

              <span>
                Close detailed case study
              </span>

              <span aria-hidden="true">
                ↑
              </span>

            </button>

          </div>

        </div>

      </div>

    </article>

  );
}


/* =========================================================
   07 — PROJECT ARCHIVE CONTROLLER
   ========================================================= */

export default function ProjectArchive() {

  const [filter, setFilter] =
    useState<ProjectFilter>("All");

  const [expandedId, setExpandedId] =
    useState<string | null>(null);

  const visibleProjects =
    projects.filter(
      (project) =>
        filter === "All" ||
        project.category === filter
    );


  /* Project category selection */

  function handleFilter(
    nextFilter: ProjectFilter
  ) {

    setFilter(nextFilter);

    setExpandedId(null);

  }


  /* Expand one case study at a time */

  function handleToggle(
    projectId: string
  ) {

    setExpandedId((previousId) =>
      previousId === projectId
        ? null
        : projectId
    );

  }


  return (

    <section
      id="projects"
      className="dm-project-section"
      aria-labelledby="projects-heading"
    >

      {/* =================================================
          EDITORIAL INTRODUCTION
          ================================================= */}

      <div className="dm-project-introduction">

        <p className="dm-eyebrow">
          03.2 / The Project Archive
        </p>

        <h2 id="projects-heading">

          Ideas into

          <span
            className="dm-project-heading-accent"
          >
            intelligence.
          </span>

        </h2>

        <p className="dm-lead">
          A collection of scientific investigations,
          analytical applications and technical systems
          exploring how data can become knowledge,
          intelligence and practical value.
        </p>

      </div>


      {/* =================================================
          PROJECT CATEGORY FILTERS
          ================================================= */}

      <div
        className="dm-project-filters"
        role="group"
        aria-label="Filter projects by category"
      >

        {projectFilters.map((item) => (

          <button
            key={item}
            type="button"
            className="dm-project-filter"
            aria-pressed={filter === item}
            onClick={() =>
              handleFilter(item)
            }
          >
            {item}
          </button>

        ))}

      </div>


      {/* Visible project count */}

      <p
        className="dm-project-count"
        role="status"
      >

        {visibleProjects.length} selected

        {visibleProjects.length === 1
          ? " project"
          : " projects"}

      </p>


      {/* =================================================
          CREATIVE RESPONSIVE PROJECT GRID
          ================================================= */}

      <div className="dm-project-grid dm-project-editorial-grid">

        {visibleProjects.map(
          (project, index) => (

            <div
              key={project.id}
              className="dm-project-editorial-item"
              style={
                {
                  "--project-reveal-delay":
                    `${Math.min(
                      index * 60,
                      240
                    )}ms`,
                } as CSSProperties
              }
            >

              <ProjectCard
                project={project}
                expanded={
                  expandedId === project.id
                }
                onToggle={() =>
                  handleToggle(project.id)
                }
              />

            </div>

          )
        )}

      </div>


      {/* =================================================
          SCIENTIFIC RESEARCH CONNECTION
          ================================================= */}

      <div className="dm-project-footer">

        <p>
          Every implementation begins with a question.
          Every conclusion deserves evidence.
        </p>

        <a
          href="#research"
          className="dm-button dm-button-secondary"
        >

          Explore scientific research

          <span aria-hidden="true">
            ↗
          </span>

        </a>

      </div>

    </section>

  );
}


/* =========================================================
   END — INTERACTIVE PROJECT ARCHIVE V3.0
   ========================================================= */