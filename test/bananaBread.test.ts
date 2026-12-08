import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app';

// The public mini-site at /banana-bread (sites/banana-bread), built like
// /beet-fig-salad. Its QR code points at https://klaushofrichter.net/banana-bread,
// which Squarespace forwards to https://www.klaushofrichter.net/banana-bread,
// so both forms must reach the page.
describe('the /banana-bread mini-site', () => {
  it('serves its page at /banana-bread/ without signing in', async () => {
    const response = await request(createApp()).get('/banana-bread/');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/html/);
    expect(response.text).toContain('<html lang="en">');
    expect(response.text).toContain('<title>Gluten-Free Banana Bread</title>');
  });

  // Klaus's amounts, times and temperatures; a typo here bakes a different loaf.
  it('keeps the recipe quantities, times and temperatures exactly', async () => {
    const page = (await request(createApp()).get('/banana-bread/')).text;

    for (const text of [
      'Mix 2–3 ripe bananas until mashed.',
      'Add 2 large eggs and mix for about a minute, until beaten.',
      '<li>1 teaspoon baking soda</li>',
      '<li>½ cup date sugar (Just Date)</li>',
      '<li>a pinch of salt</li>',
      '<li>1 teaspoon pure vanilla extract</li>',
      '<li>1½ cups Bob’s Red Mill 1-to-1 Gluten Free Baking Flour</li>',
      '<li>¼ cup unsalted butter, melted</li>',
      'Chopped walnuts, semi-sweet chocolate baking chips, and 1 teaspoon rum.',
      'Mix until smooth.',
      '350°F (175°C), about 1 hour',
      '325°F (165°C), 1 hour 15 minutes',
      'Emile Henry French Ceramic Ruffled Loaf Pan',
    ]) {
      expect(page, text).toContain(text);
    }
  });

  // Brand names are plain text: no links anywhere but back to the recipes hub.
  it('links nowhere but back to the recipes hub', async () => {
    const page = (await request(createApp()).get('/banana-bread/')).text;
    const hrefs = [...page.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]);

    expect(hrefs.sort()).toEqual(
      ['/recipes/', '/recipes/', 'card/banana-bread-card-4x6.jpg', 'card/banana-bread-card-4x6.pdf'].sort(),
    );
  });

  // Covers every srcset entry, the preload and the og:image (a JPEG), not only <img src>.
  it('serves the images the page references', async () => {
    const app = createApp();
    const page = await request(app).get('/banana-bread/');
    const images = [...new Set(page.text.match(/img\/[a-z0-9-]+\.(?:jpg|webp)/g) ?? [])];

    expect(images.length).toBeGreaterThan(8);
    for (const image of images) {
      const response = await request(app).get(`/banana-bread/${image}`);
      expect(response.status, image).toBe(200);
      expect(response.headers['content-type'], image).toMatch(/image\/(jpeg|webp)/);
    }
  });

  // The fonts are self-hosted (the @font-face rules and the preload), so a
  // missing file would silently fall back to system fonts.
  it('serves the fonts the page references, from its own folder', async () => {
    const app = createApp();
    const page = await request(app).get('/banana-bread/');
    const fonts = [...new Set(page.text.match(/fonts\/[a-z0-9-]+\.woff2/g) ?? [])];

    expect(fonts.length).toBe(2);
    expect(page.text).not.toContain('fonts.googleapis.com');
    for (const font of fonts) {
      const response = await request(app).get(`/banana-bread/${font}`);
      expect(response.status, font).toBe(200);
      expect(response.headers['content-type'], font).toMatch(/font\/woff2/);
    }
  });

  it('offers the printable recipe card as PDF and JPEG', async () => {
    const app = createApp();
    const page = await request(app).get('/banana-bread/');

    for (const [file, type] of [
      ['card/banana-bread-card-4x6.pdf', /application\/pdf/],
      ['card/banana-bread-card-4x6.jpg', /image\/jpeg/],
    ] as const) {
      expect(page.text, file).toContain(`href="${file}" download`);
      const response = await request(app).get(`/banana-bread/${file}`);
      expect(response.status, file).toBe(200);
      expect(response.headers['content-type'], file).toMatch(type);
    }
  });

  it('serves its QR code', async () => {
    const app = createApp();
    for (const [file, type] of [
      ['banana-bread-qr.png', /image\/png/],
      ['banana-bread-qr.svg', /image\/svg\+xml/],
    ] as const) {
      const response = await request(app).get(`/banana-bread/${file}`);
      expect(response.status, file).toBe(200);
      expect(response.headers['content-type'], file).toMatch(type);
    }
  });

  it('redirects /banana-bread (the QR code address) to /banana-bread/', async () => {
    const response = await request(createApp()).get('/banana-bread');

    expect(response.status).toBe(301);
    expect(response.headers.location).toBe('/banana-bread/');
  });

  it('keeps a request outside the folder out', async () => {
    const response = await request(createApp()).get('/banana-bread/..%2F..%2Fpackage.json');

    expect(response.status).toBe(404);
  });
});
