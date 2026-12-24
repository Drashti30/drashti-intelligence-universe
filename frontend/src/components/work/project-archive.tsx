"use client";

import {
  useId,
  useState,
  type CSSProperties,
} from "react";

import ProjectVisual
  from "@/components/visualizations/project-visual";

import {
  projects,
  projectFilters,
  type Project,
  type ProjectFilter,
} from "@/config/projects";

/* =========================================================
   DM INTELLIGENCE UNIVERSE

   Interactive Project Archive v1.0
   ========================================================= */

type ProjectCardProps = {
  project: Project;
  expanded: boolean;
  onToggle: () => void;
};

/* 01 — REUSABLE PROJECT CARD */

function ProjectCard({
  project,
  expanded,
  onToggle,
}: ProjectCardProps) {
  const detailsId = useId();
  const titleId = useId();

  return (
    <article
      className="dm-project-card"
      aria-labelledby={titleId}
      style={
        {
          "--project-color": project.color,
        } as CSSProperties
      }
    >

      {/* Project metadata */}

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

      {/* Generative visual architecture */}

      <figure className="dm-project-visual">

        <ProjectVisual
          type={project.visual}
          color={project.color}
        />

        <figcaption>
          Conceptual illustration
        </figcaption>

      </figure>

      {/* Project introduction */}

      <div className="dm-project-card-body">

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

        {/* Technology ecosystem */}

        <ul
          className="dm-project-tags"
          aria-label="Project technologies"
        >
          {project.technologies.map((technology) => (
            <li key={technology}>
              {technology}
            </li>
          ))}
        </ul>

        {/* Case study controller */}

        <button
          type="button"
          className="dm-project-expand"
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
            className="dm-project-expand-icon"
            aria-hidden="true"
          >
            {expanded ? "−" : "+"}
          </span>

        </button>

        {/* Expandable case study */}

        <div
          id={detailsId}
          className="dm-project-details"
          hidden={!expanded}
        >

          <section className="dm-project-detail-block">

            <p className="dm-project-detail-index">
              01 / PROBLEM
            </p>

            <h4>Problem Definition</h4>

            <p>{project.problem}</p>

          </section>

          <section className="dm-project-detail-block">

            <p className="dm-project-detail-index">
              02 / METHODOLOGY
            </p>

            <h4>Scientific & Technical Approach</h4>

            <ul>
              {project.methodology.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

          </section>

          <section className="dm-project-detail-block">

            <p className="dm-project-detail-index">
              03 / IMPLEMENTATION
            </p>

            <h4>Implementation Details</h4>

            <ul>
              {project.implementation.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

          </section>

          <section className="dm-project-detail-block">

            <p className="dm-project-detail-index">
              04 / OUTCOMES
            </p>

            <h4>Results & Contributions</h4>

            <ul>
              {project.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

          </section>

          <section className="dm-project-detail-block">

            <p className="dm-project-detail-index">
              05 / LIMITATIONS
            </p>

            <h4>Limitations & Considerations</h4>

            <ul>
              {project.limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

          </section>

          {/* Optional verified project links */}

          {project.links &&
            project.links.length > 0 && (
              <div className="dm-project-links">

                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="dm-button dm-button-secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}

              </div>
            )}

        </div>

      </div>

    </article>
  );
}

/* 02 — PROJECT ARCHIVE CONTROLLER */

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

  function handleFilter(nextFilter: ProjectFilter) {
    setFilter(nextFilter);
    setExpandedId(null);
  }

  function handleToggle(projectId: string) {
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

      {/* Editorial introduction */}

      <div className="dm-project-introduction">

        <p className="dm-eyebrow">
          03.2 / The Project Archive
        </p>

        <h2 id="projects-heading">
          Ideas into
          <span className="dm-project-heading-accent">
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

      {/* Project category filters */}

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
            onClick={() => handleFilter(item)}
          >
            {item}
          </button>
        ))}

      </div>

      <p
        className="dm-project-count"
        role="status"
      >
        {visibleProjects.length} selected
        {visibleProjects.length === 1
          ? " project"
          : " projects"}
      </p>

      {/* Responsive project grid */}

      <div className="dm-project-grid">

        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            expanded={expandedId === project.id}
            onToggle={() =>
              handleToggle(project.id)
            }
          />
        ))}

      </div>

      {/* Research navigation */}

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
          <span aria-hidden="true">↗</span>
        </a>

      </div>

    </section>
  );
}

/* =========================================================
   END — INTERACTIVE PROJECT ARCHIVE
   ========================================================= */