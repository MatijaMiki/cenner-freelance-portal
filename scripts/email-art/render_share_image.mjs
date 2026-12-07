// Renders the link-preview / search image and the square logo from the real site logo (logo-frame.html:
// Press Start 2P wordmark, halftone mark, green strip), so Google and social cards show what the site shows.
//   public/og-cenner.png   1200 x 630, logo centred on the paper ground (og:image, twitter:image)
//   public/logo-512.png    512 x 512, the mark alone (schema.org Organization logo)
// Usage: PLAYWRIGHT=/path/to/node_modules/playwright node scripts/email-art/render_share_image.mjs
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const pub = path.resolve(here, '../../public');
const frame = pathToFileURL(path.join(here, 'logo-frame.html')).href;

const browser = await chromium.launch();

// share card: the logo at 5x, centred (a little right of centre, since the strip's open end reads as space)
const card = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await card.goto(`${frame}?bg=${encodeURIComponent('#eef0f3')}&scale=5`);
await card.evaluate(() => document.fonts.ready);
await card.addStyleTag({ content: `
  body { width: 1200px; height: 630px; display: flex; align-items: center; justify-content: center; }
  #logo { zoom: 5; margin-left: 110px; }` });
await card.evaluate(() => window.renderAt(1.1));
await card.screenshot({ path: path.join(pub, 'og-cenner.png') });

// square logo: the mark alone, full bleed
const sq = await browser.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 1 });
await sq.goto(`${frame}?bg=${encodeURIComponent('#0c1015')}`);
await sq.addStyleTag({ content: `#word { display: none } #logo { padding: 0 } #mark { width: 512px; height: 512px; display: block }` });
await sq.locator('#mark').screenshot({ path: path.join(pub, 'logo-512.png') });

await browser.close();
console.log('og-cenner.png, logo-512.png');
