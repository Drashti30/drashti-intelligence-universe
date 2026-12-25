import { createPageMetadata, createNotFoundMetadata } from "@/lib/seo/metadata";

import { Suspense } from "react";

import type { Metadata } from "next";

import { notFound } from "next/navigation";

import {
  researchStudies,
} from "@/config/research";

import {
  DetailPage,
  ContentSection,
  EvidenceList,
  TechnologyList,
  MetricGrid,
  ResourceLinks,
  PageDirectory,
} from "@/components/pages/detail-page";


type ResearchPageProps = {
  params: Promise<{
    id: string;
  }>;
};


export function generateStaticParams() {
  return researchStudies.map((study) => ({
    id: study.id,
  }));
}


export async function generateMetadata({
  params,
}: ResearchPageProps): Promise<Metadata> {

  const { id } = await params;

  const study = researchStudies.find(
    (item) => item.id === id
  );

  if (!study) {
    return createNotFoundMetadata(
      "Research study not found"
    );
  }

  return createPageMetadata({

    title: study.title,

    description: study.abstract,

    path: `/research/${study.id}`,

    keywords: [
      "Scientific Research",
      study.title,
      study.status,
      ...study.methodologies,
    ],

    type: "article",

  });

}


export default function ResearchPage({
  params,
}: ResearchPageProps) {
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

            <p>Preparing scientific research...</p>
          </div>
        </main>
      }
    >
      <ResearchContent params={params} />
    </Suspense>
  );
}

async function ResearchContent({
  params,
}: ResearchPageProps) {
  const { id } = await params;

  const study = researchStudies.find(
    (item) => item.id === id
  );

  if (!study) {
    notFound();
  }

  const related = researchStudies.filter(
    (item) => item.id !== study.id
  );

  return (
    <DetailPage
      canonicalPath={`/research/${study.id}`}
      title={study.title}
      subtitle={study.subtitle}
      eyebrow={`RESEARCH ${study.index} / ${study.status}`}
      color={study.color}
      breadcrumbs={[
        {
          label: "Research",
          href: "/research",
        },
      ]}
    >
      <div className="dm-detail-context">
        {study.status}

        {study.institution
          ? ` · ${study.institution}`
          : ""}
      </div>

      <MetricGrid metrics={study.metrics} />

      <ContentSection title="Research question">
        <blockquote className="dm-detail-quotation">
          {study.question}
        </blockquote>
      </ContentSection>

      <ContentSection title="Abstract">
        <p>{study.abstract}</p>
      </ContentSection>

      {study.objectives.length > 0 && (
        <ContentSection title="Research objectives">
          <EvidenceList items={study.objectives} />
        </ContentSection>
      )}

      {study.methodologies.length > 0 && (
        <ContentSection title="Methodological framework">
          <TechnologyList
            items={study.methodologies}
          />
        </ContentSection>
      )}

      {study.models.length > 0 && (
        <ContentSection title="Models & computational methods">
          <TechnologyList items={study.models} />
        </ContentSection>
      )}

      {study.workflow.length > 0 && (
        <ContentSection title="Research workflow">
          <ol className="dm-detail-workflow">
            {study.workflow.map((step, index) => (
              <li key={index}>
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </ContentSection>
      )}

      {study.contributions.length > 0 && (
        <ContentSection title="Contributions">
          <EvidenceList
            items={study.contributions}
          />
        </ContentSection>
      )}

      {study.findings.length > 0 && (
        <ContentSection title="Findings & observations">
          <EvidenceList items={study.findings} />
        </ContentSection>
      )}

      {study.limitations.length > 0 && (
        <ContentSection title="Scientific limitations">
          <EvidenceList
            items={study.limitations}
          />
        </ContentSection>
      )}

      {study.futureDirections.length > 0 && (
        <ContentSection title="Future research directions">
          <EvidenceList
            items={study.futureDirections}
          />
        </ContentSection>
      )}

      {Boolean(study.resources?.length) && (
        <ContentSection title="Research resources">
          <ResourceLinks
            items={study.resources}
          />
        </ContentSection>
      )}

      <ContentSection title="Related research">
        <PageDirectory
          items={related.map((item) => ({
            id: item.id,
            title: item.title,
            subtitle: item.subtitle,
            description: item.question,
            href: `/research/${item.id}`,
            category: item.status,
            color: item.color,
            index: item.index,
          }))}
        />
      </ContentSection>
    </DetailPage>
  );
}