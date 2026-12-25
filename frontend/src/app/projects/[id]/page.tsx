import { Suspense } from "react";
import type { Metadata } from "next";

import Image from "next/image";

import { notFound } from "next/navigation";

import {
  projects,
} from "@/config/projects";

import {
  DetailPage,
  ContentSection,
  EvidenceList,
  TechnologyList,
  MetricGrid,
  ResourceLinks,
  PageDirectory,
} from "@/components/pages/detail-page";


type ProjectPageProps = {
  params: Promise<{
    id: string;
  }>;
};


/* =========================================================
   STATIC PROJECT ROUTES
   ========================================================= */

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}


/* =========================================================
   PROJECT METADATA
   ========================================================= */

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;

  const project = projects.find(
    (item) => item.id === id
  );

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return {
    title: project.title,

    description: project.summary,

    keywords: [
      project.title,
      project.category,
      ...project.technologies,
      "Drashti Mehta",
    ],

    openGraph: {
      title: `${project.title} — Drashti Mehta`,

      description: project.summary,

      type: "article",

      ...(project.image
        ? {
            images: [
              {
                url: project.image.src,
                alt: project.image.alt,
              },
            ],
          }
        : {}),
    },
  };
}


/* =========================================================
   INDIVIDUAL PROJECT CASE STUDY
   ========================================================= */

export default function ProjectPage({
  params,
}: ProjectPageProps) {
  return (
    <Suspense
      fallback={
        <main
          id="main-content"
          tabIndex={-1}
          className="dm-container dm-detail-page"
        >
          <div
            className="dm-experiment-loading"
            role="status"
          >
            <p className="dm-eyebrow">
              THE INTELLIGENCE UNIVERSE
            </p>

            <p>Preparing project case study...</p>
          </div>
        </main>
      }
    >
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({
  params,
}: ProjectPageProps) {
  const { id } = await params;

  const project = projects.find(
    (item) => item.id === id
  );

  if (!project) {
    notFound();
  }

  const related = projects
    .filter((item) => item.id !== id)
    .sort(
      (a, b) =>
        Number(b.category === project.category) -
        Number(a.category === project.category)
    )
    .slice(0, 3);

  return (
    <DetailPage
      title={project.title}
      subtitle={project.subtitle}
      description={project.summary}
      eyebrow={`PROJECT ${project.index} / ${project.category}`}
      breadcrumbs={[
        {
          label: "Projects",
          href: "/projects",
        },
      ]}
      color={project.color}
    >
      <div className="dm-detail-context">
        {project.context}
      </div>

      {project.image && (
        <figure className="dm-detail-figure">
          <div className="dm-detail-image-frame">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(max-width: 768px) 100vw, 1100px"
            />
          </div>

          <figcaption>
            {project.image.caption}
          </figcaption>
        </figure>
      )}

      <MetricGrid metrics={project.metrics} />

      <ContentSection title="The problem">
        <p>{project.problem}</p>
      </ContentSection>

      {project.methodology.length > 0 && (
        <ContentSection title="Methodology">
          <EvidenceList
            items={project.methodology}
          />
        </ContentSection>
      )}

      {project.implementation.length > 0 && (
        <ContentSection title="Implementation">
          <EvidenceList
            items={project.implementation}
          />
        </ContentSection>
      )}

      {project.outcomes.length > 0 && (
        <ContentSection title="Outcomes & observations">
          <EvidenceList
            items={project.outcomes}
          />
        </ContentSection>
      )}

      {project.limitations.length > 0 && (
        <ContentSection title="Limitations">
          <EvidenceList
            items={project.limitations}
          />
        </ContentSection>
      )}

      <ContentSection title="Technical ecosystem">
        <TechnologyList
          items={project.technologies}
        />
      </ContentSection>

      {Boolean(project.links?.length) && (
        <ContentSection title="Supporting resources">
          <ResourceLinks items={project.links} />
        </ContentSection>
      )}

      <ContentSection title="Explore related projects">
        <PageDirectory
          items={related.map((item) => ({
            id: item.id,
            title: item.title,
            subtitle: item.subtitle,
            description: item.summary,
            href: `/projects/${item.id}`,
            category: item.category,
            color: item.color,
            index: item.index,
          }))}
        />
      </ContentSection>
    </DetailPage>
  );
}