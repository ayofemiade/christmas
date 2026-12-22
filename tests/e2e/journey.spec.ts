import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { LENGTH, STEPS, WORDS } from "@/animation/journey";

const stage = (page: Page) => page.locator(".journey-stage");
const said = (page: Page, text: string) => page.locator(".journey-words", { hasText: text });
const step = (id: string) => STEPS.find((one) => one.id === id)!;
/** Puts the page at a place on the way, in screens. */
const go = (page: Page, s: number) =>
  page.evaluate(
    ([to, whole]) => {
      const way = document.querySelector<HTMLElement>(".journey")!.offsetHeight;
      const stage = document.querySelector<HTMLElement>(".journey-stage")!;
      const screen = stage.offsetHeight;
      // Whether the new place is complete is for the next frame to say.
      delete stage.dataset.still;
      scrollTo({ top: ((way - screen) * to) / whole, behavior: "instant" });
    },
    [s, LENGTH],
  );
const open = async (page: Page, path = "/") => {
  await page.goto(path);
  await expect(stage(page)).toHaveAttribute("data-ready", "true", { timeout: 20_000 });
};
/** A small grey copy of the stage, as it is now. */
const peek = (page: Page) =>
  page.evaluate(() => {
    const small = document.createElement("canvas");
    small.width = small.height = 48;
    const ink = small.getContext("2d")!;
    ink.drawImage(document.querySelector("canvas")!, 0, 0, 48, 48);
    return [...ink.getImageData(0, 0, 48, 48).data].filter((_, i) => i % 4 === 1);
  });
/** The same, once the picture is complete and at rest. */
const look = async (page: Page) => {
  await expect(stage(page)).toHaveAttribute("data-still", "true", { timeout: 45_000 });
  return peek(page);
};
const apart = (a: number[], b: number[]) =>
  a.reduce((sum, v, i) => sum + Math.abs(v - b[i]), 0) / a.length;

test("the opening shows the town, the title and how to go on, and asks for no press", async ({
  page,
}) => {
  await open(page);
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
  await expect(page.getByText("Scroll to come into town")).toBeInViewport();
  await expect(page.getByRole("button", { name: /continue|begin|next/i })).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
});

test("every passage is seen once, going on and going back", async ({ page }) => {
  test.setTimeout(180_000);
  await open(page);
  const there = async (i: number) => {
    const { from, to, text } = WORDS[i];
    await go(page, (from + Math.min(to, LENGTH)) / 2);
    await expect(said(page, text)).toBeVisible({ timeout: 10_000 });
    await expect
      .poll(() =>
        page
          .locator(".journey-words")
          .evaluateAll((all) => all.filter((el) => el.style.opacity === "1").length),
      )
      .toBe(1);
  };
  for (let i = 0; i < WORDS.length; i++) await there(i);
  for (let i = WORDS.length - 1; i >= 0; i -= 3) await there(i);
});

test("the camera follows the scroll and comes back to the same picture", async ({ page }) => {
  test.setTimeout(120_000);
  await open(page);
  const { start, len } = step("1.2-1.3");
  const at = async (s: number) => {
    await go(page, s);
    return look(page);
  };
  const near = await at(start + len * 0.3);
  const far = await at(start + len * 0.7);
  expect(apart(near, far)).toBeGreaterThan(4);
  expect(apart(near, await at(start + len * 0.3))).toBeLessThan(1.5);
});

test("people act at a place without any scrolling", async ({ page }) => {
  test.setTimeout(120_000);
  await open(page);
  const { start, len } = step("5.4b");
  await go(page, start - 0.05);
  const before = await look(page);
  await go(page, start + len * 0.95);
  // The acts play to their end without any more scrolling.
  await page.waitForTimeout(1500);
  expect(apart(before, await look(page))).toBeGreaterThan(0.4);
});

