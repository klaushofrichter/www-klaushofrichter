import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app';
import { links } from '../src/links';

// The recipes hub at /recipes (sites/recipes): one page that links to every
// recipe mini-site, while those stay where they are. Its QR code points at
// https://klaushofrichter.net/recipes, which Squarespace forwards to the www
// address, so /recipes must reach the page too.
const RECIPES = [
  { path: '/chili/', title: 'Chili con “Carne”' },
  { path: '/chocolate-cake/', title: 'Chocolate Cherry Cake' },
  { path: '/beet-fig-salad/', title: 'Red Beet &amp; Fig Salad' },
  { path: '/banana-bread/', title: 'Gluten-Free Banana Bread' },
];

describe('the /recipes hub', () => {
  it('serves its page at /recipes/ without signing in', async () => {
    const response = await request(createApp()).get('/recipes/');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/html/);
    expect(response.text).toContain('<html lang="en">');
    expect(response.text).toContain('<title>Klaus’s Recipes</title>');
  });

  it('links every recipe page, back home, and nowhere else', async () => {
    const page = (await request(createApp()).get('/recipes/')).text;
    const hrefs = [...page.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]);

    expect(hrefs.sort()).toEqual(['/', '/', ...RECIPES.map((r) => r.path)].sort());
    for (const { title } of RECIPES) expect(page, title).toContain(`<h2>${title}</h2>`);
  });

  // Each entry has its one-line description. (These were the home-page card abstracts
  // until 2026-12-08, when the individual recipe cards left the home page.)
  it('describes each recipe in one line', async () => {
    const page = (await request(createApp()).get('/recipes/')).text;

    for (const line of [
      'A mild, cozy chili made with turkey: ingredients, recipe and toppings.',
      'A soft, moist, gluten-free chocolate cake with cherries and ganache: ingredients and recipe.',
      'Marinated red beets, figs, goat cheese and feta on arugula: ingredients and recipe.',
      'Ripe bananas, date sugar and a gluten-free flour, from the stand mixer: ingredients and recipe.',
    ]) {
      expect(page, line).toContain(`<p>${line}</p>`);
    }
  });

  // Every recipe page answers, so no entry on the hub is a dead link.
  it('links only recipe pages that exist', async () => {
    const app = createApp();
    for (const { path } of RECIPES) {
      expect((await request(app).get(path)).status, path).toBe(200);
    }
  });

  // Covers every srcset entry (including the shared /assets/cards pictures), the
  // preload and the og:image, not only <img src>.
  it('serves the images the page references', async () => {
    const app = createApp();
    const page = (await request(app).get('/recipes/')).text;
    const local = [...new Set(page.match(/img\/[a-z0-9-]+\.(?:jpg|webp)/g) ?? [])].map((p) => `/recipes/${p}`);
    const shared = [...new Set(page.match(/\/assets\/cards\/[a-z0-9-]+\.webp/g) ?? [])];

    expect(local.length).toBeGreaterThanOrEqual(8);
    expect(shared.length).toBe(4);
    for (const image of [...local, ...shared]) {
      const response = await request(app).get(image);
      expect(response.status, image).toBe(200);
      expect(response.headers['content-type'], image).toMatch(/image\/(jpeg|webp)/);
    }
  });

  it('serves the fonts the page references, from its own folder', async () => {
    const app = createApp();
    const page = (await request(app).get('/recipes/')).text;
    const fonts = [...new Set(page.match(/fonts\/[a-z0-9-]+\.woff2/g) ?? [])];

    expect(fonts.length).toBe(2);
    expect(page).not.toContain('fonts.googleapis.com');
    for (const font of fonts) {
      const response = await request(app).get(`/recipes/${font}`);
      expect(response.status, font).toBe(200);
      expect(response.headers['content-type'], font).toMatch(/font\/woff2/);
    }
  });

  it('serves its QR code', async () => {
    const app = createApp();
    for (const [file, type] of [
      ['recipes-qr.png', /image\/png/],
      ['recipes-qr.svg', /image\/svg\+xml/],
    ] as const) {
      const response = await request(app).get(`/recipes/${file}`);
      expect(response.status, file).toBe(200);
      expect(response.headers['content-type'], file).toMatch(type);
    }
  });

  it('serves the home-page card picture', async () => {
    const response = await request(createApp()).get('/assets/cards/recipes.webp');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/image\/webp/);
  });

  it('redirects /recipes (the QR code address) to /recipes/', async () => {
    const response = await request(createApp()).get('/recipes');

    expect(response.status).toBe(301);
    expect(response.headers.location).toBe('/recipes/');
  });

  it('keeps a request outside the folder out', async () => {
    const response = await request(createApp()).get('/recipes/..%2F..%2Fpackage.json');

    expect(response.status).toBe(404);
  });
});

// Every recipe page leads back to the hub, at the top and at the bottom, and
// no longer straight to the home page.
describe('the recipe pages', () => {
  for (const { path } of RECIPES) {
    it(`${path} links back to /recipes/, not to /`, async () => {
      const page = (await request(createApp()).get(path)).text;

      expect(page).toMatch(/<a class="back" href="\/recipes\/" aria-label="Back to klaushofrichter.net\/recipes">[\s\S]*?klaushofrichter\.net\/recipes\s*<\/a>/);
      expect(page).toContain('<a class="home" href="/recipes/">← Back to klaushofrichter.net/recipes</a>');
      expect(page).not.toContain('href="/"');
    });
  }
});

describe('the Recipes home-page card', () => {
  // Klaus, 2026-12-08: the hub is the home page's only way to the recipes; the
  // individual recipe cards were removed to reduce clutter.
  it('links the hub, and the individual recipes have no cards of their own', () => {
    const ids = links.map((l) => l.id);
    const card = links.find((l) => l.id === 'recipes');

    expect(card?.url).toBe('https://www.klaushofrichter.net/recipes/');
    expect(card?.requiresAuth).toBeFalsy();
    for (const id of ['chili', 'chocolate-cake', 'beet-fig-salad', 'banana-bread']) {
      expect(ids, id).not.toContain(id);
    }
  });
});
