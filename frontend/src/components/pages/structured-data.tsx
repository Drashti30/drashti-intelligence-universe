import {
  siteConfig,
  absoluteUrl,
} from "@/config/seo";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Semantic Structured Data Architecture
   Version: 1.0

   Schema.org entities:
   - Person
   - WebSite
   - ProfilePage
   - BreadcrumbList

   Understand. Analyze. Activate.
   ========================================================= */


/* =========================================================
   01 — STRUCTURED DATA TYPES
   ========================================================= */

type StructuredDataValue = Record<string, unknown>;

type BreadcrumbItem = {
  label: string;
  href: string;
};


/* =========================================================
   02 — ENTITY IDENTIFIERS

   Persistent identifiers establish relationships
   between professional entities.
   ========================================================= */

const personId = `${absoluteUrl("/")}#person`;

const websiteId = `${absoluteUrl("/")}#website`;

const profilePageId = `${absoluteUrl("/about")}#profile`;


/* =========================================================
   03 — SAFE JSON-LD SERIALIZATION
   ========================================================= */

function serializeJsonLd(
  data: StructuredDataValue
): string {

  return JSON.stringify(data)
    .replace(/</g, "\\u003c");

}


/* =========================================================
   04 — UNIVERSAL STRUCTURED DATA COMPONENT
   ========================================================= */

export function StructuredData({
  data,
}: {
  data: StructuredDataValue;
}) {

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializeJsonLd(data),
      }}
    />
  );

}


/* =========================================================
   05 — PROFESSIONAL PERSON ENTITY
   ========================================================= */

const professionalPerson = {

  "@type": "Person",

  "@id": personId,

  name: siteConfig.author,

  alternateName: siteConfig.fullName,

  url: absoluteUrl("/about"),

  image: absoluteUrl(siteConfig.portrait),

  jobTitle: siteConfig.role,

  description:
    "Data Scientist working across artificial intelligence, machine learning, data engineering, analytics, scientific research and interdisciplinary innovation.",

  /* Verified professional profile */

  sameAs: [
    siteConfig.github,
  ],

  /* Academic institutions */

  alumniOf: [

    {
      "@type": "CollegeOrUniversity",

      name: "University of North Texas",

      url: "https://www.unt.edu/",
    },

    {
      "@type": "CollegeOrUniversity",

      name: "Gujarat Technological University",

      url: "https://www.gtu.ac.in/",
    },

  ],

  /* Academic qualifications */

  hasCredential: [

    {
      "@type": "EducationalOccupationalCredential",

      name: "Master of Science in Data Science",

      credentialCategory: "Master's Degree",

      recognizedBy: {
        "@type": "CollegeOrUniversity",

        name: "University of North Texas",
      },
    },

    {
      "@type": "EducationalOccupationalCredential",

      name: "Bachelor of Engineering in Information Technology",

      credentialCategory: "Bachelor's Degree",

      recognizedBy: {
        "@type": "CollegeOrUniversity",

        name: "Gujarat Technological University",
      },
    },

  ],

  /* Professional disciplines */

  knowsAbout: [

    "Data Science",

    "Artificial Intelligence",

    "Machine Learning",

    "Deep Learning",

    "Natural Language Processing",

    "Large Language Models",

    "Generative AI",

    "Language Model Evaluation",

    "Retrieval-Augmented Generation",

    "Data Engineering",

    "Data Architecture",

    "Data Analytics",

    "Business Intelligence",

    "Data Visualization",

    "Statistical Modeling",

    "Predictive Analytics",

    "Experimental Design",

    "Scientific Research",

    "Clinical Artificial Intelligence",

    "Software Engineering",

    "Object-Oriented Programming",

    "Data Structures and Algorithms",

    "System Design",

    "Business Strategy",

    "Management Consulting",

    "Technology Innovation",

    "Python",

    "SQL",

  ],

  knowsLanguage: [

    {
      "@type": "Language",

      name: "English",

      alternateName: "en",
    },

    {
      "@type": "Language",

      name: "Gujarati",

      alternateName: "gu",
    },

  ],

};


/* =========================================================
   06 — PROFESSIONAL WEBSITE ENTITY
   ========================================================= */

const professionalWebsite = {

  "@type": "WebSite",

  "@id": websiteId,

  name: siteConfig.name,

  alternateName: "Drashti Mehta Portfolio",

  url: absoluteUrl("/"),

  description: siteConfig.description,

  inLanguage: siteConfig.language,

  creator: {
    "@id": personId,
  },

  publisher: {
    "@id": personId,
  },

  about: {
    "@id": personId,
  },

};


/* =========================================================
   07 — HOMEPAGE PROFESSIONAL STRUCTURED DATA
   ========================================================= */

export function ProfessionalStructuredData() {

  return (

    <StructuredData
      data={{

        "@context": "https://schema.org",

        "@graph": [

          professionalPerson,

          professionalWebsite,

        ],

      }}
    />

  );

}


/* =========================================================
   08 — PROFESSIONAL PROFILE PAGE STRUCTURED DATA
   ========================================================= */

export function ProfileStructuredData() {

  return (

    <StructuredData
      data={{

        "@context": "https://schema.org",

        "@graph": [

          professionalPerson,

          professionalWebsite,

          {

            "@type": "ProfilePage",

            "@id": profilePageId,

            url: absoluteUrl("/about"),

            name: "About Drashti Mehta",

            description:
              "Professional identity, education, academic journey, technical expertise and interdisciplinary philosophy of Drashti Mehta.",

            inLanguage: siteConfig.language,

            isPartOf: {
              "@id": websiteId,
            },

            mainEntity: {
              "@id": personId,
            },

            author: {
              "@id": personId,
            },

          },

        ],

      }}
    />

  );

}


/* =========================================================
   09 — BREADCRUMB STRUCTURED DATA
   ========================================================= */

export function BreadcrumbStructuredData({
  items,
}: {
  items: readonly BreadcrumbItem[];
}) {

  if (items.length < 2) {
    return null;
  }

  return (

    <StructuredData
      data={{

        "@context": "https://schema.org",

        "@type": "BreadcrumbList",

        itemListElement: items.map(
          (item, index) => ({

            "@type": "ListItem",

            position: index + 1,

            name: item.label,

            item: absoluteUrl(item.href),

          })
        ),

      }}
    />

  );

}


/* =========================================================
   END — SEMANTIC STRUCTURED DATA ARCHITECTURE V1.0

   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Intelligence without boundaries.
   ========================================================= */