// Dev-only QA helper: captures full-page screenshots at several viewports.
// Usage: node scripts/shots.mjs [baseUrl] [comma,separated,paths]
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3005";
const paths = (process.argv[3] ?? "/").split(",");
const viewports = [
  { name: "desktop", width: 1440, height: 1000 },
  { name: "laptop", width: 1280, height: 900 },
  { name: "tablet", width: 768, height: 1000 },
  { name: "mobile", width: 390, height: 844 },
];

const outDir = ".qa";
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({ channel: "msedge" });
const errors = [];

for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(`[${viewport.name}] console: ${message.text()}`);
    }
  });
  page.on("pageerror", (error) => {
    errors.push(`[${viewport.name}] pageerror: ${error.message}`);
  });

  for (const path of paths) {
    await page.goto(`${base}${path}`, { waitUntil: "networkidle", timeout: 60000 });
    // Trigger every scroll-reveal so the capture is not full of hidden blocks.
    await page.evaluate(async () => {
      await new Promise((resolve) => {
        let y = 0;
        const step = () => {
          y += Math.round(window.innerHeight * 0.6);
          window.scrollTo(0, y);
          if (y < document.body.scrollHeight) {
            setTimeout(step, 160);
          } else {
            window.scrollTo(0, 0);
            setTimeout(resolve, 1600);
          }
        };
        step();
      });
    });

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    if (overflow > 0) {
      errors.push(`[${viewport.name}] ${path} horizontal overflow: ${overflow}px`);
    }

    const slug = path === "/" ? "home" : path.replace(/\//g, "_").replace(/^_/, "");
    await page.screenshot({
      path: `${outDir}/${slug}-${viewport.name}.png`,
      fullPage: true,
    });
  }

  await context.close();
}

await browser.close();

if (errors.length > 0) {
  console.log("ISSUES:");
  errors.forEach((error) => console.log(" -", error));
} else {
  console.log("No console errors or horizontal overflow detected.");
}
