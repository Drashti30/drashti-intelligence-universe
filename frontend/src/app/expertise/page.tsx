import { BreadcrumbStructuredData } from "@/components/pages/structured-data";

import { createPageMetadata } from "@/lib/seo/metadata";

import type { Metadata } from "next";

import ExpertiseUniverse
  from "@/components/expertise/expertise-universe";

import {
  Breadcrumbs,
} from "@/components/pages/detail-page";


export const metadata: Metadata = createPageMetadata({
  title: "Professional Expertise",

  description: "Explore Drashti Mehta's expertise in data science, artificial intelligence, engineering, analytics, visualization, research, strategy and innovation.",

  path: "/expertise",
});


export default function ExpertisePage() {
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
            label: "Expertise",
            href: "/expertise",
          },
        ]}
      />

      <Breadcrumbs
        items={[]}
        current="Expertise"
      />

      <h1 className="dm-route-title">
        Professional Expertise
      </h1>

      <ExpertiseUniverse />
    </main>
  );
}