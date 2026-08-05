// Dev-only QA helper: clipped screenshot of a live page region, after reveals fire.
import { chromium } from "playwright";

const url = process.argv[2] ?? "http://localhost:3005/";
const [x, y, width, height] = (process.argv[3] ?? "0,0,1440,900").split(",").map(Number);
const out = process.argv[4] ?? ".qa/clip.png";
const vw = Number(process.argv[5] ?? 1440);
const scale = Number(process.argv[6] ?? 1);

const browser = await chromium.launch({ channel: "msedge" });
const context = await browser.newContext({
  viewport: { width: vw, height: 1000 },
  deviceScaleFactor: scale,
});
const page = await context.newPage();
await page.goto(url, { waitUntil: "networkidle" });

await page.evaluate(async () => {
  await new Promise((resolve) => {
    let pos = 0;
    const step = () => {
      pos += Math.round(window.innerHeight * 0.6);
      window.scrollTo(0, pos);
      if (pos < document.body.scrollHeight) setTimeout(step, 140);
      else {
        window.scrollTo(0, 0);
        setTimeout(resolve, 1500);
      }
    };
    step();
  });
});

await page.screenshot({ path: out, clip: { x, y, width, height } });
await browser.close();
console.log("wrote", out);
