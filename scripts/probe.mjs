// Dev-only QA helper: inspects the element at a page coordinate and clips a region.
import { chromium } from "playwright";

const url = process.argv[2] ?? "http://localhost:3005/";
const x = Number(process.argv[3] ?? 8);
const y = Number(process.argv[4] ?? 230);

const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto(url, { waitUntil: "networkidle" });

const info = await page.evaluate(
  ([px, py]) => {
    const stack = document.elementsFromPoint(px, py).slice(0, 5);
    return stack.map((el) => {
      const rect = el.getBoundingClientRect();
      return {
        tag: el.tagName,
        cls: el.className?.toString().slice(0, 140),
        rect: `${Math.round(rect.x)},${Math.round(rect.y)} ${Math.round(rect.width)}x${Math.round(rect.height)}`,
      };
    });
  },
  [x, y],
);

console.log(JSON.stringify(info, null, 2));

await page.screenshot({ path: ".qa/clip-hero.png", clip: { x: 0, y: 0, width: 1440, height: 800 } });
await browser.close();
