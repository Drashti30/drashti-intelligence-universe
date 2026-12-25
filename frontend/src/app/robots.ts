import type { MetadataRoute } from "next";

import {
  absoluteUrl,
  isIndexingEnabled,
} from "@/config/seo";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Search Engine Crawling Configuration
   Version: 1.0

   Features:
   - Production-aware crawling
   - Development and staging protection
   - Automatic sitemap discovery
   - Internal API crawling restrictions

   Understand. Analyze. Activate.
   ========================================================= */


/* =========================================================
   01 — ROBOTS CONFIGURATION
   ========================================================= */

export default function robots(): MetadataRoute.Robots {

  /* Development and staging environments */

  if (!isIndexingEnabled) {

    return {
      rules: {
        userAgent: "*",

        disallow: "/",
      },
    };

  }


  /* Approved public production deployment */

  return {

    rules: [
      {
        userAgent: "*",

        allow: "/",

        disallow: [
          "/api/",
          "/__forms.html",
        ],
      },
    ],

    sitemap: absoluteUrl("/sitemap.xml"),

  };

}


/* =========================================================
   END — SEARCH ENGINE CRAWLING CONFIGURATION V1.0

   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE
   ========================================================= */