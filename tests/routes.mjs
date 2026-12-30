import assert from "node:assert/strict";
import { chromium } from "playwright";
import { createRequire } from "node:module";
const offline = process.env.TEST_URL?.startsWith("file:");
const url = process.env.TEST_URL || "http://127.0.0.1:3000/";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
});
try {
  const p = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(12500);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push([r.status(), r.url().slice(0, 120)]);
  });
  const open = async (path) => {
    await p.goto(offline ? url + "#" + path : new URL(path, url).href, {
      waitUntil: "domcontentloaded",
    });
    await p.locator("h1").waitFor();
    await p.evaluate(() => document.fonts.ready);
  };
  if (!offline) {
    const pending = new Set(["/"]),
      titles = new Set(),
      descriptions = new Set();
    const sitemap = await (
      await p.request.get(new URL("/sitemap.xml", url).href)
    ).text();
    const canonical = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (x) => x[1],
    );
    let n = 0;
    for (const path of pending) {
      await open(path);
      const result = await p.evaluate(() => ({
        title: document.title,
        description: document.querySelector('meta[name="description"]')
          ?.content,
        canonical: document.querySelector("link[rel=canonical]")?.href,
        h1: document.querySelectorAll("h1").length,
        links: Array.from(document.links, (a) => a.getAttribute("href")).filter(
          (x) => x.startsWith("/"),
        ),
        schema: JSON.parse(
          document.querySelector('script[type="application/ld+json"]')
            ?.textContent || "null",
        ),
      }));
      assert.equal(result.h1, 1, path);
      assert(result.title && !titles.has(result.title), path);
      assert(result.description && !descriptions.has(result.description), path);
      titles.add(result.title);
      descriptions.add(result.description);
      if (canonical.length) {
        assert(
          canonical.includes(result.canonical) &&
            new URL(result.canonical).pathname === path,
          path + " canonical",
        );
        if (path !== "/")
          assert.equal(
            result.schema[1].itemListElement.at(-1).item,
            result.canonical,
          );
      }
      for (const link of result.links) pending.add(link);
      if (
        process.env.CAPTURES &&
        [
          "/",
          "/projects",
          "/expertise/plumbing-design",
          "/studio",
          "/journal",
          "/projects/neighbourhood-clinic",
          "/sectors",
          "/sectors/healthcare",
          "/contact",
          "/directory",
        ].includes(path)
      ) {
        await p.waitForFunction(() =>
          [...document.images]
            .filter((i) => i.getBoundingClientRect().top < innerHeight)
            .every((i) => i.naturalWidth > 0),
        );
        await p.waitForTimeout(150);
        await p.screenshot({
          path: process.env.CAPTURES + path.replaceAll("/", "-") + ".jpg",
        });
      }
      for (const width of [320, 390, 768, 1024, 1440]) {
        await p.setViewportSize({ width, height: 900 });
        const overflow = await p.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        );
        if (overflow > 1) errors.push([path, width, overflow]);
      }
      if (
        n < 13 ||
        [
          "/projects/street-frontage",
          "/expertise/plumbing-design",
          "/sectors/healthcare",
          "/journal/reading-a-floor-plan-from-the-front-door",
        ].includes(path)
      ) {
        await p.addScriptTag({
          path: createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
        });
        const issues = await p.evaluate(async () =>
          (
            await window.axe.run({
              runOnly: {
                type: "tag",
                values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
              },
            })
          ).violations.map((x) => [x.id, x.nodes.map((n) => n.target)]),
        );
        if (issues.length) errors.push([path, issues]);
      }
      console.log(++n, path);
    }
    assert.equal(n, 44);
    if (canonical.length) assert.equal(n, canonical.length);
    const res = await p.request.get(new URL("/missing/page", url).href);
    assert.equal(res.status(), 404);
    console.log(
      "Verified all internal routes, unique titles and descriptions, responsive widths and 404",
    );
  }
  await open("/");
  await p.locator('header nav[aria-label=Main] a[href="/projects"]').click();
  await p
    .getByRole("heading", { name: "Project studies", exact: true })
    .waitFor();
  for (const [i, filter] of (
    await p.locator("button[aria-pressed]").all()
  ).entries()) {
    await filter.click();
    assert.equal(
      await p.locator('main a[href^="/projects/"]').count(),
      [9, 1, 1, 1, 1, 2, 1, 1, 1][i],
    );
  }
  await p.getByRole("button", { name: "Healthcare", exact: true }).click();
  await p.locator('main a[href="/projects/neighbourhood-clinic"]').click();
  await p.getByRole("button", { name: "Discuss a similar project" }).click();
  const selects = p.locator("dialog[open] select");
  assert.equal(await selects.first().inputValue(), "Healthcare");
  assert.equal(await selects.last().inputValue(), "Interior Design");
  await p.keyboard.press("Escape");
  await p.locator('footer a[href="/directory"]').click();
  await p.locator("#search").fill("plumbing");
  await p.locator('main a[href="/expertise/plumbing-design"]').click();
  await p.locator("main button").first().click();
  assert.equal(await selects.last().inputValue(), "Plumbing Design");
  await p.keyboard.press("Escape");
  await p.locator('footer a[href="/media"]').click();
  await p.locator("main video").evaluate((v) => v.play());
  await p.waitForFunction(
    () => document.querySelector("video")?.currentTime > 0.1,
  );
  await p.locator('footer a[href="/journal"]').click();
  await p.locator('main a[href^="/journal/"]').first().click();
  await p.locator("article").waitFor();
  await p.goBack();
  await p
    .getByRole("heading", { name: "Studio journal", exact: true })
    .waitFor();
  await p.setViewportSize({ width: 390, height: 844 });
  await p.getByRole("button", { name: "Open menu" }).click();
  await p.locator('#mobile-nav a[href="/contact"]').click();
  await p.locator("address").waitFor();
  console.log(
    "Filters, contextual enquiries, directory search, film, journal, browser back and mobile navigation passed",
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
