// Takes all documentation screenshots (1920x1080) from exampleSite.
//   npm run screenshots                 all
//   npm run screenshots -- gallery-     only names starting with "gallery-"
// Needs Hugo extended, and once: npx playwright install chromium
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const out = join(root, 'pages/public/screenshots');
const only = process.argv[2] ?? '';

// The section below a heading, right under the sticky header
const section = (id) => async (page) => {
  await page.locator(`#${id}`).evaluate((el) => scrollTo({ top: el.getBoundingClientRect().top + scrollY - 110, behavior: 'instant' }));
};
const gallery = (name, id = name, action) => [`gallery-${name}`, '/galleries/', async (page) => {
  await section(id)(page);
  await action?.(page);
}];

const shots = [
  ['home', '/'],
  ['slider-simple', '/', (page) => page.locator('.slider [data-next]').click()],
  ['menu-mega', '/', (page) => page.locator('.nav a', { hasText: 'Galleries' }).first().hover()],
  ['menu-mega-hover', '/', async (page) => {
    await page.locator('.nav a', { hasText: 'Galleries' }).first().hover();
    await page.locator('.mega a', { hasText: 'Honeycomb' }).hover();
  }],
  ['menu-mega-left', '/', async (page) => {
    await page.locator('.nav a', { hasText: 'Services' }).first().hover();
    await page.locator('.mega a', { hasText: 'Advice' }).hover();
  }],
  ['menu-nested', '/headers/', async (page) => {
    await page.locator('.nav a', { hasText: 'Headers' }).first().hover();
    await page.locator('.nav').getByText('Variants', { exact: true }).hover();
  }],
  ['menu-mobile', '/', (page) => page.locator('.burger').click(), { width: 390, height: 844 }],
  ['header-split', '/headers/split/'],
  ['header-center', '/headers/center/'],
  ['languages', '/de/services/'],
  ['layers', '/elements/', section('animations')],
  ['columns', '/elements/', section('columns')],
  ['images', '/elements/', section('images')],
  ['tiles', '/elements/', section('tiles')],
  ['tabs', '/elements/', section('tabs')],
  ['hero', '/headers/hero/'],
  ['overlay', '/headers/hero/', (page) => page.locator('.searchbar button').click()],
  ['teasers', '/elements/', section('teasers')],
  ['offers', '/elements/', section('offers')],
  ['reviews', '/elements/', section('reviews')],
  ['notice', '/events/'],
  ...['list', 'badge', 'cards', 'image', 'timeline', 'month'].map((name) => [`events-${name}`, '/events/', section(name)]),
  ['events-detail', '/events/', async (page) => {
    await section('list')(page);
    await page.locator('.events--list .event h3 button', { hasText: 'Live music' }).first().click();
  }],
  ...['cards', 'round', 'overlay', 'list', 'compact'].map((name) => [`team-${name}`, '/team/', async (page) => {
    await section(name)(page);
    if (name === 'overlay') await page.locator('.team--overlay .person').first().hover();
  }]),
  ['video', '/video/', section('youtube')],
  // Real tiles of OpenStreetMap, a handful per run
  ['map', '/elements/', async (page) => {
    await section('map')(page);
    await page.locator('.content .map__consent button').click();
    await page.locator('.map__marker').first().click();
  }],
  ['tour', '/tour/', async (page) => {
    await page.locator('.content .map').scrollIntoViewIfNeeded();
    await page.locator('.content .map__consent button').click();
  }],
  ...['features', 'faq', 'stats', 'callouts', 'cta', 'compare', 'logos', 'downloads'].map((name) => [name, '/blocks/', section(name)]),
  ...[['pricelist', 'menu'], ['pricing', 'packages'], ['table', 'comparison']].map(([name, id]) => [name, '/prices/', section(id)]),
  ...[['timeline', 'line'], ['steps', 'steps']].map(([name, id]) => [name, '/history/', section(id)]),
  ['news', '/news/'],
  ['form', '/contact/'],
  ['form-steps', '/forms/', async (page) => {
    const form = page.locator('#steps + form');
    for (const [name, value] of [['firstname', 'Alex'], ['lastname', 'Sample'], ['email', 'alex@example.org']]) await form.locator(`[name=${name}]`).fill(value);
    await form.locator('[data-next]').click();
    await form.locator('[name=position]').selectOption('Speculative application');
    await form.locator('[data-next]').click(); // shows the messages
    await section('steps')(page);
  }],
  ['form-columns', '/forms/', section('columns')],
  ['form-fields', '/forms/', async (page) => {
    await page.locator('#fields + form').getByText('Other', { exact: true }).click();
    await section('fields')(page);
  }],
  ...['classic', 'floating', 'minimal', 'dark-focus', 'guided-card', 'animated-float', 'surprise-motion']
    .map((name) => [`form-${name}`, '/forms/designs/', section(name)]),
  ['footer', '/elements/', async (page) => {
    await page.evaluate(() => scrollTo({ top: 1e6, behavior: 'instant' }));
    await page.locator('.footer .map__consent button').click();
  }],
  gallery('grid'),
  gallery('grid-square', 'grid-square', (page) => page.locator('#grid-square + .gallery .lb').nth(1).hover()),
  gallery('justified'),
  gallery('masonry'),
  gallery('carousel'),
  gallery('focus'),
  gallery('focus-side'),
  gallery('honeycomb', 'honeycomb', (page) => page.locator('#honeycomb + .gallery .lb').nth(6).hover()),
  gallery('diamond'),
  gallery('jigsaw', 'jigsaw', (page) => page.locator('#jigsaw + .gallery .lb').nth(7).hover()),
  gallery('scattered'),
  gallery('mosaic'),
  gallery('bubbles'),
  gallery('shattered'),
  gallery('magazine'),
  gallery('full'),
  ['lightbox', '/galleries/', async (page) => {
    await page.locator('#justified + .gallery .lb').first().click();
    await page.locator('.lightbox [data-next]').click();
  }],
].filter(([name]) => name.startsWith(only));

const port = await new Promise((resolve) => {
  const s = createServer().listen(0, () => { const { port } = s.address(); s.close(() => resolve(port)); });
});
const base = `http://localhost:${port}`;
const server = spawn('hugo', ['server', '-s', join(root, 'exampleSite'), '-p', String(port), '-b', base, '--disableLiveReload', '--quiet'], { stdio: 'inherit' });

let browser;
try {
  for (let i = 0; ; i++) {
    try { await fetch(base); break; } catch (e) { if (i > 100) throw e; await new Promise((r) => { setTimeout(r, 200); }); }
  }
  browser = await chromium.launch();
  const queue = [...shots];
  // Four pages at a time
  await Promise.all([1, 2, 3, 4].map(async () => {
    for (let shot; (shot = queue.shift());) {
      const [name, path, action, size] = shot;
      const page = await browser.newPage({ viewport: size ?? { width: 1920, height: 1080 } });
      await page.goto(base + path);
      await page.evaluate(async () => {
        document.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; });
        await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
      });
      await action?.(page);
      await page.waitForTimeout(2600); // entrance animations
      const file = join(out, `${name}.webp`);
      await sharp(await page.screenshot()).webp({ quality: 86 }).toFile(file);
      console.log(name);
      await page.close();
    }
  }));
} finally {
  await browser?.close();
  server.kill();
}
