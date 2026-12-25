import type { MetadataRoute } from "next";

import {
  absoluteUrl,
  publicRoutes,
  isIndexingEnabled,
} from "@/config/seo";

import { projects } from "@/config/projects";

import { researchStudies } from "@/config/research";

import { laboratoryRoutes } from "@/config/laboratory-routes";

import { perspectiveArticles } from "@/config/perspectives";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Automatic XML Sitemap
   Version: 1.0

   Features:
   - Automatic route discovery from configurations
   - Canonical production URLs
   - Production-aware indexing
   - Duplicate URL prevention
   - Editorial publication controls

   Understand. Analyze. Activate.
   ========================================================= */


/* =========================================================
   01 — EDITORIAL PUBLICATION CONTROL

   Enable after reviewing and approving all six
   Perspectives articles for public publication.
   ========================================================= */

const includePerspectives =
  process.env.SITE_PERSPECTIVES_APPROVED === "true";


/* =========================================================
   02 — AUTOMATIC SITEMAP GENERATION
   ========================================================= */

export default function sitemap():
  MetadataRoute.Sitemap {

  /* Protect development and staging environments */

  if (!isIndexingEnabled) {
    return [];
  }


  /* Core professional website pages */

  const corePages = publicRoutes.filter(
    (path) =>
      includePerspectives ||
      path !== "/perspectives"
  );


  /* Individual professional project pages */

  const projectPages = projects.map(
    (project) => `/projects/${project.id}`
  );


  /* Individual scientific research pages */

  const researchPages = researchStudies.map(
    (study) => `/research/${study.id}`
  );


  /* Individual computational experiments */

  const laboratoryPages = laboratoryRoutes.map(
    (experiment) => `/lab/${experiment.id}`
  );


  /* Approved editorial articles */

  const perspectivePages = includePerspectives
    ? perspectiveArticles.map(
        (article) => `/perspectives/${article.id}`
      )
    : [];


  /* Combine all approved public routes */

  const allRoutes = [

    ...corePages,

    ...projectPages,

    ...researchPages,

    ...laboratoryPages,

    ...perspectivePages,

  ];


  /* Remove duplicate URLs */

  const uniqueRoutes = Array.from(
    new Set(allRoutes)
  );


  /* Generate canonical sitemap entries */

  return uniqueRoutes.map((path) => ({

    url: absoluteUrl(path),

  }));

}


/* =========================================================
   END — AUTOMATIC XML SITEMAP V1.0

   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE
   ========================================================= */