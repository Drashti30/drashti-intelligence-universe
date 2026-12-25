import { createPageMetadata, createNotFoundMetadata } from "@/lib/seo/metadata";

import { Suspense } from "react";

import type { Metadata } from "next";

import { notFound } from "next/navigation";

import {
  perspectiveArticles,
} from "@/config/perspectives";

import {
  DetailPage,
  ContentSection,
  Paragraphs,
  TechnologyList,
  PageDirectory,
  ResourceLinks,
} from "@/components/pages/detail-page";


type PerspectivePageProps = {
  params: Promise<{
    id: string;
  }>;
};


export function generateStaticParams() {
  return perspectiveArticles.map((article) => ({
    id: article.id,
  }));
}


export async function generateMetadata({
  params,
}: PerspectivePageProps): Promise<Metadata> {

  const { id } = await params;

  const article = perspectiveArticles.find(
    (item) => item.id === id
  );

  if (!article) {
    return createNotFoundMetadata(
      "Perspective not found"
    );
  }

  return createPageMetadata({

    title: article.title,

    description: article.excerpt,

    path: `/perspectives/${article.id}`,

    keywords: [
      article.category,
      ...article.tags,
    ],

    type: "article",

  });

}


export default function PerspectivePage({
  params,
}: PerspectivePageProps) {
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

            <p>Preparing editorial perspective...</p>
          </div>
        </main>
      }
    >
      <PerspectiveContent params={params} />
    </Suspense>
  );
}

async function PerspectiveContent({
  params,
}: PerspectivePageProps) {
  const { id } = await params;

  const article = perspectiveArticles.find(
    (item) => item.id === id
  );

  if (!article) {
    notFound();
  }

  const fullText = [
    ...article.introduction,

    ...article.sections.flatMap(
      (section) => section.paragraphs
    ),

    ...article.conclusion,
  ].join(" ");

  const wordCount = fullText
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .length;

  const readingMinutes = Math.max(
    1,
    Math.ceil(wordCount / 220)
  );

  const related = perspectiveArticles
    .filter((item) => item.id !== id)
    .sort(
      (a, b) =>
        Number(b.category === article.category) -
        Number(a.category === article.category)
    )
    .slice(0, 3);

  return (
    <DetailPage
      canonicalPath={`/perspectives/${article.id}`}
      title={article.title}
      subtitle={article.subtitle}
      description={article.excerpt}
      eyebrow={`PERSPECTIVES / ${article.category}`}
      breadcrumbLabel={`Article ${article.index}`}
      breadcrumbs={[
        {
          label: "Perspectives",
          href: "/perspectives",
        },
      ]}
      color={article.color}
    >
      <div className="dm-detail-author">
        <div className="dm-detail-author-avatar">
          DM
        </div>

        <div>
          <strong>Drashti Mehta</strong>

          <p>
            {readingMinutes} min read

            {article.publicationDate
              ? ` · ${article.publicationDate}`
              : ""}
          </p>
        </div>
      </div>

      <div className="dm-editorial-layout">
        <aside className="dm-editorial-contents">
          <nav aria-label="Article contents">
            <p className="dm-eyebrow">
              In this perspective
            </p>

            <ol>
              <li>
                <a href="#introduction">
                  Introduction
                </a>
              </li>

              {article.sections.map(
                (section, index) => (
                  <li key={index}>
                    <a href={`#section-${index + 1}`}>
                      {section.heading}
                    </a>
                  </li>
                )
              )}

              <li>
                <a href="#conclusion">
                  Conclusion
                </a>
              </li>
            </ol>
          </nav>
        </aside>

        <article className="dm-editorial-article">
          <ContentSection
            title="Introduction"
            id="introduction"
          >
            <Paragraphs
              items={article.introduction}
            />
          </ContentSection>

          {article.sections.map(
            (section, index) => (
              <ContentSection
                key={index}
                id={`section-${index + 1}`}
                title={section.heading}
              >
                <Paragraphs
                  items={section.paragraphs}
                />
              </ContentSection>
            )
          )}

          <ContentSection
            title="Conclusion"
            id="conclusion"
          >
            <Paragraphs
              items={article.conclusion}
            />
          </ContentSection>

          <ContentSection title="Topics">
            <TechnologyList items={article.tags} />
          </ContentSection>

          {article.externalPublication && (
            <ContentSection title="External publication">
              <ResourceLinks
                items={[
                  {
                    label:
                      `Read on ${article.externalPublication.platform}`,

                    href:
                      article.externalPublication.href,
                  },
                ]}
              />
            </ContentSection>
          )}
        </article>
      </div>

      <ContentSection title="Continue exploring">
        <PageDirectory
          items={related.map((item) => ({
            id: item.id,
            title: item.title,
            subtitle: item.subtitle,
            description: item.excerpt,
            href: `/perspectives/${item.id}`,
            category: item.category,
            color: item.color,
            index: item.index,
          }))}
        />
      </ContentSection>
    </DetailPage>
  );
}