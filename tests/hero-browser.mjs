import assert from "node:assert/strict";
import path from "node:path";
import { chromium } from "@playwright/test";

const url = process.argv[2] ?? "http://192.168.137.1:3000/";
const compact = process.argv[3] === "compact";
const mobile = compact || process.argv[3] === "mobile";
const customWidth = Number(process.argv[3]);
const category = process.argv[4] ?? "love";
const categoryIndex = { love: 0, fortune: 1, career: 2, future: 3 }[category];
const categoryCardCount = { love: 3, fortune: 1, career: 2, future: 3 }[category];
assert.notEqual(categoryIndex, undefined, `Unknown category: ${category}`);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: customWidth ? { width: customWidth, height: 900 } : mobile ? { width: compact ? 360 : 430, height: 860 } : { width: 1280, height: 900 } });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});
page.on("requestfailed", (request) => errors.push(`${request.url()}: ${request.failure()?.errorText}`));
page.on("response", (response) => {
  if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
});

try {
  await page.goto(url, { waitUntil: "domcontentloaded" });
  assert.equal(await page.locator(".site-header .brand-icon").evaluate((icon) => icon.tagName.toLowerCase()), "svg");
  assert.equal(await page.locator(".tile-top > svg").count(), 4, "Every category tile should have a vector arrow");
  assert.doesNotMatch(await page.locator(".category-grid").textContent(), /↗/u);
  const center = page.locator('.hero-card[data-position="center"]');
  const first = await center.getAttribute("aria-label");
  console.log("Initial card:", first);
  for (const expected of ["แสดงไพ่ดวงดาว", "แสดงไพ่ดวงจันทร์", "แสดงไพ่ดวงอาทิตย์"]) {
    await page.waitForFunction(
      (label) => document.querySelector('.hero-card[data-position="center"]')?.getAttribute("aria-label") === label,
      expected,
      { timeout: 8000 },
    );
    console.log("Next card:", await center.getAttribute("aria-label"));
  }
  await page.waitForFunction(() => !document.querySelector(".hero-visual.is-switching"));
  await page.getByRole("button", { name: "แสดงไพ่ดวงดาว" }).evaluate((button) => button.click());
  assert.equal(await center.getAttribute("aria-label"), "แสดงไพ่ดวงดาว");
  console.log("Viewport scroll:", await page.evaluate(() => ({ x: window.scrollX, y: window.scrollY })));
  await page.screenshot({
    path: path.join(process.env.LOCALAPPDATA, "Temp", "opencode", mobile ? "arcana-lan-mobile.png" : "arcana-lan-desktop.png"),
    fullPage: true,
  });
  await page.locator(".header-action").click();
  if (mobile) {
    await page.waitForTimeout(650);
    await page.screenshot({ path: path.join(process.env.LOCALAPPDATA, "Temp", "opencode", "arcana-form-mobile.png"), fullPage: true });
  }
  await page.locator('input[placeholder="เช่น มิน"]').fill("มิน");
  await page.locator('input[placeholder="วว"]').fill("15");
  await page.locator("select").selectOption("8");
  await page.locator('input[placeholder="พ.ศ."]').fill("2538");
  await page.locator(".form-submit").click();
  assert.match(await page.locator(".flow-content h1").textContent(), /มิน/);
  if (mobile) {
    await page.waitForTimeout(650);
    await page.screenshot({ path: path.join(process.env.LOCALAPPDATA, "Temp", "opencode", "arcana-category-mobile.png"), fullPage: true });
  }
  await page.locator(".flow-category").nth(categoryIndex).click();
  await page.locator(".pick-grid.shuffle").waitFor();
  assert.match(
    await page.locator(".pick-card").first().evaluate((card) => getComputedStyle(card).animationName),
    /deck-shuffle/,
  );
  assert.equal(await page.locator(".pick-card").first().isDisabled(), true);
  if (mobile) {
    await page.waitForTimeout(250);
    await page.screenshot({
      path: path.join(process.env.LOCALAPPDATA, "Temp", "opencode", compact ? "arcana-shuffle-compact.png" : "arcana-shuffle-mobile.png"),
      fullPage: true,
    });
  }
  await page.locator(".pick-grid.spread").waitFor({ timeout: 6000 });
  await page.waitForTimeout(1100);
  assert.equal(await page.locator(".pick-card").count(), 12);
  assert.equal(await page.locator(".pick-card-center").count(), 12);
  assert.equal(await page.locator(".pick-card-center").first().evaluate((icon) => icon.tagName.toLowerCase()), "svg");
  const cardBounds = await page.locator(".pick-card").evaluateAll((cards) =>
    cards.map((card) => {
      const bounds = card.getBoundingClientRect();
      return { left: bounds.left, right: bounds.right, top: bounds.top };
    }),
  );
  if (page.viewportSize().width <= 1100) {
    const grid = await page.locator(".pick-grid").evaluate((element) => ({
      columns: getComputedStyle(element).gridTemplateColumns.split(" ").length,
      rows: getComputedStyle(element).gridTemplateRows.split(" ").length,
      overflow: element.scrollWidth > element.clientWidth,
    }));
    const width = page.viewportSize().width;
    const expectedColumns = width <= 380 ? 2 : width <= 520 ? 3 : width <= 720 ? 4 : 6;
    assert.equal(grid.columns, expectedColumns, `Expected ${expectedColumns} cards per row at ${width}px`);
    assert.equal(grid.overflow, false, "Deck must not scroll horizontally");
    assert.equal(grid.rows, 12 / expectedColumns, "All cards should be arranged into complete rows");
  } else {
    assert.equal(cardBounds.every(({ left, right }) => left >= 0 && right <= page.viewportSize().width), true, `All twelve cards should be visible: ${JSON.stringify(cardBounds)}`);
  }
  assert.equal(cardBounds.every(({ left, right }) => left >= 0 && right <= page.viewportSize().width), true, "Cards must fit the viewport width");
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, "No horizontal overflow");
  await page.screenshot({
    path: path.join(process.env.LOCALAPPDATA, "Temp", "opencode", compact ? "arcana-pick-compact.png" : mobile ? "arcana-pick-mobile.png" : "arcana-pick-desktop.png"),
    fullPage: true,
  });
  for (const [order, index] of [0, 5, 11].slice(0, categoryCardCount).entries()) {
    await page.locator(".pick-card").nth(index).click();
    const focus = page.getByRole("dialog", { name: /ไพ่/ });
    await focus.waitFor();
    assert.equal(await focus.locator(".focus-back-sigil").evaluate((icon) => icon.tagName.toLowerCase()), "svg");
    assert.equal(await focus.locator(".primary-button").isVisible(), true);
    await page.getByRole("button", { name: "พลิกดูหลังไพ่" }).waitFor();
    if (order === 0) {
      await page.getByRole("button", { name: "พลิกดูหลังไพ่" }).click();
      await page.getByRole("button", { name: "พลิกดูหน้าไพ่" }).click();
      await page.locator(".focus-flip.face-up").waitFor();
      assert.equal(await page.locator(".focus-flip-front .tarot-artwork").count(), 1);
      assert.equal(await page.locator(".focus-flip").evaluate((card) => getComputedStyle(card).filter), "none", "Front illustration must be visible after flipping");
    }
    if (page.viewportSize().width <= 720 && order === 0) {
      await page.waitForTimeout(1200);
      await page.screenshot({
        path: path.join(process.env.LOCALAPPDATA, "Temp", "opencode", `arcana-flip-${page.viewportSize().width}.png`),
      });
    }
    await focus.getByRole("button", { name: order === categoryCardCount - 1 ? "ไปดูคำทำนายของเรา" : "เก็บไพ่ใบนี้ แล้วเลือกต่อ" }).click();
  }
  await page.locator(".result-card").first().waitFor({ timeout: 4000 });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), true, "Result page must not overflow horizontally");
  assert.match(await page.locator(".personal-reading").textContent(), /มิน/);
  assert.doesNotMatch(await page.locator(".personal-card-name").textContent(), /^ไพ่ของ/);
  assert.equal(await page.locator(".personal-composite .tarot-artwork").count(), categoryCardCount);
  const categoryPhrases = { love: "เรื่องความรัก", fortune: "เรื่องชีวิต", career: "เรื่องงานและเงิน", future: "เรื่องอนาคต" };
  assert.match(await page.locator(".personal-copy").textContent(), new RegExp(categoryPhrases[category]));
  await page.locator("#reading-question").fill("อยากคุยกับเขาเรื่องความรู้สึก");
  await page.getByLabel("อยากรู้ว่าจะเริ่มยังไง").check();
  await page.getByRole("button", { name: /ปรับคำอ่านให้ตรงกับเรื่องที่เล่า/ }).click();
  assert.match(await page.locator(".personal-tailored").textContent(), /อยากคุยกับเขาเรื่องความรู้สึก/);
  assert.match(await page.locator(".reading-sources").textContent(), /Major Arcana 22 ใบ/);
  assert.equal(await page.locator(".reading-sources a").count(), 3);
  assert.equal(await page.locator(".result-card").count(), categoryCardCount);
  assert.match(await page.locator(".result-card-copy").first().textContent(), /มิน/);
  assert.doesNotMatch((await page.locator(".reading-main").textContent()).replaceAll("เท่านั้น", ""), /ท่าน/);
  const savedReading = await page.evaluate(() => localStorage.getItem("arcana.first-readings.v1"));
  assert.match(await page.locator(".reading-play #play-question").textContent(), /./);
  await page.locator(".play-option").first().click();
  assert.equal(await page.locator(".play-option").first().getAttribute("aria-pressed"), "true");
  assert.match(await page.locator(".play-reply").textContent(), /./);
  await page.getByRole("button", { name: /คำถามถัดไป/ }).click();
  assert.match(await page.locator(".play-progress").textContent(), /02 \/ 09/);
  for (let question = 1; question < 8; question++) {
    await page.getByRole("button", { name: "ข้ามข้อนี้" }).click();
  }
  await page.getByRole("button", { name: "ดูคำตอบที่เลือก" }).click();
  assert.equal(await page.locator(".play-finish li").count(), 1);
  assert.equal(await page.evaluate(() => localStorage.getItem("arcana.first-readings.v1")), savedReading, "Playing must not change the locked cards");
  await page.getByRole("button", { name: /เล่นคำถามอีกครั้ง/ }).click();
  assert.equal(await page.locator(".play-progress").textContent().then((text) => /01 \/ 09/.test(text)), true);
  if (mobile) {
    await page.waitForTimeout(750);
    assert.equal(await page.locator(".reading-container").evaluate((element) => Math.round(element.getBoundingClientRect().left)), 0, "Reading must remain centered after selecting a bottom-row card");
    await page.screenshot({
      path: path.join(process.env.LOCALAPPDATA, "Temp", "opencode", "arcana-reading-mobile.png"),
      fullPage: true,
    });
  }
  const originalTitle = await page.locator(".personal-card-name").textContent();
  const originalCards = await page.locator(".result-card-copy h2").allTextContents();
  const originalDate = await page.locator(".result-content .flow-intro").textContent();
  assert.match(originalDate, /· \d{1,2} [ก-๙]+ \d{4}$/u);
  assert.doesNotMatch(originalDate, /\d{4}-\d{2}-\d{2}/);
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => !document.querySelector(".desktop-nav button:nth-child(2)")?.hasAttribute("disabled"));
  await page.locator(".header-action").click();
  await page.locator(".flow-category").nth(categoryIndex).click();
  await page.locator(".result-card").first().waitFor();
  assert.equal(await page.locator(".play-option[aria-pressed=true]").count(), 0, "Optional answers should not persist across reloads");
  assert.equal(await page.locator(".pick-grid").count(), 0, "The first reading must open directly, without choosing again");
  assert.equal(await page.locator(".personal-card-name").textContent(), originalTitle);
  assert.deepEqual(await page.locator(".result-card-copy h2").allTextContents(), originalCards);
  assert.equal(await page.locator(".result-content .flow-intro").textContent(), originalDate);
  assert.equal(await page.locator(".reading-locked").count(), 0, "No technical lock notice in the reading");
  await page.locator(".flow-nav button").click();
  await page.locator(".delete-link").click();
  assert.equal(await page.evaluate(() => localStorage.getItem("arcana.first-readings.v1")), null, "Deleting local data must also remove locked results");
  assert.equal(errors.length, 0, `Browser errors: ${errors.join("; ")}`);
  console.log("Autoplay and reading flow confirmed at", url);
} finally {
  await browser.close();
}
