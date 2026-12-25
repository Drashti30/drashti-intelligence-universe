import { Suspense } from "react";

import type { Metadata } from "next";

import { notFound } from "next/navigation";

import {
  createPageMetadata,
  createNotFoundMetadata,
} from "@/lib/seo/metadata";

import ExperimentRuntime
  from "@/components/lab/experiment-runtime";

import {
  laboratoryRoutes,
} from "@/config/laboratory-routes";

import {
  DetailPage,
  ContentSection,
  TechnologyList,
  PageDirectory,
} from "@/components/pages/detail-page";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Dedicated Computational Laboratory
   Version: 2.0

   Features:
   - Individual experiment routes
   - Static route generation
   - Page-specific SEO
   - Canonical URLs
   - Open Graph metadata
   - Breadcrumb structured data
   - Suspense and Cache Components compatibility
   - Dynamic computational experiments
   - Related experiment discovery

   Understand. Analyze. Activate.
   ========================================================= */


/* =========================================================
   01 — PAGE TYPE DEFINITIONS
   ========================================================= */

type LaboratoryPageProps = {

  params: Promise<{
    id: string;
  }>;

};


/* =========================================================
   02 — STATIC ROUTE GENERATION
   ========================================================= */

export function generateStaticParams() {

  return laboratoryRoutes.map((experiment) => ({

    id: experiment.id,

  }));

}


/* =========================================================
   03 — INDIVIDUAL LABORATORY SEO METADATA
   ========================================================= */

export async function generateMetadata({

  params,

}: LaboratoryPageProps): Promise<Metadata> {

  const { id } = await params;

  const experiment = laboratoryRoutes.find(

    (item) => item.id === id

  );


  /* Handle unavailable experiments */

  if (!experiment) {

    return createNotFoundMetadata(

      "Experiment not found"

    );

  }


  /* Generate experiment-specific metadata */

  return createPageMetadata({

    title: experiment.title,

    description: experiment.description,

    path: `/lab/${experiment.id}`,

    keywords: [

      "Interactive Data Science",

      "Computational Experiment",

      "Artificial Intelligence",

      experiment.category,

      ...experiment.concepts,

    ],

    type: "website",

  });

}


/* =========================================================
   04 — LABORATORY PAGE ENTRY POINT

   Suspense boundary preserves compatibility with
   Next.js Cache Components and asynchronous route data.
   ========================================================= */

export default function LaboratoryPage({

  params,

}: LaboratoryPageProps) {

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

            aria-live="polite"

          >

            <p className="dm-eyebrow">

              THE INTELLIGENCE UNIVERSE

            </p>

            <p>

              Preparing computational laboratory...

            </p>

          </div>

        </main>

      }

    >

      <LaboratoryContent params={params} />

    </Suspense>

  );

}


/* =========================================================
   05 — INDIVIDUAL LABORATORY CONTENT
   ========================================================= */

async function LaboratoryContent({

  params,

}: LaboratoryPageProps) {

  const { id } = await params;


  /* Locate the selected computational experiment */

  const experiment = laboratoryRoutes.find(

    (item) => item.id === id

  );


  /* Handle invalid laboratory routes */

  if (!experiment) {

    notFound();

  }


  /* Discover additional experiments */

  const related = laboratoryRoutes

    .filter((item) => item.id !== id)

    .slice(0, 3);


  /* =======================================================
     06 — LABORATORY PAGE PRESENTATION
     ======================================================= */

  return (

    <DetailPage

      canonicalPath={`/lab/${experiment.id}`}

      title={experiment.title}

      subtitle={experiment.subtitle}

      description={experiment.description}

      eyebrow={`LAB ${experiment.index} / ${experiment.category}`}

      color={experiment.color}

      breadcrumbs={[

        {
          label: "Laboratory",

          href: "/lab",
        },

      ]}

    >


      {/* ===============================================
          07 — SCIENTIFIC AND COMPUTATIONAL CONCEPTS
          =============================================== */}

      <ContentSection title="Concepts explored">

        <TechnologyList

          items={experiment.concepts}

        />

      </ContentSection>


      {/* ===============================================
          08 — LIVE COMPUTATIONAL EXPERIMENT

          Dynamically loads the appropriate experiment,
          including mathematical simulations, machine
          learning, live AI and model comparison.
          =============================================== */}

      <ExperimentRuntime

        id={experiment.id}

      />


      {/* ===============================================
          09 — RELATED EXPERIMENT DISCOVERY
          =============================================== */}

      <ContentSection title="Continue experimenting">

        <PageDirectory

          items={related.map((item) => ({

            id: item.id,

            title: item.title,

            subtitle: item.subtitle,

            description: item.description,

            href: `/lab/${item.id}`,

            category: item.category,

            color: item.color,

            index: item.index,

          }))}

        />

      </ContentSection>


    </DetailPage>

  );

}


/* =========================================================
   END — DEDICATED COMPUTATIONAL LABORATORY V2.0

   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Understand. Analyze. Activate.
   ========================================================= */