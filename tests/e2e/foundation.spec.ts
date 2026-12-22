import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// The project's target is WCAG 2.2 level AA, so axe's extra best-practice rules are left out.
const WCAG_AA = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test("serves an accessible document shell with working CSS", async ({ page }) => {
  const pageErrors: Error[] = [];
  page.on("pageerror", (error) => pageErrors.push(error));

  const response = await page.goto("/");
  expect(response?.status()).toBeLessThan(500);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  // Tailwind's reset removes the browser's default 8px body margin.
  await expect(page.locator("body")).toHaveCSS("margin-top", "0px");

  const { violations } = await new AxeBuilder({ page }).withTags(WCAG_AA).analyze();
  expect(violations).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test("lets search engines in, but keeps private message pages out", async ({ request }) => {
  const body = await (await request.get("/robots.txt")).text();
  expect(body).toContain("Allow: /\n");
  expect(body).not.toMatch(/Disallow: \/\n/);
  for (const path of ["/api/", "/m", "/take-back", "/yours"])
    expect(body).toContain(`Disallow: ${path}\n`);
});
