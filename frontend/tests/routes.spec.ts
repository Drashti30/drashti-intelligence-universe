import {
  test,
  expect,
} from "@playwright/test";

import { projects } from "../src/config/projects";

import {
  researchStudies,
} from "../src/config/research";

import {
  laboratoryRoutes,
} from "../src/config/laboratory-routes";

import {
  perspectiveArticles,
} from "../src/config/perspectives";

import {
  siteConfig,
  publicRoutes,
} from "../src/config/seo";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Comprehensive Route Quality Assurance
   Version: 1.0

   Coverage:
   - All professional section pages
   - Individual project case studies
   - Scientific research pages
   - Computational laboratory experiments
   - Editorial perspectives
   - Page metadata and canonical URLs
   - Structured data
   - Responsive document dimensions
   - Invalid route handling
   ========================================================= */


type RouteDefinition = {

  path: string;

  category: string;

};


const routes: RouteDefinition[] = [

  ...publicRoutes.map((path) => ({
    path,
    category: "Professional",
  })),

  ...projects.map((project) => ({
    path: `/projects/${project.id}`,
    category: "Project",
  })),

  ...researchStudies.map((study) => ({
    path: `/research/${study.id}`,
    category: "Research",
  })),

  ...laboratoryRoutes.map((experiment) => ({
    path: `/lab/${experiment.id}`,
    category: "Laboratory",
  })),

  ...perspectiveArticles.map((article) => ({
    path: `/perspectives/${article.id}`,
    category: "Perspective",
  })),

];


function normalizeUrl(value: string): string {

  return new URL(value).href;

}


/* =========================================================
   01 — INDIVIDUAL ROUTE VERIFICATION
   ========================================================= */

test.describe("Professional route verification", () => {

  for (const route of routes) {

    test(
      `${route.category}: ${route.path}`,
      async ({ page }) => {

        const runtimeErrors: string[] = [];

        page.on("pageerror", (error) => {
          runtimeErrors.push(error.message);
        });


        /* Page availability */

        const response = await page.goto(
          route.path,
          {
            waitUntil: "domcontentloaded",
          }
        );

        expect(
          response?.status()
        ).toBe(200);


        /* Semantic page structure */

        await expect(
          page.locator("#main-content")
        ).toBeVisible();

        await expect(
          page.locator("h1").first()
        ).toBeVisible();


        /* Professional page title */

        await expect(page).toHaveTitle(
          /Drashti Mehta/
        );


        /* Canonical metadata */

        const canonical = page.locator(
          'link[rel="canonical"]'
        );

        await expect(canonical).toHaveCount(1);

        const canonicalHref =
          await canonical.getAttribute("href");

        expect(canonicalHref).toBeTruthy();

        expect(
          normalizeUrl(canonicalHref!)
        ).toBe(
          normalizeUrl(
            `${siteConfig.url}${route.path}`
          )
        );


        /* Search description */

        await expect(
          page.locator('meta[name="description"]')
        ).toHaveAttribute(
          "content",
          /\S/
        );


        /* Social sharing metadata */

        await expect(
          page.locator('meta[property="og:title"]')
        ).toHaveAttribute(
          "content",
          /\S/
        );

        await expect(
          page.locator('meta[property="og:image"]').first()
        ).toHaveAttribute(
          "content",
          /^https:\/\//
        );


        /* Local indexing protection */

        await expect(
          page.locator('meta[name="robots"]')
        ).toHaveAttribute(
          "content",
          /noindex/
        );


        /* Machine-readable structured data */

        const schemas = await page.locator(
          'script[type="application/ld+json"]'
        ).allTextContents();

        expect(
          schemas.length
        ).toBeGreaterThan(0);

        for (const schema of schemas) {

          expect(() => {
            JSON.parse(schema);
          }).not.toThrow();

        }


        /* Responsive document dimensions */

        await page.evaluate(
          () => document.fonts.ready
        );

        const dimensions = await page.evaluate(
          () => ({

            width:
              document.documentElement.scrollWidth,

            viewport:
              document.documentElement.clientWidth,

          })
        );

        expect(
          dimensions.width
        ).toBeLessThanOrEqual(
          dimensions.viewport + 1
        );


        /* Runtime stability */

        expect(runtimeErrors).toEqual([]);

      }
    );

  }

});


/* =========================================================
   02 — DIRECTORY LINK INTEGRITY
   ========================================================= */

const directories = [

  {
    path: "/projects",
    expected: projects.length,
  },

  {
    path: "/research",
    expected: researchStudies.length,
  },

  {
    path: "/lab",
    expected: laboratoryRoutes.length,
  },

  {
    path: "/perspectives",
    expected: perspectiveArticles.length,
  },

];


for (const directory of directories) {

  test(
    `Directory completeness: ${directory.path}`,
    async ({ page }) => {

      await page.goto(directory.path);

      const cards = page.locator(
        ".dm-page-directory-card"
      );

      await expect(cards).toHaveCount(
        directory.expected
      );

      const links = await cards
        .locator("h3 a")
        .evaluateAll((elements) =>
          elements.map((element) =>
            element.getAttribute("href")
          )
        );

      expect(
        new Set(links).size
      ).toBe(directory.expected);

      for (const link of links) {

        expect(link).toBeTruthy();

        expect(link).toMatch(
          new RegExp(`^${directory.path}/`)
        );

      }

    }
  );

}


/* =========================================================
   03 — INVALID ROUTE HANDLING
   ========================================================= */

const invalidRoutes = [

  "/invalid-portfolio-page",

  "/projects/nonexistent-project",

  "/research/nonexistent-research",

  "/lab/nonexistent-experiment",

  "/perspectives/nonexistent-article",

];


for (const path of invalidRoutes) {

  test(
    `Invalid route handling: ${path}`,
    async ({ page }) => {

      const response = await page.goto(path);

      expect(
        [200, 404]
      ).toContain(response?.status());

      await expect(
        page.locator("#main-content")
      ).toBeVisible();

      await expect(
        page.locator("h1").first()
      ).toContainText(
        /not found|not available|uncharted|lost|404|beyond the known universe/i
      );

      await expect(
        page.locator('a[href="/"]').first()
      ).toBeVisible();

      await expect(
        page.locator('meta[name="robots"]').first()
      ).toHaveAttribute(
        "content",
        /noindex/
      );

    }
  );

}


/* =========================================================
   04 — METADATA ENDPOINTS
   ========================================================= */

test("Robots endpoint is available", async ({ request }) => {

  const response = await request.get("/robots.txt");

  expect(response.status()).toBe(200);

  expect(
    response.headers()["content-type"]
  ).toContain("text/plain");

  expect(
    await response.text()
  ).toContain("Disallow: /");

});


test("XML sitemap endpoint is available", async ({ request }) => {

  const response = await request.get("/sitemap.xml");

  expect(response.status()).toBe(200);

  expect(
    response.headers()["content-type"]
  ).toContain("xml");

  expect(
    await response.text()
  ).toContain("<urlset");

});


test("Open Graph artwork is available", async ({ request }) => {

  const response = await request.get(
    "/opengraph-image"
  );

  expect(response.status()).toBe(200);

  expect(
    response.headers()["content-type"]
  ).toContain("image/png");

  const image = await response.body();

  expect(image.length).toBeGreaterThan(1000);

  expect(
    image.subarray(0, 8).toString("hex")
  ).toBe("89504e470d0a1a0a");

});


/* =========================================================
   END — COMPREHENSIVE ROUTE QUALITY ASSURANCE
   ========================================================= */