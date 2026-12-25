import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Automated Quality Assurance Suite v1.1
   ========================================================= */

test.beforeEach(async ({ page }) => {
  await page.goto("/");

  await expect(
    page.locator("#main-content")
  ).toBeVisible();
});

/* =========================================================
   01 — HOMEPAGE
   ========================================================= */

test("Homepage loads correctly", async ({ page }) => {
  await expect(
    page.locator("h1")
  ).toBeVisible();

  await expect(
    page.locator("#universe")
  ).toBeVisible();
});

test("Professional identity is displayed", async ({ page }) => {
  await expect(
    page.locator("#universe")
  ).toContainText("Data Scientist");
});

test("Academic qualifications are displayed", async ({ page }) => {
  const hero = page.locator("#universe");

  await expect(hero).toContainText(
    "University of North Texas"
  );

  await expect(hero).toContainText(
    "Gujarat Technological University"
  );
});

/* =========================================================
   02 — NAVIGATION
   ========================================================= */

test("All portfolio sections exist", async ({ page }) => {
  const sections = [
    "universe",
    "expertise",
    "work",
    "projects",
    "research",
    "industries",
    "lab",
    "perspectives",
    "about",
    "connect",
  ];

  for (const section of sections) {
    await expect(
      page.locator(`#${section}`)
    ).toHaveCount(1);
  }
});

