// Draws the link preview images in public/og/ with the installed Google Chrome.
// Rerun with `npm run og` when a title, principle or drawing changes. The PNGs are committed,
// because the deploy runner has no Chrome.
// The dev server supplies the real demos, the titles and the font, so nothing is added to dist.
import { chromium } from '@playwright/test';
import { dev } from 'astro';
import { mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const HOME_DEMO = 'they-stall-at-a-choice';

/** The moment and slider value each drawing is taken at. */
const FRAMES = {
  'it-feels-slow': [4500, 2],
  'they-stall-at-a-choice': [5000, 4],
  'they-miss-the-control': [4500, 2],
  'they-quit-partway': [2400, 20],
  'they-forget-between-screens': [4500, 5],
  'they-didnt-notice-the-change': [5000, 2],
  'it-isnt-clear-what-belongs-together': [0, 12],
  'they-accept-whats-preset': [0, 2],
  'they-click-through-the-warning': [5000, 2],
  'it-isnt-clear-whats-tappable': [0, 1],
};

const root = fileURLToPath(new URL('..', import.meta.url));
const out = fileURLToPath(new URL('../public/og/', import.meta.url));

const server = await dev({ root, logLevel: 'error', server: { port: 4333 } });
let browser;
try {
  browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(`http://localhost:${server.address.port}/`, { waitUntil: 'networkidle' });

  const home = await page.evaluate(() => ({
    title: document.querySelector('h1').textContent.trim(),
    text: document.querySelector('main > p').textContent.trim(),
    entries: [...document.querySelectorAll('.problems a')].map((a) => ({
      id: a.getAttribute('href').slice(1),
      title: a.querySelector('.title').textContent.trim(),
      text: a.querySelector('.principle').textContent.trim(),
    })),
  }));

  const cards = [
    { name: 'home', demo: HOME_DEMO, title: home.title, text: home.text },
    ...home.entries.map(({ id, title, text }) => ({ name: id, demo: id, site: home.title, title, text })),
  ];

  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });

  for (const card of cards) {
    const frame = FRAMES[card.demo];
    if (!frame) throw new Error(`No frame for "${card.demo}" in scripts/og.mjs`);
    await page.evaluate(
      async ({ card, frame }) => {
        const { demos } = await import('/src/demos/index.ts');
        const demo = await demos[card.demo]();
        await Promise.all([400, 700].map((weight) => document.fonts.load(`${weight} 40px 'Atkinson Hyperlegible Next'`)));

        document.documentElement.style.background = '#f0f3f1';
        document.body.style.cssText = 'margin:0;padding:0;position:relative;width:1200px;height:630px;overflow:hidden';
        document.body.innerHTML = `
          <div data-drawing style="position:absolute;right:32px;top:30px;height:570px">${demo.svg(...frame)}</div>
          <p data-site style="position:absolute;left:64px;top:48px;margin:0;font-size:30px;line-height:1.3;color:#55605a"></p>
          <div data-column style="position:absolute;left:64px;top:0;height:630px;display:flex;flex-direction:column;justify-content:center">
            <h1 style="margin:0;font-size:76px;font-weight:700;line-height:1.1;text-wrap:balance;color:#17201c"></h1>
            <p style="margin:24px 0 0;font-size:34px;line-height:1.35;text-wrap:pretty;color:#55605a"></p>
          </div>`;
        const find = (selector) => document.querySelector(selector);
        find('[data-site]').textContent = card.site ?? '';
        find('h1').textContent = card.title;
        find('[data-column] p').textContent = card.text;

        // As tall as fits, but a short drawing is not let grow into the text.
        const svg = find('[data-drawing] svg');
        const { width, height } = svg.viewBox.baseVal;
        const scale = Math.min(570 / height, 460 / width);
        svg.style.cssText = `display:block;width:${width * scale}px;height:${height * scale}px`;
        const drawing = find('[data-drawing]');
        drawing.style.top = `${(630 - height * scale) / 2}px`;
        drawing.style.height = `${height * scale}px`;

        const column = find('[data-column]');
        column.style.width = `${Math.min(636, drawing.getBoundingClientRect().left - 24 - 64)}px`;

        const title = find('h1');
        const lines = Math.round(title.clientHeight / (76 * 1.1));
        if (lines > 3 || title.scrollWidth > title.clientWidth) throw new Error(`Title does not fit: ${card.title}`);
      },
      { card, frame },
    );
    await page.screenshot({ path: `${out}${card.name}.png` });
    console.log(`public/og/${card.name}.png`);
  }
} finally {
  await browser?.close();
  await server.stop();
}
