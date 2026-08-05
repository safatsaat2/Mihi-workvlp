// Dev-only QA helper: magnifies a region of the reference design for measurement.
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";

const file = process.argv[2];
const [x, y, width, height] = (process.argv[3] ?? "0,0,660,560").split(",").map(Number);
const scale = Number(process.argv[4] ?? 2);
const out = process.argv[5] ?? ".qa/ref-zoom.png";

const browser = await chromium.launch({ channel: "msedge" });
const context = await browser.newContext({
  viewport: { width: 1200, height: 1200 },
  deviceScaleFactor: scale,
});
const page = await context.newPage();
await page.goto(pathToFileURL(file).href, { waitUntil: "load" });
await page.waitForTimeout(400);

// Chromium renders a standalone image centred in a dark shell; measure it first.
const box = await page.locator("img").boundingBox();
await page.screenshot({
  path: out,
  clip: { x: (box?.x ?? 0) + x, y: (box?.y ?? 0) + y, width, height },
});

await browser.close();
console.log("wrote", out, "img box", box);