test("Hero expertise link works", async ({ page }) => {
  await page
    .locator('#universe a[href="#expertise"]')
    .first()
    .click();

  await expect(page).toHaveURL(/#expertise$/);
});

test("Hero work link works", async ({ page }) => {
  await page
    .locator('#universe a[href="#work"]')
    .first()
    .click();

  await expect(page).toHaveURL(/#work$/);
});

/* =========================================================
   03 — MATHEMATICAL VISUALIZATIONS
   ========================================================= */

test("Mathematical visualizations render", async ({ page }) => {
  const selectors = [
    ".dm-constellation-svg",
    ".dm-expertise-orbit",
    ".dm-industry-network-svg",
  ];

  for (const selector of selectors) {
    const svg = page.locator(selector);

    await expect(svg).toBeVisible();

    expect(
      await svg.locator("circle").count()
    ).toBeGreaterThan(0);

    expect(
      await svg.innerHTML()
    ).not.toMatch(
      /(?:cx|cy|r|x|y)="(?:NaN|Infinity|-Infinity)"/
    );
  }
});

/* =========================================================
   04 — EXPERTISE UNIVERSE
   ========================================================= */

test("Eight expertise disciplines are displayed", async ({ page }) => {
  await expect(
    page.locator(".dm-expertise-selector")
  ).toHaveCount(8);
});

test("All expertise selections work", async ({ page }) => {
  const section = page.locator("#expertise");

  const buttons = section.locator(
    ".dm-expertise-selector"
  );

  for (let index = 0; index < 8; index++) {
    const button = buttons.nth(index);

    const title = await button
      .locator(".dm-expertise-selector-label")
      .innerText();

    await button.click();

    await expect(button).toHaveAttribute(
      "aria-pressed",
      "true"
    );

    await expect(
      section.locator(".dm-expertise-panel-title")
    ).toHaveText(title);

    await expect(
      section.locator(
        '.dm-expertise-selector[aria-pressed="true"]'
      )
    ).toHaveCount(1);
  }
});

/* =========================================================
   05 — PROFESSIONAL EXPERIENCE
   ========================================================= */

test("Professional experience section renders", async ({ page }) => {
  const section = page.locator("#work");

  await expect(section).toBeVisible();

  await expect(section).toContainText(
    "Spacebar"
  );
});

test("Experience filters are available", async ({ page }) => {
  const filters = page.locator(
    ".dm-experience-filters"
  );

  await expect(filters).toBeVisible();

  const count = await filters
    .getByRole("button")
    .count();

  expect(count).toBeGreaterThan(1);
});

test("Experience filter selection works", async ({ page }) => {
  const buttons = page
    .locator(".dm-experience-filters")
    .getByRole("button");

  const count = await buttons.count();

  for (let index = 0; index < count; index++) {
    await buttons.nth(index).click();

    await expect(
      buttons.nth(index)
    ).toHaveAttribute("aria-pressed", "true");
  }
});

/* =========================================================
   06 — PROJECT ARCHIVE
   ========================================================= */

test("Eight selected projects are displayed", async ({ page }) => {
  await expect(
    page.locator(".dm-project-card")
  ).toHaveCount(8);
});

test("Project case studies expand and collapse", async ({ page }) => {
  const cards = page.locator(".dm-project-card");

  await expect(cards).toHaveCount(8);

  const count = await cards.count();

  for (let index = 0; index < count; index++) {

    const card = cards.nth(index);

    const button = card
      .locator("button[aria-expanded]")
      .first();

    await expect(button).toBeVisible();

    const expanded =
      await button.getAttribute("aria-expanded");

    if (expanded === "true") {

      await button.click();

      await expect(button).toHaveAttribute(
        "aria-expanded",
        "false"
      );

    }

    await button.click();

    await expect(button).toHaveAttribute(
      "aria-expanded",
      "true"
    );

    await button.click();

    await expect(button).toHaveAttribute(
      "aria-expanded",
      "false"
    );

  }
});

test("Project filters work", async ({ page }) => {
  const buttons = page
    .locator(".dm-project-filters")
    .getByRole("button");

  const count = await buttons.count();

  expect(count).toBeGreaterThan(1);

  for (let index = 0; index < count; index++) {
    await buttons.nth(index).click();

    await expect(
      buttons.nth(index)
    ).toHaveAttribute("aria-pressed", "true");

    expect(
      await page.locator(".dm-project-card").count()
    ).toBeGreaterThan(0);
  }
});

/* =========================================================
   07 — RESEARCH OBSERVATORY
   ========================================================= */

test("Four research areas are displayed", async ({ page }) => {
  await expect(
    page.locator(".dm-research-selector")
  ).toHaveCount(4);
});

test("All research selections work", async ({ page }) => {
  const section = page.locator("#research");

  const buttons = section.locator(
    ".dm-research-selector"
  );

  const questions = new Set<string>();

  for (let index = 0; index < 4; index++) {
    await buttons.nth(index).click();

    await expect(
      buttons.nth(index)
    ).toHaveAttribute("aria-pressed", "true");

    const question = section.locator(
      ".dm-research-question-text"
    );

    await expect(question).not.toBeEmpty();

    questions.add(await question.innerText());

    await expect(
      section.locator(".dm-research-workflow-step")
    ).toHaveCount(4);
  }

  expect(questions.size).toBe(4);
});

test("Future research integrity is preserved", async ({ page }) => {
  const section = page.locator("#research");

  await section
    .locator(".dm-research-selector")
    .last()
    .click();

  await expect(
    section.locator(".dm-research-panel")
  ).toContainText("Research Interests");

  await expect(
    section.locator(".dm-research-panel")
  ).toContainText("No completed experiments");

  await expect(
    section.getByRole("heading", {
      name: "My Research Contributions",
    })
  ).toHaveCount(0);
});

/* =========================================================
   08 — INDUSTRY INTELLIGENCE EXPLORER
   ========================================================= */

test("Ten industry domains are displayed", async ({ page }) => {
  await expect(
    page.locator(".dm-industry-selector")
  ).toHaveCount(10);
});

test("All industry selections work", async ({ page }) => {
  const section = page.locator("#industries");

  const buttons = section.locator(
    ".dm-industry-selector"
  );

  for (let index = 0; index < 10; index++) {
    const button = buttons.nth(index);

    const title = await button
      .locator(".dm-industry-selector-title")
      .innerText();

    await button.click();

    await expect(button).toHaveAttribute(
      "aria-pressed",
      "true"
    );

    await expect(
      section.locator(".dm-industry-panel-title")
    ).toHaveText(title);
  }
});

test("Industry category filters work", async ({ page }) => {
  const section = page.locator("#industries");

  const filters = [
    {
      name: "Experience & Projects",
      count: 7,
    },
    {
      name: "Transferable & Future",
      count: 3,
    },
    {
      name: "All",
      count: 10,
    },
  ];

  for (const filter of filters) {
    await section
      .locator(".dm-industry-filters")
      .getByRole("button", {
        name: filter.name,
        exact: true,
      })
      .click();

    await expect(
      section.locator(".dm-industry-selector")
    ).toHaveCount(filter.count);
  }
});

/* =========================================================
   09 — THEME ENGINE
   ========================================================= */

test("Dark theme persists after refresh", async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem("dm-theme", "dark");
  });

  await page.reload();

  await expect(
    page.locator("html")
  ).toHaveAttribute("data-theme", "dark");
});

test("Light theme persists after refresh", async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem("dm-theme", "light");
  });

  await page.reload();

  await expect(
    page.locator("html")
  ).toHaveAttribute("data-theme", "light");
});

test("System theme follows browser preference", async ({ page }) => {
  await page.emulateMedia({
    colorScheme: "dark",
  });

  await page.evaluate(() => {
    localStorage.setItem("dm-theme", "system");
  });

  await page.reload();

  await expect(
    page.locator("html")
  ).toHaveAttribute("data-theme", "dark");

  await page.emulateMedia({
    colorScheme: "light",
  });

  await expect(
    page.locator("html")
  ).toHaveAttribute("data-theme", "light");
});

