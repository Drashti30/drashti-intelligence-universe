import {
  defineConfig,
  devices,
} from "@playwright/test";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Automated Quality Assurance Configuration
   Version: 2.0

   Features:
   - Development and production testing
   - Cross-browser compatibility
   - Mobile device emulation
   - Configurable test execution
   - Accessibility-friendly motion settings
   - Failure screenshots and video recordings
   - HTML and JSON audit reports
   ========================================================= */


/* =========================================================
   01 — TESTING ENVIRONMENT
   ========================================================= */

const isProduction =
  process.env.PLAYWRIGHT_PRODUCTION === "true";

const port = isProduction ? 3001 : 3000;

const baseURL = `http://localhost:${port}`;


/* =========================================================
   02 — PLAYWRIGHT CONFIGURATION
   ========================================================= */

export default defineConfig({

  testDir: "./tests",

  fullyParallel: false,

  forbidOnly: !!process.env.CI,

  retries: 0,

  workers: 2,

  timeout: 60000,

  expect: {
    timeout: 10000,
  },


  /* =======================================================
     03 — TEST REPORTING
     ======================================================= */

  reporter: [

    ["list"],

    [
      "html",
      {
        open: "never",
        outputFolder: "playwright-report",
      },
    ],

    [
      "json",
      {
        outputFile:
          "test-results/audit-results.json",
      },
    ],

  ],

  outputDir: "test-results/artifacts",


  /* =======================================================
     04 — GLOBAL BROWSER SETTINGS
     ======================================================= */

  use: {

    baseURL,

    trace: "retain-on-failure",

    screenshot: "only-on-failure",

    video: "retain-on-failure",

    reducedMotion: "reduce",

  },


  /* =======================================================
     05 — CROSS-BROWSER AND DEVICE MATRIX
     ======================================================= */

  projects: [

    {
      name: "Chromium Desktop",

      use: {
        ...devices["Desktop Chrome"],

        viewport: {
          width: 1440,
          height: 900,
        },
      },
    },

    {
      name: "Firefox Desktop",

      use: {
        ...devices["Desktop Firefox"],

        viewport: {
          width: 1440,
          height: 900,
        },
      },
    },

    {
      name: "WebKit Desktop",

      use: {
        ...devices["Desktop Safari"],

        viewport: {
          width: 1440,
          height: 900,
        },
      },
    },

    {
      name: "Android Mobile",

      use: {
        ...devices["Pixel 7"],
      },
    },

    {
      name: "iPhone Mobile",

      use: {
        ...devices["iPhone 13"],
      },
    },

  ],


  /* =======================================================
     06 — APPLICATION SERVER

     Development:
       npm run dev

     Production:
       npm run start -- --port 3001

     Production testing requires a successful build.
     ======================================================= */

  webServer: {

    command: isProduction
      ? `npm run start -- --port ${port}`
      : `npm run dev -- --port ${port}`,

    url: baseURL,

    reuseExistingServer: !process.env.CI,

    timeout: 120000,

  },

});


/* =========================================================
   END — QUALITY ASSURANCE CONFIGURATION V2.0

   Understand. Analyze. Activate.
   ========================================================= */