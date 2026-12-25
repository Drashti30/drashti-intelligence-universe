import type { Metadata } from "next";

import AboutSection
  from "@/components/about/about-section";

import ResumeSection
  from "@/components/documents/resume-section";

import {
  Breadcrumbs,
} from "@/components/pages/detail-page";

import {
  ProfileStructuredData,
  BreadcrumbStructuredData,
} from "@/components/pages/structured-data";

import {
  createPageMetadata,
} from "@/lib/seo/metadata";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Professional About Page
   Version: 2.0

   Understand. Analyze. Activate.
   ========================================================= */


/* =========================================================
   01 — PROFESSIONAL PAGE METADATA
   ========================================================= */

export const metadata: Metadata = createPageMetadata({

  title: "About",

  description:
    "Learn about Drashti Mehta's academic journey, professional philosophy, technical development, education, qualifications and interdisciplinary approach to data science and artificial intelligence.",

  path: "/about",

  keywords: [

    "About Drashti Mehta",

    "Data Scientist Biography",

    "University of North Texas",

    "Master of Science in Data Science",

    "Information Technology",

    "Professional Qualifications",

    "Artificial Intelligence Research",

    "Professional Education",

  ],

});


/* =========================================================
   02 — PROFESSIONAL ABOUT PAGE
   ========================================================= */

export default function AboutPage() {

  return (

    <main
      id="main-content"
      tabIndex={-1}
      className="dm-container dm-detail-page"
    >


      {/* Professional profile structured data */}

      <ProfileStructuredData />


      {/* Search engine breadcrumb information */}

      <BreadcrumbStructuredData
        items={[
          {
            label: "Universe",

            href: "/",
          },
          {
            label: "About",

            href: "/about",
          },
        ]}
      />


      {/* Accessible page navigation */}

      <Breadcrumbs
        items={[]}
        current="About"
      />


      {/* Professional page heading */}

      <h1 className="dm-route-title">

        About Drashti Mehta

      </h1>


      {/* Academic and professional identity */}

      <AboutSection />


      {/* Professional resume */}

      <ResumeSection />


    </main>

  );

}


/* =========================================================
   END — PROFESSIONAL ABOUT PAGE V2.0
   ========================================================= */