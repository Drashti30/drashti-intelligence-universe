import {
  defineConfig,
  devices,
} from "@playwright/test";

/* =========================================================
   DM INTELLIGENCE UNIVERSE
   Automated Quality Assurance Configuration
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

  reporter: [
    ["list"],
    ["html", { open: "never" }],
    [
      "json",
      {
        outputFile:
          "test-results/audit-results.json",
      },
    ],
  ],

  use: {
    baseURL: "http://localhost:3000",

    trace: "retain-on-failure",

    screenshot: "only-on-failure",

    video: "retain-on-failure",

    reducedMotion: "reduce",
  },

  projects: [
    {
      name: "Chromium Desktop",

      use: {
        ...devices["Desktop Chrome"],
      },
    },

    {
      name: "Firefox Desktop",

      use: {
        ...devices["Desktop Firefox"],
      },
    },

    {
      name: "WebKit Desktop",

      use: {
        ...devices["Desktop Safari"],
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

  webServer: {
    command: "npm run dev",

    url: "http://localhost:3000",

    reuseExistingServer: !process.env.CI,

    timeout: 120000,
  },
});