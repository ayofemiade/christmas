import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const WORDS =
  "Thank you for the soup in March, when I couldn't cook for myself.\n\nI think about it every time it snows.";

/** Writes a message on /send and makes its link. Gives the link. */
async function make(page: Page, { to = "Ada", text = WORDS, from = "Sam", style = "" } = {}) {
  await page.goto("/send");
  if (to) await page.getByLabel("Who is it for?").fill(to);
  await page.getByLabel("Your message").fill(text);
  if (from) await page.getByLabel("Your name, so they know it's you").fill(from);
  await page.getByRole("button", { name: "See how it looks" }).click();
  if (style) await page.getByRole("radio", { name: new RegExp(style) }).check();
  await page.getByRole("button", { name: "Create private link" }).click();
  await expect(page.getByRole("heading", { name: "Your light is ready" })).toBeVisible({
    timeout: 15_000,
  });
  return page.locator("#the-link").inputValue();
}
/** Opens a link as someone else would, on another device. */
async function receive(page: Page, link: string) {
  const other = await page
    .context()
    .browser()!
    .newContext({ ...test.info().project.use });
  const them = await other.newPage();
  await them.goto(link);
  return them;
}

test("a message is written, previewed, made into a link and read by someone else", async ({
  page,
}) => {
  test.setTimeout(60_000); // two browsers, a reload and a reply: slow on WebKit under load
  const link = await make(page, { style: "Tender" });
  expect(link).toMatch(/\/m#[A-Za-z0-9_-]{22}$/);
  const them = await receive(page, link);
  const envelope = them.getByRole("button", { name: "A message for Ada. Open it" });
  await expect(envelope).toBeVisible({ timeout: 15_000 });
  // nothing about the message is in the page until it is opened
  expect(await them.content()).not.toContain("soup");
  await envelope.click();
  await expect(them.getByText("From Sam")).toBeVisible({ timeout: 10_000 });
  await expect(them.locator(".light-text")).toHaveText(WORDS);
  await expect(them.locator(".light-letter")).toHaveAttribute("data-style", "tender");
  // again, after a reload: the same message
  await them.reload();
  await them.getByRole("button", { name: /A message for Ada/ }).click();
  await expect(them.locator(".light-text")).toHaveText(WORDS, { timeout: 10_000 });
  // answering: the name to answer is filled in, and nothing else
  await them.getByRole("link", { name: "Send one back" }).click();
  await expect(them.getByLabel("Who is it for?")).toHaveValue("Sam");
  await expect(them.getByLabel("Your message")).toHaveValue("");
});

test("a light can be taken back, and then its link says it is no longer on", async ({ page }) => {
  const link = await make(page, { to: "Kofi", from: "" });
  await page.goto("/yours");
  await expect(page.getByText("For Kofi")).toBeVisible();
  await page.getByRole("button", { name: "Take it back" }).first().click();
  await page.getByRole("button", { name: "Yes, take it back" }).click();
  await expect(page.getByText(/Taken back/)).toBeVisible();
  const them = await receive(page, link);
  await expect(them.getByRole("heading", { name: "This light is no longer on." })).toBeVisible({
    timeout: 15_000,
  });
});

test("invented, cut short and empty links all show the same page", async ({ page }) => {
  for (const link of ["/m#AAAAAAAAAAAAAAAAAAAAAA", "/m#short", "/m"]) {
    await page.goto(link);
    await expect(page.getByRole("heading", { name: "This light is no longer on." })).toBeVisible({
      timeout: 15_000,
    });
  }
});

test("words that can't be sent are kept and explained", async ({ page }) => {
  await page.goto("/send");
  const box = page.getByLabel("Your message");
  await box.fill("Look at www.example.com for the photos");
  await page.getByRole("button", { name: "See how it looks" }).click();
  await expect(page.getByText(/Web addresses can't go in a message/)).toBeVisible();
  await expect(box).toBeFocused();
  const long = "a ".repeat(330).trim();
  await box.fill(long);
  await expect(page.getByText("659 of 600")).toBeVisible();
  await page.getByRole("button", { name: "See how it looks" }).click();
  await expect(page.getByText(/The limit is 600, so take out about 59/)).toBeVisible();
  await expect(box).toHaveValue(long);
  // the draft survives a reload in this tab, after the "leave this page?" warning is accepted
  page.on("dialog", (dialog) => void dialog.accept());
  await page.reload();
  await expect(page.getByLabel("Your message")).toHaveValue(long);
});

test("the card is a picture of 1080 by 1350, made on this device", async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto("/send");
  await page.getByLabel("Your message").fill(WORDS);
  await page.getByRole("button", { name: "See how it looks" }).click();
  const link = page.getByRole("link", { name: "Keep the card instead" });
  await expect(link).toBeVisible({ timeout: 15_000 });
  const [file] = await Promise.all([page.waitForEvent("download"), link.click()]);
  const png = Buffer.from(
    await (await file.createReadStream()).toArray().then((parts) => Buffer.concat(parts)),
  );
  expect(png.subarray(1, 4).toString()).toBe("PNG");
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1080, 1350]);
});

