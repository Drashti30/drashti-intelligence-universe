import { createPageMetadata } from "@/lib/seo/metadata";

import type { Metadata } from "next";

import {
  researchStudies,
} from "@/config/research";

import {
  DetailPage,
  ContentSection,
  PageDirectory,
} from "@/components/pages/detail-page";


export const metadata: Metadata = createPageMetadata({
  title: "Scientific Research",

  description: "Explore Drashti Mehta's research in clinical AI, language model evaluation, knowledge-grounded intelligence and computational medical imaging.",

  path: "/research",
});


export default function ResearchDirectoryPage() {
  return (
    <DetailPage
      canonicalPath="/research"
      title="Beyond the known."
      subtitle="Scientific Research Observatory"
      breadcrumbLabel="Research"
      description="Investigating the reliability, foundations and scientific applications of computational intelligence."
      eyebrow="RESEARCH / SCIENTIFIC DISCOVERY"
    >
      <ContentSection title="Research investigations">
        <PageDirectory
          items={researchStudies.map((study) => ({
            id: study.id,
            title: study.title,
            subtitle: study.subtitle,
            description: study.abstract,
            href: `/research/${study.id}`,
            category: study.status,
            color: study.color,
            index: study.index,
          }))}
        />
      </ContentSection>
    </DetailPage>
  );
}