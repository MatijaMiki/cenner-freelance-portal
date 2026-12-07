// Renders the site logo as a looping GIF for emails: public/email/logo-<name>.gif, one per ground colour.
// Frames come from logo-frame.html (the real logo code, font and strip, at a chosen time), then ffmpeg
// builds one shared palette and the GIF. Needs Playwright (any install) and ffmpeg.
// Usage: PLAYWRIGHT=/path/to/node_modules/playwright node scripts/email-art/render_logo_gif.mjs
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '../../public/email');
const FPS = 12.5, SCALE = 3;
const GROUNDS = { paper: '#ffffff', mist: '#eef0f3' };   // white cards and signatures; the grey email ground

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: SCALE, viewport: { width: 400, height: 80 } });
for (const [name, bg] of Object.entries(GROUNDS)) {
  await page.goto(pathToFileURL(path.join(here, 'logo-frame.html')).href + `?bg=${encodeURIComponent(bg)}&scale=${SCALE}`);
  await page.evaluate(() => document.fonts.ready);
  const loop = await page.evaluate(() => window.LOOP);
  const frames = Math.round(loop * FPS);
  const dir = mkdtempSync(path.join(tmpdir(), 'cenner-logo-'));
  const logo = page.locator('#logo');
  for (let i = 0; i < frames; i++) {
    await page.evaluate(t => window.renderAt(t), i / FPS);
    await logo.screenshot({ path: path.join(dir, `f${String(i).padStart(3, '0')}.png`) });
  }
  const file = path.join(out, `logo-${name}.gif`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(dir, 'f%03d.png'),
    '-vf', 'split[a][b];[a]palettegen=max_colors=64:stats_mode=full[p];[b][p]paletteuse=dither=none',
    '-loop', '0', file]);
  execFileSync('cp', [path.join(dir, 'f000.png'), path.join(out, `logo-${name}.png`)]);   // still, for clients that freeze GIFs
  rmSync(dir, { recursive: true });
  console.log(file);
}
await browser.close();
