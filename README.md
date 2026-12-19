# Synology Company page — static mirror

A static mirror of Synology's **About Us / Company** page, published with
GitHub Pages so the page can be viewed from a GitHub Pages subpath.

- Original page: https://www.synology.com/en-uk/company
- Mirror (GitHub Pages): https://sreapnspsgaonspns.github.io/synology-company-mirror/
- Page title: `About Us | Synology Inc.`

## Source and attribution

- Source URL: https://www.synology.com/en-uk/company
- Fetched: 2026-12-19T18:38:57Z (fetch start); response `Date: Sat, 19 Dec 2026 18:38:58 GMT`
- HTTP status: `HTTP/2 200`, `content-type: text/html; charset=utf-8`, server `APISIX`
- Raw HTML captured: 137,306 bytes (`raw.html`, kept outside this repo in the
  local raw archive; not published)

All content, trademarks, images and other assets belong to Synology Inc.
This repository is a mirror for reference/nominal archival purposes only;
no rights are claimed over Synology material. For the canonical, current
version, see the original page linked above / in this section.

## Why this repo is public

GitHub Pages on a free plan requires a **public** repository, so this mirror
repo is public only as needed to serve it on GitHub Pages.

## Scope

Exactly one page was mirrored: `https://www.synology.com/en-uk/company`,
plus the CSS, JavaScript, images and fonts that page needs to render
standalone. The rest of synology.com was **not** crawled or mirrored.

## How the mirror was made

1. Fetched the page once with `curl` (Chrome-like user agent) and saved the
   HTML + response headers.
2. Downloaded page-requisite assets referenced by HTML tags
   (`link/script/img/source/poster/srcset`), then recursively
   from CSS `url(...)` / `@import` and from JavaScript string literals
   (quoted asset URLs, root-absolute asset strings, and module imports).
3. Also resolved assets only constructed at runtime by the page's own
   components, verified in the component source:
   - `s-img` elements: the component appends `.ext` (and `@2x.ext` for 2x)
     to the extensionless `src` at runtime — e.g. the Christmas logo
     (`img/header/christmas_logo_2026.svg`, no 2x requested for SVG) and the
     six footer tool icons on fileres.synology.com (`.png` / `@2x.png`).
   - `s-navbar`: feature images are built as `${imgRoot}${featImg}.jpg`
     (+ `@2x.jpg`) — all 24 featImg values (48 files) were downloaded.
   - `s-widget`: its sprite image, livechat icon and the three gallery
     widget icons in `widget-list` were downloaded and localized.
4. Localized everything for the GitHub Pages **subpath**
   (`/synology-company-mirror/`), not a domain root:
   - `<base href="./">` (the page's `syno_app` script reads the base href,
     so a base element is kept, pointing at the mirror root).
   - HTML asset attributes (`link/script/img`, `srcset`, `s-img src`,
     `s-widget sprite/livechat-icon` and widget-list icons) rewritten to
     relative local paths. Asset query strings such as `?v=...` are dropped
     in favour of the plain local files.
   - CSS `url(...)` rewritten relative to each CSS file's own directory,
     preserving `?query` / `#fragment` suffixes (e.g. FontAwesome
     `?v=4.7.0`, `?#iefix...`, `#fontawesomeregular`).
   - JavaScript: quoted absolute Synology asset URLs and root-absolute
     asset strings (e.g. `/build/assets/img/...`, `/img/...`,
     `/js/vendor/dsygno/plugin/dsygno-qr-v2.21.0.js`) rewritten to
     document-relative local paths. Relative module imports
     (`./chunks/...`) are unchanged — they resolve against the JS file.
   - Navigation links (`<a>`, `<s-link>`) are rewritten to their final
     absolute original URLs (`https://www.synology.com/en-uk/...`), by
     simulating the page's own `syno_app` link-rewriting function, so
     clicks leave the mirror for the original site instead of breaking
     under the subpath or being intercepted as same-origin SPA navigation.
     Fragment-only links (`#`) stay fragment-only.
   - `s-navbar` data JSON: every `url`/`q1Url`/`q2Url` value is rewritten
     to its final absolute original URL (the component passes absolute
     URLs through unchanged); `img-root` is made relative (`img/header/`)
     so feature images load locally; `store-url` points at
     `https://www.synology.com/en-uk/store`.
   - One small, documented JS patch in the two dsygno v3 bundles
     (`js/vendor/dsygno/dsygno-v3.64.0.js`,
     `js/vendor/dsygno/dsygno-vue-v3.61.0.js`): in the dsygno context
     function (`T2`/`d1`) the `origin` field is set to
     `"https://www.synology.com"` instead of `window.location.origin`,
     so the navbar logo URL (`${origin}/en-uk`) points at the original
     Synology site instead of the GitHub Pages origin. Applied only where
     the exact context string matched exactly once per file (it did, in
     both files). `hostname`/`pathname` are untouched.
