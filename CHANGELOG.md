# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versions are **generated at deploy time**, not carried in the sources: a merge
into `production` is tagged `vYYYY.MM.DD.N`, where `N` counts that day's
releases. Nothing needs bumping and nothing can be forgotten, and the running
build reports its own version on `/health` and in the page header.
`package.json` deliberately carries no `version` field.

Each release's notes start with the commits since the previous one (each
commit's subject and message), followed by anything curated under Unreleased below.
The full history lives on
the [releases page](https://github.com/klaushofrichter/www-klaushofrichter/releases);
this file is where notes are written *before* a release.

<!-- Anything written under Unreleased is added to the next release's
     notes. Keep prose out of it unless you mean it to be published. -->
## [Unreleased]

- The Squarespace and Slack cards show each service's logo, centred on white, like the other logo cards. Cropped from pictures Klaus provided (800 × 420 WebP), sized so the whole logo shows in the card's picture strip at any width.

- Dependency check: two `domutils` advisories (GHSA-42h4-gpjh-8xhf, GHSA-67qx-9g9r-35qr) are let through until 2027-01-25, because `cheerio` does not work with the fixed version yet. After that date they block again.

- The Raspberry Pi Connect and AWS Console cards show each product's logo, centred on a plain background, like the other logo cards. Cropped from pictures Klaus provided (800 × 420 WebP), sized so the whole logo shows in the card's picture strip at any width.

- Security: `parse5`, which reads the pages the card pictures come from, is 8.1.1 (GHSA-wp8c-jm64-5g84: a page with broken characters made it throw). The site already caught that error. `cheerio` still asks for version 7, so `package.json` overrides it until `cheerio` is updated.

- The Instagram, Medium, LinkedIn and GitHub cards show each service's logo, centred on its own light background, like the Headlamp and Home Assistant cards. Cropped from logos Klaus provided (800 × 420 WebP); the small Instagram and LinkedIn originals were enlarged as clean shapes, so their edges stay sharp.

- The Headlamp and Home Assistant cards show each product's logo instead of a dark screenshot of its dashboard: Headlamp's black logo on white, Home Assistant's white logo on its blue. Cropped from logos Klaus provided and centred so the whole logo shows in the card's picture strip at any width (800 × 420 WebP, 3 KB and 8 KB).

- Tests: the live check's full visit waits until every card picture has loaded before going to the next page. In Firefox, pictures still loading when the test moved on were reported as "Image corrupt or truncated", which failed the live check after the Smart Box Editor card was added (the pictures themselves were intact).

- New public card on the home page: Smart Box Editor, after the GE150 Pro Editor, linking to https://klaushofrichter.github.io/smartbox-editor/ (an unofficial browser editor for the SONICAKE Smart Box guitar pedal), with a section of the editor's screen as the picture.

- The home page no longer has separate cards for the four recipes (Chili, Chocolate Cherry Cake, Red Beet & Fig Salad, Gluten-Free Banana Bread); the Recipes card leads to all of them. The recipe pages, their addresses and QR codes are unchanged.

- New public mini-site at `/recipes`: a hub that links to the four recipe pages (Chili con “Carne”, Chocolate Cherry Cake, Red Beet & Fig Salad, Gluten-Free Banana Bread), each with its home-page card picture, title and one-line description. The recipe pages stay where they are (same addresses, QR codes and printable cards). A mobile-first page in a warm, neutral cream and bark-brown look, so each recipe's own colour shows as a stripe on its card, with a watercolor banner of the four dishes together (generated with Higgsfield, metadata stripped; WebP at 480/800/1200 px, preloaded) that is also its share picture (1200 × 630 JPEG). Self-hosted subset fonts (Young Serif and Nunito, like `/banana-bread`, about 38 KB). Its back links go to klaushofrichter.net. Its QR code (`sites/recipes/recipes-qr.png`, `.svg`) points at `https://klaushofrichter.net/recipes`, which forwards to the www address. The live check audits it (axe in both color schemes, Lighthouse) like the recipe pages.

- The four recipe pages now lead back to the recipes hub: the top bar reads “klaushofrichter.net/recipes” and the bottom button “← Back to klaushofrichter.net/recipes”, both linking to `/recipes/`.

- New public card on the home page: Recipes, right before the individual recipe cards (which stay), linking to the /recipes hub, with the watercolor banner as the picture.

- New public mini-site at `/banana-bread`: Gluten-Free Banana Bread, Klaus's stand-mixer recipe with his amounts, brands and method as written (2–3 ripe bananas, 2 eggs, baking soda, ½ cup date sugar, salt, vanilla, 1½ cups Bob's Red Mill 1-to-1 Gluten Free Baking Flour, ¼ cup melted butter; walnuts, chocolate chips or 1 tsp rum optional; about 1 hour at 350°F/175°C, or 1 h 15 min at 325°F/165°C in a ceramic form). A mobile-first page in its own banana-gold, crust-brown and chocolate-chip look, with Klaus's own photo of the loaf in the oven as the hero (metadata stripped), metric amounts beside the cups, the six steps with mixer speeds, and a few general tips (ripe bananas, the toothpick test, cooling, gluten-free additions, storage). Watercolor-style ingredient illustrations (generated with Higgsfield, metadata stripped), all WebP with phone-sized widths and the hero preloaded; self-hosted subset fonts (Young Serif, Nunito, about 46 KB). The page weighs about 135 KB with every picture loaded. Lighthouse on a phone profile: 100/100/100/100 locally; axe (WCAG 2.2 AA) passes in both color schemes. A printable 4 × 6 in recipe card (600 dpi, PDF and JPEG, 1.3 MB each) with the ingredients in mixing order, the oven settings and a QR code can be downloaded from the bottom of the page. Its QR code (`sites/banana-bread/banana-bread-qr.png`, `.svg`) points at `https://klaushofrichter.net/banana-bread`, which forwards to the www address. The live check audits it like the other recipe pages.

