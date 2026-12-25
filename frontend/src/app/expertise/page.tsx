import type { Metadata } from "next";

import ExpertiseUniverse
  from "@/components/expertise/expertise-universe";

import {
  Breadcrumbs,
} from "@/components/pages/detail-page";


export const metadata: Metadata = {
  title: "Professional Expertise",

  description:
    "Explore Drashti Mehta's expertise in data science, artificial intelligence, engineering, analytics, visualization, research, strategy and innovation.",
};


export default function ExpertisePage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="dm-container dm-detail-page"
    >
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