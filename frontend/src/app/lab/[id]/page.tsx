import { Suspense } from "react";

import type { Metadata } from "next";

import { notFound } from "next/navigation";

import ExperimentRuntime
  from "@/components/lab/experiment-runtime";

import {
  laboratoryRoutes,
} from "@/config/laboratory-routes";

import {
  DetailPage,
  ContentSection,
  TechnologyList,
  PageDirectory,
} from "@/components/pages/detail-page";


type LaboratoryPageProps = {
  params: Promise<{
    id: string;
  }>;
};


export function generateStaticParams() {
  return laboratoryRoutes.map((experiment) => ({
    id: experiment.id,
  }));
}


export async function generateMetadata({
  params,
}: LaboratoryPageProps): Promise<Metadata> {
  const { id } = await params;

  const experiment = laboratoryRoutes.find(
    (item) => item.id === id
  );

  if (!experiment) {
    return {
      title: "Experiment not found",
    };
  }

  return {
    title: experiment.title,

    description: experiment.description,

    keywords: [
      ...experiment.concepts,
      "Interactive Data Science",
      "Drashti Mehta",
    ],
  };
}


export default function LaboratoryPage({
  params,
}: LaboratoryPageProps) {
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

            <p>Preparing computational laboratory...</p>
          </div>
        </main>
      }
    >
      <LaboratoryContent params={params} />
    </Suspense>
  );
}

async function LaboratoryContent({
  params,
}: LaboratoryPageProps) {
  const { id } = await params;

  const experiment = laboratoryRoutes.find(
    (item) => item.id === id
  );

  if (!experiment) {
    notFound();
  }

  const related = laboratoryRoutes
    .filter((item) => item.id !== id)
    .slice(0, 3);

  return (
    <DetailPage
      title={experiment.title}
      subtitle={experiment.subtitle}
      description={experiment.description}
      eyebrow={`LAB ${experiment.index} / ${experiment.category}`}
      color={experiment.color}
      breadcrumbs={[
        {
          label: "Laboratory",
          href: "/lab",
        },
      ]}
    >
      <ContentSection title="Concepts explored">
        <TechnologyList
          items={experiment.concepts}
        />
      </ContentSection>

      <ExperimentRuntime id={experiment.id} />

      <ContentSection title="Continue experimenting">
        <PageDirectory
          items={related.map((item) => ({
            id: item.id,

            title: item.title,

            subtitle: item.subtitle,

            description: item.description,

            href: `/lab/${item.id}`,

            category: item.category,

            color: item.color,

            index: item.index,
          }))}
        />
      </ContentSection>
    </DetailPage>
  );
}