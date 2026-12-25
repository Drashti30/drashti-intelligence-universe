import { BreadcrumbStructuredData } from "@/components/pages/structured-data";

import { createPageMetadata } from "@/lib/seo/metadata";

import type { Metadata } from "next";

import IndustryExplorer
  from "@/components/industries/industry-explorer";

import {
  Breadcrumbs,
} from "@/components/pages/detail-page";


export const metadata: Metadata = createPageMetadata({
  title: "Industry Intelligence",

  description: "Explore interdisciplinary applications of data science, artificial intelligence and business analytics across industries.",

  path: "/industries",
});


export default function IndustriesPage() {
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
            label: "Industries",
            href: "/industries",
          },
        ]}
      />

      <Breadcrumbs
        items={[]}
        current="Industries"
      />

      <h1 className="dm-route-title">
        Industry Intelligence
      </h1>

      <IndustryExplorer />
    </main>
  );
}