5. Verified before publishing: every localized HTML/CSS/JS asset target
   exists on disk; then served locally under a subpath
   (`http://127.0.0.1:8765/synology-company-mirror/`) and fetched the page
   plus all HTML-referenced assets and all CSS `url(...)` targets — all
   returned HTTP 200.

Visible page content was not altered with banners or notes. The only
changes to the page itself are the reference/localization rewrites above.

## Repository layout / inventory

- `index.html` — the mirrored page (139,311 bytes; sha256
  `d518aa3e29c44d8b2107f1a20964abe041ed4d452d16002133e458554c7da487`)
- `build/` — bundled CSS/JS/images (66 files, 1,931,053 bytes)
- `js/` — vendor/Synology JS (12 files, 2,452,933 bytes)
- `img/` — page and navbar images (146 files, 12,066,509 bytes)
- `fileres/` — fileres.synology.com images incl. footer icons (35 files,
  4,550,885 bytes)
- `external/` — synostatic Inter fonts + gallery widget icons (31 files,
  727,398 bytes)
- `font/` — FontAwesome + Satisfy fonts (10 files, 1,234,369 bytes)
- `.nojekyll` — tells GitHub Pages to serve files as-is
- `README.md` — this file

Total published assets (excluding this README): 302 files,
23,102,458 bytes (300 downloaded assets + `index.html` + `.nojekyll`).
By extension: png 131, jpg 62, js 32, woff2 30, svg 29, css 8, eot 3,
ttf 2, woff 2, ico 1, html 1. Largest files:
`img/company/main/feature_1@2x.png` (2,577,883 bytes),
`feature_3@2x.png` (2,099,211), `feature_2@2x.png` (1,579,940),
`fileres/images/www/company/region/hq@2x.jpg` (1,319,043),
`js/vendor/dsygno/dsygno-v3.64.0.js` (1,027,789 after the origin patch).

The raw capture (`raw.html`, `headers.txt`, `_download_manifest.json`)
was kept out of this repo and remains only in the local raw archive.

## Limitations — what still talks to the original site / may not work

The mirror renders the page standalone, but Synology's scripts expect
their own domain for some behaviour. Known limitations, recorded rather
than patched over with invented replacements:

- **Navigation**: links intentionally go to the original
  `https://www.synology.com/en-uk/...` (or other original/external sites).
  Only the captured page itself is mirrored; linked pages are not.
- **SPA router**: `syno_app` contains a pushState/AJAX router that loads
  same-origin `?ajax=1` fragments for internal navigation. Navigation
  links were made absolute-original so this router does not intercept
  them on the mirror, but any same-origin AJAX behaviour it attempts
  will not work against GitHub Pages.
- **Store / e-commerce**: `SynoEcLoader` selects store origins by
  hostname (webec.synology.com/.cn, api.store.synology.com,
  api.store-test.synology.com, regional store hosts). On GitHub Pages
  these external origins are used as-is; store widgets that require
  Synology APIs may fail or load live data from Synology.
- **AI advisor**: `SYNO_AI` is initialized with
  `apiUrl: https://www-ai.synology.com` — left external.
- **LiveChat / GTM / analytics**: LiveChat tracking, Google Tag Manager
  (`https://www.googletagmanager.com/gtm.js?id=...` is loaded by
  `syno_app` from the original URL) and Mouseflow
  (`//cdn.mouseflow.com/projects/...js`, injected by the cookie-element
  script) are left external and load from their original providers.
- **Forms / inquiry submissions**: form and inquiry endpoints in the JS
  (e.g. `https://www.synology.com/form/inquiry/product`,
  account.synology.com/support, legal/privacy URLs) are left pointing at
  the original Synology endpoints; submitting them submits to Synology,
  not to this mirror.
- **Locale picker**: `s-locale-picker` builds language-switch links from
  `window.location.origin`/`href` (the mirror URL has no `en-uk` segment
  to replace), so its language links will be incorrect on GitHub Pages.
  Left unchanged and documented here; likewise `gv()`/`addDomainToUrl`
  in dsygno reads `window.location.origin` directly and is not fixed by
  the origin patch above.
- **Meta share image**: `og:image` still points at
  `https://fileres.synology.com/images/common/meta-tag-preview-image/img_synology.jpg`
  (absolute URL, works for link previews).
- **CSP**: the original page's Content-Security-Policy header is not
  reproduced on GitHub Pages (Pages sends its own headers); scripts/styles
  are self-hosted here regardless.
- Content is a snapshot from 2026-12-19; the original site may have
  changed since.

## Live verification

After publishing, the Pages URL was fetched and checked for HTTP 200,
the `About Us | Synology Inc.` title/content, and key assets (main CSS/JS
bundles, dsygno bundles, Christmas logo SVG, a footer `s-img` icon and
its `@2x`, a navbar feature image and its `@2x`, Inter and FontAwesome
fonts) loading under the subpath. See the commit history for details.
