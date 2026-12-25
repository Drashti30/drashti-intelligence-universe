import { createPageMetadata } from "@/lib/seo/metadata";

import type { Metadata } from "next";

import { projects } from "@/config/projects";

import {
  DetailPage,
  ContentSection,
  PageDirectory,
} from "@/components/pages/detail-page";


export const metadata: Metadata = createPageMetadata({
  title: "Projects",

  description: "Explore Drashti Mehta's projects across artificial intelligence, data science, analytics, scientific research and engineering.",

  path: "/projects",
});


export default function ProjectsPage() {
  return (
    <DetailPage
      canonicalPath="/projects"
      title="Intelligence in practice."
      subtitle="The Project Archive"
      breadcrumbLabel="Projects"
      description="Explore interdisciplinary projects that connect analytical investigation, technical implementation and meaningful outcomes."
      eyebrow="WORK / PROJECT ARCHIVE"
    >
      <ContentSection title="Selected technical projects">
        <PageDirectory
          items={projects.map((project) => ({
            id: project.id,
            title: project.title,
            subtitle: project.subtitle,
            description: project.summary,
            href: `/projects/${project.id}`,
            category: project.category,
            color: project.color,
            index: project.index,
          }))}
        />
      </ContentSection>
    </DetailPage>
  );
}