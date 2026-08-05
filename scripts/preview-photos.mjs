// Dev-only QA helper: renders a contact sheet of Unsplash photo ids so their
// subject matter can be confirmed before they are wired into the image registry.
import { chromium } from "playwright";

const ids = process.argv[2].split(",");
const out = process.argv[3] ?? ".qa/candidates.png";

const cells = ids
  .map(
    (id, i) => `<figure style="margin:0;width:300px">
      <img src="https://images.unsplash.com/${id}?w=600&q=70" style="width:300px;height:560px;object-fit:cover" />
      <figcaption style="font:12px/1.6 sans-serif;text-align:center">${i} · ${id}</figcaption>
    </figure>`,
  )
  .join("");

const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage({ viewport: { width: 300 * ids.length, height: 600 } });
await page.setContent(`<body style="margin:0;display:flex">${cells}</body>`);
await page.waitForLoadState("networkidle");
await page.screenshot({ path: out });
await browser.close();
console.log("wrote", out);
