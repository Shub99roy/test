import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createRequire } from "node:module";

const url = process.env.TEST_URL || "http://127.0.0.1:3000/";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
});
const errors = [];
try {
  const page = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 900 },
  });
  page.setDefaultTimeout(11000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url().slice(0, 125));
  });
  let requestedVideo = false;
  page.on("request", (r) => {
    if (r.resourceType() === "media") requestedVideo = true;
  });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const dialog = page.locator("dialog[open]");
  const close = async () => {
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await page.waitForTimeout(90);
  };
  const testAxe = async () => {
    const problems = await page.evaluate(async () =>
      (
        await window.axe.run(document, {
          runOnly: {
            type: "tag",
            values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
          },
        })
      ).violations.map((v) => [v.id, v.nodes.map((x) => x.target)]),
    );
    if (problems.length) errors.push(problems);
  };
  await page.addScriptTag({
    path: createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
  });
  await testAxe();
  console.log("1. Accessibility scan complete");
  const html = await page.evaluate(() =>
    [
      document.title,
      document.body.innerText,
      ...Array.from(document.links, (l) => l.href),
      ...Array.from(document.querySelectorAll("meta"), (m) => m.content),
      document.querySelector('script[type="application/ld+json"]')?.textContent,
    ].join(" "),
  );
  assert(!/kukreja|dubai-new|cpka|new delhi|1969|fire protection/i.test(html));
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.locator("summary").count(), 8);
  assert.equal(await page.locator("#sectors button").count(), 8);
  assert.equal(
    await page.locator('address a[href^="tel:"]').getAttribute("href"),
    "tel:+913368314311",
  );
  assert.equal(
    await page.locator('address a[href^="mailto:"]').getAttribute("href"),
    "mailto:chakrabortygroup@gmail.com",
  );
  assert.match(
    decodeURIComponent(
      await page.locator("address a[target]").getAttribute("href"),
    ),
    /Arrjavv Square, 95A, Elliot Road, Kolkata, 700016/,
  );
  assert(
    await page.evaluate(() =>
      Array.from(document.querySelectorAll('a[href^="#"]')).every(
        (a) => !!document.getElementById(a.hash.slice(1)),
      ),
    ),
  );
  console.log("2. Content, anchors and contact links passed");
  if (!url.startsWith("file:")) {
    const data = JSON.parse(
      await page.locator('script[type="application/ld+json"]').textContent(),
    );
    assert.equal(data.hasOfferCatalog.itemListElement.length, 8);
    assert.equal(data.address.postalCode, "700016");
    const robots = await (
      await page.request.get(new URL("/robots.txt", url).href)
    ).text();
    const sitemap = await (
      await page.request.get(new URL("/sitemap.xml", url).href)
    ).text();
    if (data.url) {
      assert(robots.includes(data.url + "/sitemap.xml"));
      assert(sitemap.includes("<loc>" + data.url + "/</loc>"));
      assert.equal(
        await page.locator("link[rel=canonical]").evaluate((n) => n.href),
        data.url + "/",
      );
    } else {
      assert.match(
        await page.locator("meta[name=robots]").getAttribute("content"),
        /noindex/,
      );
      assert(!sitemap.includes("<loc>"));
    }
    console.log("3. Structured data and domain policy passed");
  }
  for (const width of [320, 360, 375, 390, 430, 640, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 850 });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "Overflow at " + width,
    );
    assert(
      await page.evaluate(() =>
        [
          ...document.querySelectorAll(
            "header nav a, #sectors button, address, h1",
          ),
        ].every((n) => n.scrollWidth <= n.clientWidth + 2),
      ),
      "Clipping at " + width,
    );
  }
  console.log("4. Ten viewport widths passed");
  assert(!requestedVideo, "reduced motion should initially use the still");
  const video = page.locator("#home video");
  await button("Play background video").click();
  await page.waitForFunction(
    () => document.querySelector("video").currentTime > 0.15,
  );
  await button("Pause background video").click();
  assert(
    await video.evaluate(
      (v) => v.paused && v.muted && v.loop && Math.abs(v.duration - 24) < 0.1,
    ),
  );
  await button("Next scene").click();
  await page.waitForFunction(
    () => document.querySelector("video").currentTime >= 6,
  );
  await button("Previous scene").click();
  await page.waitForFunction(
    () => document.querySelector("video").currentTime < 1,
  );
  console.log(
    "5. Motion preferences, playback, pause and scene controls passed",
  );
  await button("Street frontage").click();
  await page.keyboard.press("ArrowLeft");
  await dialog.getByText("Hospital arrival", { exact: true }).waitFor();
  for (let i = 0; i < 9; i++) {
    await button("Next image").click();
    await page.waitForFunction(() =>
      [...document.querySelectorAll("dialog[open] img")].every(
        (img) => img.naturalWidth > 0,
      ),
    );
  }
  for (let k = 0; k < 3; k++) await button("Previous image").click();
  await button("Discuss a similar project").click();
  assert.equal(await dialog.locator("select").first().inputValue(), "Housing");
  await dialog.locator('input[autocomplete="name"]').fill("  ");
  await button("Review enquiry").click();
  assert(await dialog.locator("form").isVisible());
  await dialog.locator('input[autocomplete="name"]').fill("Test Visitor");
  await dialog.locator("textarea").fill("An apartment & common gardens");
  await button("Review enquiry").click();
  const draft = decodeURIComponent(
    await dialog.locator('a[href^="mailto:"]').getAttribute("href"),
  );
  assert(
    draft.includes("Test Visitor") &&
      draft.includes("An apartment & common gardens") &&
      draft.includes("Residential towers") &&
      draft.includes("chakrabortygroup@gmail.com"),
  );
  await button("Edit details").click();
  assert.equal(
    await dialog.locator("textarea").inputValue(),
    "An apartment & common gardens",
  );
  await testAxe();
  await close();
  console.log(
    "6. Nine studies, keyboard navigation, email review and form validation passed",
  );
  for (const row of await page.locator("details").all()) {
    await row.locator("summary").click();
    assert.equal(await page.locator("details[open]").count(), 1);
    assert(await row.locator("p").isVisible());
    await row.locator("button").click();
    const service = await dialog.locator("select").last().inputValue();
    assert((await row.locator("summary").textContent()).includes(service));
    await close();
  }
  console.log("7. All service disclosures passed");
  for (const card of await page.locator("#sectors button").all()) {
    await card.click();
    await dialog.waitFor();
    assert.equal(
      await dialog.locator("h3").textContent(),
      (await card.textContent()).trim(),
    );
    await dialog.getByRole("button", { name: "Discuss your project" }).click();
    assert.equal(
      await dialog.locator("select").first().inputValue(),
      (await card.textContent()).trim(),
    );
    await close();
  }
  console.log("8. All sector dialogs and email actions passed");
  await page.setViewportSize({ width: 390, height: 844 });
  await button("Open menu").click();
  await page.locator("#mobile-nav a").first().waitFor({ state: "visible" });
  await page.keyboard.press("Escape");
  await button("Open menu").click();
  await page.locator('#mobile-nav a[href="/expertise"]').click();
  await page.waitForURL("**/expertise");
  await page.waitForTimeout(120);
  assert(await button("Open menu").isVisible());
  await page
    .getByRole("heading", { level: 1, name: "Our expertise" })
    .waitFor();
  if (!(await page.evaluate(() => !!window.axe)))
    await page.addScriptTag({
      path: createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
    });
  await testAxe();
  console.log("9. Mobile menu, page navigation and Escape passed");
  await page.setViewportSize({ width: 1366, height: 768 });
  const contact = page.locator("header button").first();
  assert.equal(
    await contact.evaluate((n) => getComputedStyle(n).transitionDuration),
    "0s",
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const before = await contact.evaluate(
    (n) => getComputedStyle(n).backgroundColor,
  );
  await contact.hover();
  await page.waitForTimeout(400);
  assert.notEqual(
    await contact.evaluate((n) => getComputedStyle(n).backgroundColor),
    before,
  );
  assert.equal(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
    "smooth",
  );
  console.log("10. Hover and reduced motion passed");
  await page.goto(url, { waitUntil: "load" });
  await page.waitForFunction(
    () => document.querySelector("video").currentTime > 0.15,
  );
  await page.locator("#home video").evaluate((v) => (v.currentTime = 23.7));
  await page.waitForFunction(
    () => document.querySelector("video").currentTime < 2,
  );
  await page.locator("#home button[aria-haspopup]").click();
  await page.waitForFunction(() => document.querySelector("video").paused);
  await close();
  await page.waitForFunction(() => !document.querySelector("video").paused);
  console.log("11. Autoplay, automatic loop, dialog pause and resume passed");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
