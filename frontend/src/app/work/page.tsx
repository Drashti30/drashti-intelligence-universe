import { BreadcrumbStructuredData } from "@/components/pages/structured-data";

import { createPageMetadata } from "@/lib/seo/metadata";

import type { Metadata } from "next";

import Link from "next/link";

import ExperienceArchive
  from "@/components/work/experience-archive";

import ProjectArchive
  from "@/components/work/project-archive";

import {
  Breadcrumbs,
} from "@/components/pages/detail-page";


export const metadata: Metadata = createPageMetadata({
  title: "Professional Work",

  description: "Explore Drashti Mehta's professional experience, technical contributions, analytical achievements and project case studies.",

  path: "/work",
});


export default function WorkPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="dm-container dm-detail-page"
    >
      <BreadcrumbStructuredData
        items={[
          {
            label: "Universe",
            href: "/",
          },
          {
            label: "Work",
            href: "/work",
          },
        ]}
      />

      <Breadcrumbs
        items={[]}
        current="Work"
      />

      <h1 className="dm-route-title">
        Professional Work
      </h1>

      <ExperienceArchive />

      <ProjectArchive />

      <div className="dm-route-actions">
        <Link
          href="/projects"
          className="dm-button dm-button-primary"
        >
          Explore individual case studies
        </Link>
      </div>
    </main>
  );
}