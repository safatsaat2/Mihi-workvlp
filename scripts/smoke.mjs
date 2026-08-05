// Dev-only QA helper: drives the interactive flows end to end and reports failures.
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3005";
const results = [];

const check = async (name, fn) => {
  try {
    await fn();
    results.push(`PASS  ${name}`);
  } catch (error) {
    results.push(`FAIL  ${name} — ${error.message.split("\n")[0]}`);
  }
};

const browser = await chromium.launch({ channel: "msedge" });

// --- desktop flows -----------------------------------------------------------
const desktop = await browser.newContext({ viewport: { width: 1440, height: 950 } });
const page = await desktop.newPage();

await check("header dropdown opens on hover", async () => {
  await page.goto(`${base}/`);
  await page.getByRole("button", { name: /^Service/ }).hover();
  await page.getByRole("link", { name: "Private Offices" }).first().waitFor({ state: "visible", timeout: 4000 });
});

await check("hero quote form validates then submits", async () => {
  await page.goto(`${base}/`);
  const form = page.locator("form").filter({ hasText: "Get Started" }).first();
  await form.getByRole("button", { name: "Get Started" }).click();
  await page.getByText(/required/i).first().waitFor({ timeout: 4000 });
  await form.getByLabel("First Name").fill("Ada");
  await form.getByLabel("Last Name").fill("Lovelace");
  await form.getByLabel("Email Address").fill("ada@example.com");
  await form.getByLabel("Location").fill("San Francisco");
  await form.getByRole("button", { name: "Get Started" }).click();
  await page.getByText(/thank|touch|received/i).first().waitFor({ timeout: 5000 });
});

await check("testimonial slider advances", async () => {
  await page.goto(`${base}/`);
  const region = page.locator("section").filter({ hasText: "What Our Clients Say" });
  const before = await region.locator("blockquote, p").first().innerText();
  await region.getByRole("button", { name: /next/i }).click();
  await page.waitForTimeout(600);
  const after = await region.locator("blockquote, p").first().innerText();
  if (before === after) throw new Error("quote did not change");
});

await check("pricing monthly/yearly toggle changes prices", async () => {
  await page.goto(`${base}/pricing`);
  const before = await page.getByText(/^\$\d/).first().innerText();
  await page.getByRole("button", { name: "Yearly" }).click();
  await page.waitForTimeout(400);
  const after = await page.getByText(/^\$\d/).first().innerText();
  if (before === after) throw new Error("price did not change");
});

await check("faq search + accordion", async () => {
  await page.goto(`${base}/faq`);
  await page.getByRole("searchbox").or(page.getByPlaceholder(/search/i)).first().fill("wifi");
  await page.waitForTimeout(500);
  const trigger = page.getByRole("button", { expanded: false }).first();
  await trigger.click();
  await page.getByRole("button", { expanded: true }).first().waitFor({ timeout: 4000 });
});

await check("gallery lightbox opens and closes", async () => {
  await page.goto(`${base}/gallery`);
  await page.getByRole("button", { name: /open/i }).first().click();
  const dialog = page.getByRole("dialog");
  await dialog.waitFor({ timeout: 4000 });
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden", timeout: 4000 });
});

await check("contact form validates then submits", async () => {
  await page.goto(`${base}/contact`);
  const form = page.locator("form").filter({ hasText: /send/i }).first();
  await form.getByRole("button", { name: /send/i }).click();
  await page.getByText(/required/i).first().waitFor({ timeout: 4000 });
  await form.getByLabel(/name/i).first().fill("Ada Lovelace");
  await form.getByLabel(/email/i).first().fill("ada@example.com");
  await form.getByLabel(/message/i).first().fill("I would like to see the private offices.");
  await form.getByRole("button", { name: /send/i }).click();
  await page.getByText(/thank|received|touch/i).first().waitFor({ timeout: 5000 });
});

await check("tour booking runs through to confirmation", async () => {
  await page.goto(`${base}/book-a-tour`);
  await page.getByRole("button", { name: /Private Office/ }).click();
  await page.getByRole("button", { name: /continue/i }).click();
  await page.locator("button").filter({ hasText: /^\d{1,2}$/ }).first().click();
  await page.getByRole("button", { name: /10:00/ }).click();
  await page.getByRole("button", { name: /continue/i }).click();
  await page.getByLabel(/name/i).first().fill("Ada Lovelace");
  await page.getByLabel(/email/i).first().fill("ada@example.com");
  await page.getByRole("button", { name: /confirm|book/i }).last().click();
  await page.waitForURL("**/book-a-tour/confirmation", { timeout: 8000 });
  await page.getByText(/ada@example\.com/i).first().waitFor({ timeout: 5000 });
});

await check("newsletter form accepts an email", async () => {
  await page.goto(`${base}/`);
  const footer = page.locator("footer");
  await footer.getByPlaceholder(/email/i).fill("ada@example.com");
  await footer.getByRole("button", { name: /subscribe/i }).click();
  await footer.getByText(/thank|subscribed|in\b/i).first().waitFor({ timeout: 5000 });
});

await desktop.close();

// --- mobile flows ------------------------------------------------------------
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } });
const mpage = await mobile.newPage();

await check("mobile drawer opens, expands a group and navigates", async () => {
  await mpage.goto(`${base}/`);
  await mpage.getByRole("button", { name: /menu/i }).click();
  const drawer = mpage.getByRole("dialog").or(mpage.locator("#mobile-menu"));
  await drawer.first().waitFor({ timeout: 4000 });
  await mpage.getByRole("button", { name: /^Service/ }).click();
  await mpage.getByRole("link", { name: "Private Offices" }).first().click();
  await mpage.waitForURL("**/services/private-offices", { timeout: 8000 });
});

await mobile.close();
await browser.close();

console.log(results.join("\n"));
console.log(results.some((r) => r.startsWith("FAIL")) ? "\nSome flows failed." : "\nAll flows passed.");