test("a jump to the end and back lands on the right places", async ({ page }) => {
  await open(page);
  await page.keyboard.press("End");
  await expect(said(page, "Who could use a little light from you?")).toBeVisible();
  await expect(stage(page)).toHaveAttribute("data-step", "6.5");
  await page.getByRole("link", { name: "Back to the beginning" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
  await expect(stage(page)).toHaveAttribute("data-step", "1.1b");
});

test("a link to a scene opens at that scene", async ({ page }) => {
  await open(page, "/#scene-3");
  await expect(stage(page)).toHaveAttribute("data-step", /^(2\.4b-3\.1a|3\.1a)$/);
});

test("the wheel and the keys scroll the page as on any other page", async ({ page, isMobile }) => {
  await open(page);
  await page.keyboard.press("Space");
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(200);
  if (isMobile) return; // no wheel on a phone
  const before = await page.evaluate(() => scrollY);
  await page.mouse.wheel(0, 300);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThanOrEqual(before + 250);
});

test("turning the screen keeps the place", async ({ page }) => {
  await open(page);
  const { width, height } = page.viewportSize()!;
  const { start, len } = step("3.2a");
  await go(page, start + len / 2);
  await expect(stage(page)).toHaveAttribute("data-step", "3.2a");
  await page.setViewportSize({ width: height, height: width });
  await expect(stage(page)).toHaveAttribute("data-ready", "true");
  await expect(stage(page)).toHaveAttribute("data-step", "3.2a");
});

test("at the bakery the near layer follows a mouse a little, and comes back when it leaves", async ({
  page,
  isMobile,
}) => {
  const layers: string[] = [];
  page.on("request", (r) => /-(front|behind)\./.test(r.url()) && layers.push(r.url()));
  await open(page);
  const { start, len } = step("2.2a");
  await go(page, start + len * 0.1);
  await look(page);
  if (isMobile) {
    // touch: nothing follows a finger, and the layers are never fetched
    expect(layers).toHaveLength(0);
    return;
  }
  const { width, height } = page.viewportSize()!;
  await page.mouse.move(width / 2, height / 2);
  await page.waitForTimeout(1500);
  const middle = await peek(page);
  await page.mouse.move(4, height / 2, { steps: 6 });
  await page.waitForTimeout(1800);
  expect(layers.length).toBeGreaterThan(0);
  await expect(stage(page)).toHaveAttribute("data-step", "2.2a");
  await page.evaluate(() =>
    document.documentElement.dispatchEvent(new PointerEvent("pointerleave")),
  );
  await page.waitForTimeout(2500);
  // back where it started: only the snow differs
  expect(apart(await peek(page), middle)).toBeLessThan(3);
});

test("without the drawings of the travels, the places still follow each other", async ({
  page,
}) => {
  await page.route("**/t/**", (route) => route.abort());
  await open(page);
  await go(page, step("3.2a").start + 0.3);
  await expect(said(page, "Why does that one have nothing on it?")).toBeVisible();
  await expect
    .poll(async () => Math.max(...(await peek(page))), { timeout: 15_000 })
    .toBeGreaterThan(120);
});

test("without any drawings, the town and every word are still there", async ({ page }) => {
  await page.route("**/map.json", (route) => route.abort());
  await page.goto("/");
  await expect(stage(page)).toHaveAttribute("data-failed", "true");
  await expect(page.locator(".journey-stage img")).toBeVisible();
  await go(page, WORDS[3].from + 0.4);
  await expect(said(page, WORDS[3].text)).toBeVisible();
});

test("less movement: places dissolve, no snow button, the same words", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page);
  await expect(page.getByRole("button", { name: /snow/ })).toHaveCount(0);
  const { start, len } = step("2.1b-2.2a");
  await go(page, start + len * 0.1);
  const a = await look(page);
  await go(page, start + len * 0.3);
  expect(apart(a, await look(page))).toBeLessThan(1); // no camera movement
  await go(page, LENGTH);
  await expect(said(page, "Who could use")).toBeVisible();
});

test("sound is off until it is asked for, and the snow can rest", async ({ page }) => {
  await open(page);
  const sound = page.locator(".journey-tools button").first();
  await expect(sound).toHaveText("Sound on");
  await sound.click();
  await expect(sound).toHaveText("Sound off");
  await sound.click();
  await expect(page.getByRole("button", { name: "Sound on" })).toBeVisible();
  await page.getByRole("button", { name: "Pause the snow" }).click();
  await expect(page.getByRole("button", { name: "Let it snow" })).toBeVisible();
});

for (const [name, id] of [
  ["the night", "3.2a"],
  ["the memory", "4.2a"],
  ["the end", "6.5"],
])
  test(`no accessibility failures in ${name}`, async ({ page }) => {
    test.setTimeout(90_000);
    await open(page);
    const { start, len } = step(id);
    await go(page, start + len * 0.7);
    await look(page);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations).toEqual([]);
  });

test("the old address of the story leads here, and the words have their own page", async ({
  page,
}) => {
  await page.goto("/story");
  await expect(page).toHaveURL(/\/$/);
  await page.goto("/read");
  for (const { text } of WORDS) await expect(page.locator("main")).toContainText(text);
});

test("without JavaScript there is the town, the title and a way to the words", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator('a[href="/read"]').first()).toBeAttached();
  await context.close();
});
