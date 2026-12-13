## Repo Shape

- This is a plain static site. There is no package manager, build step, test runner, or lint config in the project; preview it with a simple static server from the site root.
- `index.html` is the Spanish homepage at `/`. `en/index.html` is a separate English homepage at `/en/`. City/region landing pages are also independent HTML documents: Spanish pages currently live at `/es/madrid/`, `/es/sevilla/`, and `/es/poker-dealer-barcelona/`; English pages currently live at `/en/madrid/`, `/en/sevilla/`, `/en/poker-dealer-barcelona/`, `/en/lisboa/`, `/en/paris/`, `/en/milan/`, `/en/prague/`, and `/en/cyprus/`. Each route is served by its directory's `index.html`.
- These localized and city pages share the visual/runtime assets but are not generated from a template or dynamically routed. They link to the root `styles.css`, `main.js`, and (where the map is present) `recorrido-map.js` using paths relative to their directory depth. Preserve the correct relative paths when adding a page.
- The root `index.html` contains the homepage markup, inline JSON-LD, and the SVG/map container. `main.js` provides browser interactions; `recorrido-map.js` supplies the interactive journey-map locations/routes and tooltip behavior. They are separate concerns and the map is not a page router.
- `styles.css` is the shared stylesheet. `img/` contains the nine personal/brand assets used by pages (portraits, gallery, logo, and chip). `images/casinos/` contains the twelve WebP casino/location images used by `recorrido-map.js`; its `/images/casinos/...` paths are root-absolute and assume deployment at the domain root.
- Root-level site/support files: `favicon.ico`, `favicon.svg`, PNG favicon sizes, `apple-touch-icon.png`, and `site.webmanifest` provide browser/app icons; `sitemap.xml` lists crawlable pages; `robots.txt` allows crawling and points to that sitemap; `google3f239ca12ed2418a.html` is a Google site-verification token. Keep the verification file only while that verification is needed.
- `croupier1/images/` exists but is empty. No other project files are currently in `croupier1/`.

## Working Rules

- Preview changes with a simple static server from the repo root; do not assume a framework dev server exists.
- Keep JS browser-native. There is no bundler, module system, or transpilation, so avoid imports and Node-only APIs.
- The root `index.html` loads `main.js` first and `recorrido-map.js` second at the end of `<body>`. Preserve that order where both are used unless you also change the DOM/runtime assumptions. City pages use the same scripts as needed.

## Content And i18n

- Language variants are separate static HTML files, not a `translations` object in `main.js`. The root `index.html` is Spanish and `en/index.html` is English; city pages have a translated counterpart only where a matching route currently exists. When changing shared/user-facing copy, update the corresponding localized page(s), including both language variants where present.
- `main.js` does not rewrite page copy, titles, descriptions, Open Graph/Twitter metadata, or language state. Set each page's language in its HTML (`html[lang]`) and keep its visible content and head metadata consistent with that language. Do not rely on `localStorage` or JavaScript language detection for page content.
- Shared assets are referenced relatively from nested pages (for example `../../img/...` from a city page); root-level SEO, favicon, manifest, and map image URLs are absolute. Check paths from the page's actual URL depth and the deployed domain root.

## Routes, SEO, And Publishing

- Whenever adding, renaming, removing, or materially changing a route/city, review that route's `<title>`, description, canonical URL, `html[lang]`, Open Graph/Twitter URL and copy, and JSON-LD where present. Keep metadata specific to the page and its actual language/location.
- Check the language switcher and `hreflang` alternates in both language versions. Alternates must point to real, corresponding routes and be reciprocal when both variants exist. Do not invent a translated URL for a page that does not exist.
- Update `sitemap.xml` whenever the set of indexable public routes changes: include each live canonical URL once, remove retired URLs, and update `<lastmod>` to the actual content-change date. The current sitemap has 13 URLs covering the homepage and all currently listed localized/city pages; confirm its entries still match the filesystem and canonical tags.
- Keep `robots.txt`'s sitemap URL aligned with the deployed domain and ensure the sitemap remains crawlable. Root-absolute URLs and canonical URLs currently assume the site is hosted at `https://poker.naweeknd.com/`; verify the hosting base path and custom-domain configuration before deploying elsewhere (including GitHub Pages).
- A city added only to the interactive journey map is not automatically a landing-page route. For map destinations, edit `eventLocations` and `routeConnections` in `recorrido-map.js` and keep each `/images/casinos/...` asset path valid. If a separate SEO landing page is intended, create its HTML and review its metadata, language counterpart if applicable, internal links, and sitemap entry too.
- Before publishing to GitHub, review `croupier1/images/` as an orphaned empty/legacy directory and omit/remove it if it is not intentionally reserved. Do not remove `google3f239ca12ed2418a.html` without confirming Search Console verification is no longer required. The duplicated HTML pages are the current static-page architecture; do not treat them as disposable legacy files without checking their public URLs, SEO coverage, and redirects first.
- No build/test/lint tooling or `.gitignore` is present in the current tree. Do not document commands for tooling that is not installed/configured; inspect any added files or deployment artifacts before including them in a public repository.

## Interactive Pieces

- `main.js` owns reveal-on-scroll/nav highlighting, the mobile nav drawer, hero-card pointer tilt, and draggable floating-chip physics. Be careful not to break the chip physics loop when making unrelated JS edits.
- The international journey map is data-driven from `eventLocations` and `routeConnections` in `recorrido-map.js`. Add or edit destinations there instead of hardcoding SVG markers in HTML.
- Map tooltips read marker data attributes populated by `recorrido-map.js`; if you add fields, update both marker creation and tooltip rendering.
