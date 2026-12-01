import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app';

// The public mini-site at /beet-fig-salad (sites/beet-fig-salad), built like
// /chocolate-cake. Its QR code points at https://klaushofrichter.net/beet-fig-salad,
// which Squarespace forwards to https://www.klaushofrichter.net/beet-fig-salad,
// so both forms must reach the page.
describe('the /beet-fig-salad mini-site', () => {
  it('serves its page at /beet-fig-salad/ without signing in', async () => {
    const response = await request(createApp()).get('/beet-fig-salad/');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toMatch(/html/);
    expect(response.text).toContain('<html lang="en">');
    expect(response.text).toContain('<title>Red Beet &amp; Fig Salad</title>');
    // Klaus's own closing words, kept as he wrote them.
    expect(response.text).toContain(
      'There are no rules for arranging the salad. You can get creative or not. Taste remains the same.',
    );
  });

  // The amounts are worked out for this page; a typo here makes a different salad.
  it('lists the recipe quantities exactly', async () => {
    const page = (await request(createApp()).get('/beet-fig-salad/')).text;

    for (const text of [
      'red beets <span class="g">(about 1½ lb / 700 g)</span>',
      'apple cider vinegar <span class="g">(120 ml)</span>',
      'fresh lemon juice <span class="g">(30 ml, about ½ lemon)</span>',
      'arugula <span class="g">(140 g, about 5 loose cups)</span>',
      'extra-virgin olive oil <span class="g">(30 ml)</span>',
      'soft goat cheese <span class="g">(85 g)</span>',
      'feta <span class="g">(85 g)</span>',
      'or 8 dried figs (about 4 oz / 110 g)',
      'balsamic vinegar <span class="g">(30 ml)</span>',
      'steam for 30–45 minutes',
      'refrigerate overnight',
    ]) {
      expect(page, text).toContain(text);
    }
  });

  // Covers every srcset entry, the preload and the og:image (a JPEG), not only <img src>.
  it('serves the images the page references', async () => {
    const app = createApp();
    const page = await request(app).get('/beet-fig-salad/');
    const images = [...new Set(page.text.match(/img\/[a-z0-9-]+\.(?:jpg|webp)/g) ?? [])];

    expect(images.length).toBeGreaterThan(10);
    for (const image of images) {
      const response = await request(app).get(`/beet-fig-salad/${image}`);
      expect(response.status, image).toBe(200);
      expect(response.headers['content-type'], image).toMatch(/image\/(jpeg|webp)/);
    }
  });

  // The fonts are self-hosted (the @font-face rules and the preload), so a
  // missing file would silently fall back to system fonts.
  it('serves the fonts the page references, from its own folder', async () => {
    const app = createApp();
    const page = await request(app).get('/beet-fig-salad/');
    const fonts = [...new Set(page.text.match(/fonts\/[a-z0-9-]+\.woff2/g) ?? [])];

    expect(fonts.length).toBe(3);
    expect(page.text).not.toContain('fonts.googleapis.com');
    for (const font of fonts) {
      const response = await request(app).get(`/beet-fig-salad/${font}`);
      expect(response.status, font).toBe(200);
      expect(response.headers['content-type'], font).toMatch(/font\/woff2/);
    }
  });

  it('serves its QR code', async () => {
    const app = createApp();
    for (const [file, type] of [
      ['beet-fig-salad-qr.png', /image\/png/],
      ['beet-fig-salad-qr.svg', /image\/svg\+xml/],
    ] as const) {
      const response = await request(app).get(`/beet-fig-salad/${file}`);
      expect(response.status, file).toBe(200);
      expect(response.headers['content-type'], file).toMatch(type);
    }
  });

  it('redirects /beet-fig-salad (the QR code address) to /beet-fig-salad/', async () => {
    const response = await request(createApp()).get('/beet-fig-salad');

    expect(response.status).toBe(301);
    expect(response.headers.location).toBe('/beet-fig-salad/');
  });

  it('keeps a request outside the folder out', async () => {
    const response = await request(createApp()).get('/beet-fig-salad/..%2F..%2Fpackage.json');

    expect(response.status).toBe(404);
  });
});
