import type { Metadata } from "next";

import {
  absoluteUrl,
  siteConfig,
  isIndexingEnabled,
} from "@/config/seo";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Professional Metadata Engine
   Version: 2.0

   Features:
   - Unique canonical URLs
   - Page-specific metadata
   - Production indexing controls
   - Editorial approval controls
   - Social sharing metadata
   - Open Graph and Twitter cards

   Understand. Analyze. Activate.
   ========================================================= */


type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
};


/* =========================================================
   01 — EDITORIAL INDEXING CONTROL
   ========================================================= */

const perspectivesApproved =
  process.env.SITE_PERSPECTIVES_APPROVED === "true";


/* =========================================================
   02 — PAGE-SPECIFIC INDEXING POLICY
   ========================================================= */

function canIndexPage(path: string): boolean {

  if (!isIndexingEnabled) {
    return false;
  }

  const isPerspective =
    path === "/perspectives" ||
    path.startsWith("/perspectives/");

  if (
    isPerspective &&
    !perspectivesApproved
  ) {
    return false;
  }

  return true;

}


/* =========================================================
   03 — METADATA GENERATION
   ========================================================= */

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = siteConfig.socialImage,
  imageAlt = "Drashti Mehta - The Intelligence Universe",
  type = "website",
}: PageMetadataOptions): Metadata {

  const canonical = absoluteUrl(path);

  const indexable = canIndexPage(path);

  const socialTitle = title.includes(siteConfig.author)
    ? title
    : `${title} | ${siteConfig.author}`;

  const imageUrl = absoluteUrl(image);


  return {

    /* Professional page identity */

    title,

    description,

    applicationName: siteConfig.name,

    creator: siteConfig.author,

    publisher: siteConfig.author,

    authors: [
      {
        name: siteConfig.author,
        url: absoluteUrl("/about"),
      },
    ],


    /* Search metadata */

    keywords: Array.from(
      new Set([
        ...siteConfig.keywords,
        ...keywords,
      ])
    ),


    /* Unique canonical URL */

    alternates: {
      canonical,
    },


    /* Page-specific indexing policy */

    robots: {

      index: indexable,

      follow: indexable,

      googleBot: {

        index: indexable,

        follow: indexable,

        "max-image-preview": "large",

        "max-snippet": -1,

        "max-video-preview": -1,

      },

    },


    /* Professional Open Graph metadata */

    openGraph: {

      title: socialTitle,

      description,

      url: canonical,

      siteName: siteConfig.name,

      locale: siteConfig.locale,

      type,

      images: [
        {
          url: imageUrl,

          alt: imageAlt,

          ...(image === siteConfig.socialImage
            ? {
                width: 1200,
                height: 630,
              }
            : {}),
        },
      ],

    },


    /* Twitter / X sharing metadata */

    twitter: {

      card: "summary_large_image",

      title: socialTitle,

      description,

      images: [
        {
          url: imageUrl,
          alt: imageAlt,
        },
      ],

    },

  };

}


/* =========================================================
   04 — NOT FOUND METADATA
   ========================================================= */

export function createNotFoundMetadata(
  title: string
): Metadata {

  return {

    title,

    robots: {
      index: false,
      follow: false,

      googleBot: {
        index: false,
        follow: false,
      },
    },

  };

}


/* =========================================================
   END — PROFESSIONAL METADATA ENGINE V2.0
   ========================================================= */