/* =========================================================
   10 — COMMAND PALETTE
   ========================================================= */

test("Command palette opens and closes", async ({ page }) => {
  await page
    .locator(".dm-command-trigger")
    .click();

  const dialog = page.locator(
    ".dm-command-dialog"
  );

  await expect(dialog).toBeVisible();

  await page.keyboard.press("Escape");

  await expect(dialog).toBeHidden();
});

test("Command palette keyboard shortcut works", async ({ page }) => {
  await page.keyboard.press("Control+k");

  await expect(
    page.locator(".dm-command-dialog")
  ).toBeVisible();

  await page.keyboard.press("Escape");

  await expect(
    page.locator(".dm-command-dialog")
  ).toBeHidden();
});

test("Command palette search works", async ({ page }) => {
  await page
    .locator(".dm-command-trigger")
    .click();

  const dialog = page.locator(
    ".dm-command-dialog"
  );

  await dialog.locator("input").fill("Python");

  await expect(dialog).toContainText("Expertise");
});

/* =========================================================
   11 — FOOTER & INTERNAL LINKS
   ========================================================= */

test("Footer renders correctly", async ({ page }) => {
  await expect(
    page.locator("footer")
  ).toBeVisible();
});

test("All internal anchor destinations exist", async ({ page }) => {
  const missingTargets = await page.evaluate(() => {
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(
        "a[href]"
      )
    );

    return links
      .filter((link) => {
        const url = new URL(
          link.href,
          window.location.href
        );

        return (
          url.origin === window.location.origin &&
          url.pathname === "/" &&
          url.hash.length > 1
        );
      })
      .filter((link) => {
        const id = decodeURIComponent(
          new URL(link.href).hash.slice(1)
        );

        return !document.getElementById(id);
      })
      .map((link) => link.getAttribute("href"));
  });

  expect(missingTargets).toEqual([]);
});

/* =========================================================
   12 — RESPONSIVE VIEWPORT TESTING
   ========================================================= */

const viewports = [
  {
    name: "Compact Mobile",
    width: 320,
    height: 568,
  },
  {
    name: "Modern Mobile",
    width: 390,
    height: 844,
  },
  {
    name: "Large Mobile",
    width: 430,
    height: 932,
  },
  {
    name: "Tablet",
    width: 768,
    height: 1024,
  },
  {
    name: "Laptop",
    width: 1366,
    height: 768,
  },
  {
    name: "Desktop",
    width: 1920,
    height: 1080,
  },
  {
    name: "Ultrawide",
    width: 2560,
    height: 1440,
  },
  {
    name: "4K",
    width: 3840,
    height: 2160,
  },
];

for (const viewport of viewports) {
  test(
    "Responsive layout: " + viewport.name,
    async ({ page }, testInfo) => {
      test.skip(
        testInfo.project.name !== "Chromium Desktop",
        "Viewport matrix runs in Chromium."
      );

      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      });

      await page.goto("/");

      await page.evaluate(() =>
        document.fonts.ready
      );

      const dimensions = await page.evaluate(() => ({
        documentWidth:
          document.documentElement.scrollWidth,

        viewportWidth:
          document.documentElement.clientWidth,
      }));

      expect(
        dimensions.documentWidth
      ).toBeLessThanOrEqual(
        dimensions.viewportWidth + 1
      );

      await page.screenshot({
        path: testInfo.outputPath(
          viewport.width + "px-homepage.png"
        ),

        fullPage: true,
      });
    }
  );
}

/* =========================================================
   13 — ACCESSIBILITY
   ========================================================= */

test("Light mode accessibility audit", async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem("dm-theme", "light");
  });

  await page.reload();

  const results = await new AxeBuilder({ page })
    .withTags([
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22aa",
    ])
    .analyze();

  expect(results.violations).toEqual([]);
});

test("Dark mode accessibility audit", async ({ page }) => {
  await page.evaluate(() => {
    localStorage.setItem("dm-theme", "dark");
  });

  await page.reload();

  const results = await new AxeBuilder({ page })
    .withTags([
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22aa",
    ])
    .analyze();

  expect(results.violations).toEqual([]);
});

/* =========================================================
   14 — HYDRATION & RUNTIME STABILITY
   ========================================================= */

test("No hydration or runtime errors", async ({ page }) => {
  const errors: string[] = [];

  page.on("pageerror", (error) => {
    errors.push(error.message);
  });

  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });

  await page.reload();

  await page
    .locator(".dm-expertise-selector")
    .last()
    .click();

  await page
    .locator(".dm-research-selector")
    .last()
    .click();

  await page
    .locator(".dm-industry-selector")
    .last()
    .click();

  expect(errors).toEqual([]);
});

/* =========================================================
   END — PORTFOLIO QUALITY ASSURANCE SUITE
   ========================================================= */