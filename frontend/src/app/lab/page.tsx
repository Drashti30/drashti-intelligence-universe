import { createPageMetadata } from "@/lib/seo/metadata";

import type { Metadata } from "next";

import {
  laboratoryRoutes,
} from "@/config/laboratory-routes";

import {
  DetailPage,
  ContentSection,
  PageDirectory,
} from "@/components/pages/detail-page";


export const metadata: Metadata = createPageMetadata({
  title: "Intelligence Laboratory",

  description: "Interactive experiments in mathematics, machine learning, statistics, natural language processing and live browser-based artificial intelligence.",

  path: "/lab",
});


export default function LaboratoryDirectoryPage() {
  return (
    <DetailPage
      canonicalPath="/lab"
      title="Intelligence in motion."
      subtitle="The Computational Intelligence Laboratory"
      breadcrumbLabel="Laboratory"
      description="A space for mathematical exploration, scientific curiosity and real computational experimentation."
      eyebrow="LABORATORY / INTERACTIVE INTELLIGENCE"
    >
      <ContentSection title="Choose your experiment">
        <PageDirectory
          items={laboratoryRoutes.map((experiment) => ({
            id: experiment.id,

            title: experiment.title,

            subtitle: experiment.subtitle,

            description: experiment.description,

            href: `/lab/${experiment.id}`,

            category: experiment.category,

            color: experiment.color,

            index: experiment.index,
          }))}
        />
      </ContentSection>
    </DetailPage>
  );
}