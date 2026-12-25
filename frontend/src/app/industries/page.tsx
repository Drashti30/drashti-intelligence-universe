import type { Metadata } from "next";

import IndustryExplorer
  from "@/components/industries/industry-explorer";

import {
  Breadcrumbs,
} from "@/components/pages/detail-page";


export const metadata: Metadata = {
  title: "Industry Intelligence",

  description:
    "Explore interdisciplinary applications of data science, artificial intelligence and business analytics across industries.",
};


export default function IndustriesPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="dm-container dm-detail-page"
    >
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