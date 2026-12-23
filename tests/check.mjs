import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(4500);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  const url = process.env.URL || "http://127.0.0.1:5173/";
  await page.goto(url, { waitUntil: "networkidle" });
  const $ = (s) => page.locator(s);
  for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 850 });
    await page.evaluate(() => document.fonts.ready);
    for (const section of ["#home", "#contact", "footer"]) {
      const link = $(section + ' a[aria-label="LinkedIn"]');
      assert(await link.isVisible(), section + " LinkedIn at " + width);
      assert.equal(
        await link.getAttribute("href"),
        "https://www.linkedin.com/in/basanta-baskota-483358391/",
      );
    }
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    assert(
      await page.evaluate(() =>
        [...document.querySelectorAll(".tags span,.actions,.brand")].every(
          (node) => {
            const r = node.getBoundingClientRect();
            return r.left >= 0 && r.right <= innerWidth;
          },
        ),
      ),
      "hero " + width,
    );
    if (width < 1001) {
      await $(".menu").click();
      await $("header nav a").last().click();
      assert(!(await $("header nav").isVisible()));
    }
    await $(".service button").nth(1).click();
    assert((await $(".expanded").count()) <= 1);
    await $(".filters button").getByText("JavaScript", { exact: true }).click();
    assert.equal(await $(".project").count(), 2);
    await $(".filters button").first().click();
    await $(".project").first().click();
    await $("dialog .next").click();
    assert((await $("dialog img").getAttribute("src")).includes("pharmacy1"));
    await page.keyboard.press("Escape");
    await $("dialog").waitFor({ state: "detached" });
    console.log(width, "passed");
  }
  for (const link of await $('a[href^="#"]').evaluateAll((nodes) =>
    nodes.map((a) => a.hash),
  ))
    assert(await $(link).count());
  for (const image of await $("img").all())
    await image.evaluate((el) => {
      el.loading = "eager";
      return el.decode();
    });
  if (!process.env.URL) {
    await page.route("**/data/portfolio.ts*", async (route) => {
      const response = await route.fetch();
      await route.fulfill({
        response,
        body:
          (await response.text()) +
          '\nphotos.push(...projects.flatMap(p=>p.images.map(src=>({src,alt:p.name,category:p.tags[1]}))));const entry={title:"Fixture",organization:"Test",date:"Test",description:"Test",image:photos[0].src};education.push(entry);experience.push(entry);achievements.push(entry);',
      });
    });
    await page.reload({ waitUntil: "networkidle" });
    await $("#gallery .btn").click();
    assert.equal(await $(".photo").count(), 11);
    await $("#gallery .filters button").last().click();
    assert.equal(await $(".photo").count(), 4);
    await $(".photo").first().click();
    await page.keyboard.press("ArrowRight");
    assert((await $("dialog figcaption").innerText()).includes("2 / 4"));
    await page.keyboard.press("Escape");
    await $("#achievements button").click();
    await $("dialog .dismiss").click();
    assert.equal(await $("#journey article").count(), 2);
    console.log("Gallery, journey and certificate fixtures passed");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