test("message pages are kept out of search and pass on no address", async ({ page }) => {
  for (const path of ["/m", "/send", "/yours", "/take-back"]) {
    const answer = await page.goto(path);
    expect(answer!.headers()["x-robots-tag"]).toContain("noindex");
    expect(answer!.headers()["referrer-policy"]).toBe("no-referrer");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
  await page.goto("/m");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    "Someone left a light on for you",
  );
});

test("every step reads clearly to assistive technology", async ({ page }) => {
  test.setTimeout(90_000);
  const check = async () => {
    // Judge each step once it has settled: a heading halfway through fading in is not what anyone reads.
    await page.evaluate(() =>
      Promise.all(
        document
          .getAnimations()
          .filter((a) => a.effect?.getTiming().iterations !== Infinity)
          .map((a) => a.finished.catch(() => {})),
      ),
    );
    await page.waitForTimeout(400); // colour transitions
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
      .analyze();
    expect(
      violations.map((v) => `${v.id}: ${v.nodes[0]?.target} ${v.nodes[0]?.failureSummary}`),
    ).toEqual([]);
  };
  await page.goto("/send");
  await check();
  await page.getByLabel("Your message").fill(WORDS);
  await page.getByRole("button", { name: "See how it looks" }).click();
  await check();
  await page.getByRole("button", { name: "Create private link" }).click();
  await expect(page.getByRole("heading", { name: "Your light is ready" })).toBeVisible({
    timeout: 15_000,
  });
  await check();
  const them = await receive(page, await page.locator("#the-link").inputValue());
  const envelope = them.getByRole("button", { name: /A message for you/ });
  await expect(envelope).toBeVisible({ timeout: 15_000 });
  page = them;
  await check();
  await envelope.press("Enter");
  await expect(them.locator(".light-text")).toBeVisible({ timeout: 10_000 });
  await them.waitForTimeout(800);
  await check();
});

test("with less motion the envelope simply opens", async ({ browser }) => {
  test.setTimeout(60_000);
  const writer = await (
    await browser.newContext({ ...test.info().project.use, reducedMotion: "reduce" })
  ).newPage();
  const link = await make(writer);
  const them = await (
    await browser.newContext({ ...test.info().project.use, reducedMotion: "reduce" })
  ).newPage();
  await them.goto(link);
  await them.getByRole("button", { name: /A message for Ada/ }).click();
  await expect(them.locator(".light-text")).toBeVisible({ timeout: 2_000 });
  // never sized: no snow is drawn
  expect(await them.locator(".light-snow").evaluate((c: HTMLCanvasElement) => c.width)).toBe(300);
});

test("the end of the story leads to sending a light", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".journey-stage")).toHaveAttribute("data-ready", "true", {
    timeout: 20_000,
  });
  await page.keyboard.press("End");
  await expect(page.getByRole("link", { name: "Send a little light" })).toHaveAttribute(
    "href",
    "/send",
  );
});

test("without scripts, both pages say why and the envelope is not offered", async ({ browser }) => {
  const off = await (
    await browser.newContext({ ...test.info().project.use, javaScriptEnabled: false })
  ).newPage();
  await off.goto("/m#AAAAAAAAAAAAAAAAAAAAAA");
  await expect(off.getByText(/This message needs JavaScript to open/)).toBeVisible();
  await expect(off.getByRole("button", { name: /Open it/ })).toBeHidden();
  await off.goto("/send");
  await expect(off.getByText(/Writing a message needs JavaScript/)).toBeVisible();
});
