import type { Metadata } from "next";

import AboutSection
  from "@/components/about/about-section";

import ResumeSection
  from "@/components/documents/resume-section";

import {
  Breadcrumbs,
} from "@/components/pages/detail-page";


export const metadata: Metadata = {
  title: "About Drashti Mehta",

  description:
    "Learn about Drashti Mehta's academic journey, professional philosophy, technical development, education and qualifications.",
};


export default function AboutPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="dm-container dm-detail-page"
    >
      <Breadcrumbs
        items={[]}
        current="About"
      />

      <h1 className="dm-route-title">
        About Drashti Mehta
      </h1>

      <AboutSection />

      <ResumeSection />
    </main>
  );
}