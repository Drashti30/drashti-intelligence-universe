import { createPageMetadata } from "@/lib/seo/metadata";

import type { Metadata } from "next";

import {
  perspectiveArticles,
} from "@/config/perspectives";

import {
  DetailPage,
  ContentSection,
  PageDirectory,
} from "@/components/pages/detail-page";


export const metadata: Metadata = createPageMetadata({
  title: "Perspectives",

  description: "Essays by Drashti Mehta exploring artificial intelligence, data science, business strategy, research, innovation and human curiosity.",

  path: "/perspectives",
});


export default function PerspectivesPage() {
  return (
    <DetailPage
      canonicalPath="/perspectives"
      title="Beyond the Algorithm."
      subtitle="Perspectives & Insights"
      breadcrumbLabel="Perspectives"
      description="Exploring the intersections of intelligence, science, technology, business and human curiosity."
      eyebrow="PERSPECTIVES / EDITORIAL COLLECTION"
    >
      <ContentSection title="Explore perspectives">
        <PageDirectory
          items={perspectiveArticles.map((article) => ({
            id: article.id,
            title: article.title,
            subtitle: article.subtitle,
            description: article.excerpt,
            href: `/perspectives/${article.id}`,
            category: article.category,
            color: article.color,
            index: article.index,
          }))}
        />
      </ContentSection>
    </DetailPage>
  );
}