- New public card on the home page: Gluten-Free Banana Bread, after the Red Beet & Fig Salad, linking to the /banana-bread mini-site, with Klaus's photo of the loaf as the picture.

- New public card on the home page: Tasker, after the GE150 Pro Editor, linking to the tasker repo on GitHub ("Your Google Tasks, as a real desktop app"), with its logo banner as the picture.

- Release notes now open with "What changed": every commit since the previous release, its subject in bold and its message below (`scripts/release-notes.sh`, from kube-setup's repository baseline, requirement 8). They replace the plain list of commit titles; notes written here follow under "Notes".

- New public mini-site at `/beet-fig-salad`: Red Beet & Fig Salad, Klaus's recipe worked out into amounts and steps (serves 4): beets steamed, peeled and marinated overnight in apple cider vinegar, honey and lemon; arugula with salt and olive oil; goat cheese, feta, fresh or dried figs, balsamic and a little honey, walnuts or seeds optional. A mobile-first page in its own beet-red, fig-purple and arugula-green look, with quick facts, three ingredient lists, the beet steps and the salad steps, tips, and Klaus's closing note ("There are no rules for arranging the salad"). Watercolor-style illustrations (generated with Higgsfield, metadata stripped), all WebP with phone-sized widths and the hero preloaded; self-hosted subset fonts (DM Serif Display, Figtree, about 35 KB). The page weighs about 165 KB with every picture loaded. Lighthouse on a phone profile: 100/100/100/100 locally; axe (WCAG 2.2 AA) passes in both color schemes. Its QR code (`sites/beet-fig-salad/beet-fig-salad-qr.png`, `.svg`) points at `https://klaushofrichter.net/beet-fig-salad`, which forwards to the www address. The live check audits it like the other recipe pages.

- New public card on the home page: Red Beet & Fig Salad, after the Chocolate Cherry Cake, linking to the /beet-fig-salad mini-site, with its watercolor banner as the picture.

- CI: every job has a timeout (about 3× its longest recent run), so a hang stops instead of running for 6 hours.

- `/chocolate-cake`: the "adapted recipe" note is gone.

- New public mini-site at `/chocolate-cake`: Soft & Moist Gluten-Free Chocolate Cherry Cake, Klaus's adapted recipe. A mobile-first page in its own chocolate-and-cherry look with the full ingredient lists (dry, wet, ganache, decoration, quantities as written), the eleven baking steps, the ganache, tips, and storage and serving. Watercolor-style illustrations (generated with Higgsfield, metadata stripped), all WebP with phone-sized widths and the hero preloaded; self-hosted subset fonts (Bodoni Moda, Nunito Sans, about 42 KB). The page weighs about 180 KB with every picture loaded (153 KB at first load). Lighthouse on a phone profile: 100/100/100/100 locally; axe (WCAG 2.2 AA) passes in both color schemes. Its QR code (`sites/chocolate-cake/chocolate-cake-qr.png`, `.svg`) points at `https://klaushofrichter.net/chocolate-cake`, which forwards to the www address. The live check now audits it like `/chili`.

- New public card on the home page: Chocolate Cherry Cake, linking to the /chocolate-cake mini-site, with its watercolor banner as the picture.

- Macro Photography is now an archived card, listed after the other archived public sites.

- The Cloudflare and UptimeRobot cards have new pictures.

- New public card on the home page: Macro Photography, linking to https://macro.mystrikingly.com/.

- `/chili`: the seasoning goes in while cooking: a whole packet of mild plus half a packet of spicy (a whole packet of spicy works too, a bit hotter but still mild). The spicy mix is no longer an at-the-end add-on.

- `/chili`: the Heat, Cool and Melty badges under the toppings sit at the bottom of their cards, so they line up.

- `/chili`: cilantro (Cal Organic) joins the ingredient list, with a watercolor sprig from the page border as its picture.

- `/chili`: the printable 4 × 6 in table card can be downloaded from the bottom of the page, as PDF or JPEG (600 dpi, 2.2 MB each), with a small preview.

- `/chili`: the hot sauce is now O’Brothers Organic Habanero (was Cholula). “Make it yours” moves down to sit just before “Serve & store”, and the “How to enjoy” steps and the “Want it spicy?” note are gone.

- `/chili`: fonts are self-hosted instead of loaded from Google Fonts, so the page no longer opens two extra connections. They are subset to Latin with their weight ranges trimmed (about 64 KB, was about 104 KB). The hero border is 43 KB (was 62 KB). The page weighs about 274 KB (was about 336 KB).

- New public card on the home page: Chili con “Carne”, linking to the /chili
  mini-site, with its watercolour banner as the picture.

- `/chili`: performance on GitHub's runner went from 83 to the 90 floor and above. All pictures are now WebP, with phone-sized widths for the bowl photo; the hero border is 62 KB (was 155 KB). The Caveat font is subset to the characters it shows, and Fraunces drops its optical-size axis (fonts 208 KB to about 100 KB). The page weighs about 330 KB (was 583 KB).

- `/chili`: meets the Lighthouse floors on phones. Text contrast is fixed (the green labels, the COOL pill and the step numbers), the hero image is preloaded, the fonts no longer block rendering, the pictures are sized for phones (page weight 989 KB to about 600 KB), and every image has explicit dimensions.

- `/chili`: ingredient quantities (2× turkey, 4× diced tomatoes, 4× beans, 2× red bell peppers) and tomato paste as its own ingredient; the quantities are noted as being for one large 8-quart pot.

- `/chili`: the placeholder is replaced by the full Chili con "Carne" page (made with turkey): a mobile-first page listing the organic ingredients with product photos, the toppings, the recipe, and serving and storage notes.

- New public mini-site at `/chili` (Chili con carne), for now a placeholder page.
  Its QR code (`sites/chili/chili-qr.png`, `.svg`) points at
  `https://klaushofrichter.net/chili`, which forwards to the www address.

- Hostinger card (signed-in dashboard): a new background picture, Hostinger's
  own banner, in place of the old one.
- CI: the dependency audit lets one advisory through until 2026-12-17:
  picomatch's ReDoS (GHSA-fc5q-39xc-vjpf), which has no fixed version yet and
  reaches only the test and build tools, not the running service.
  `scripts/npm-audit-allow.json` holds the entry; after that date it blocks again.
- IP Survey: devices that were online but are not now stay listed as *gone*,
  with when they were last seen, instead of being forgotten when a scan without
  them is saved. Clicking *gone* removes one from the list (its note is kept).
- Accessibility and speed, from kube-setup's "public web pages" baseline:
  - Text contrast now meets WCAG 2.2 AA everywhere. Visible: the version
    label and the Login / Dashboard / refresh buttons in the top corner are
    brighter (opacity 0.6 instead of 0.25 and 0.35; they were 2.1:1 and
    2.9:1), card links are a shade lighter (`#a5b4fc`, was 4.4:1 on the grey
    cards), and gone rows in the IP Survey are grey text instead of faded
    (the gone badge was 1.9:1).
  - The card picture links show a focus ring when tabbed to (the card's
    rounded corners clipped it before).
  - The "Login failed" message is announced to screen readers.
  - An unknown address gets a 404 page in the site's style with a link home,
    instead of Express's bare "Cannot GET".
  - Pages are sent gzip-compressed, card pictures below the first four load
    lazily and carry their size, and the avatar is a 2 KB WebP instead of a
    34 KB PNG.
- Checks: the required `e2e` check now tests the Docker image in four
  browsers (desktop Chromium, Android, iPhone/WebKit, desktop Firefox; a test
  that passes only on retry fails the run), with axe-core WCAG 2.2 AA audits
  and a Lighthouse gate on a phone profile. A new `live-check.yml` runs the
  read-only part and Lighthouse against the live site after each deploy and
  daily.

## 2026-08-20

### Added

- Initial static site: `GET /` serves `public/index.html`, `GET /health`
  returns `{"status": "ok", "service": "www-klaushofrichter"}`.
- Playwright end-to-end smoke test (`e2e/smoke.spec.ts`), run against
  `https://www.klaushofrichter.net` as the deploy gate in
  `deploy-production.yml`.
- CI/CD: `production-checks.yml` (test + CodeQL on PRs into `production`),
  `build-push.yml` (build + push `ghcr.io/klaushofrichter/www-klaushofrichter`
  on push to `main`), `deploy-production.yml` (build, push, update
  `kube-setup`, apply, verify rollout, smoke test — on push to `production`).
- Dedicated in-cluster self-hosted GitHub Actions runner
  (`www-klaushofrichter-runner` namespace in `kube-setup`), isolated from
  `steps-service`'s runner.
- Deployed to the `www` namespace on the `kube-setup`-managed k3s cluster,
  replacing the `www-placeholder` static placeholder that previously served
  `www.klaushofrichter.net`.
- Public GitHub repo, MIT licensed.

### Fixed

- Vitest's default test-discovery glob was picking up `e2e/smoke.spec.ts`
  too, colliding with Playwright's own test runner and failing `npm test`
  in CI. Fixed by excluding `e2e/**` in `vitest.config.ts`.
- The Knative Service's default 500m CPU limit left the cluster node with
  no spare CPU to schedule a new revision during rollouts. Reduced to
  200m, which is still generous for a static file server.
