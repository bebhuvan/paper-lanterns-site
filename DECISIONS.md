# Decisions

Numbered and append-only. Each says what was decided, why, and what was rejected. Read before changing
how the site is built; say why if you overturn one.

## D1. Hugo, pinned to 0.139.3 extended (2026-11-21)

- **Decision:** Build the site with Hugo, the same tool as Akshara. Pin the version in `.hugo-version`;
  `./verify` refuses any other version and CI installs exactly that release after checking its SHA-256.
  Use 0.139.3 because it is what is installed and it has everything this site uses (JSON front matter,
  Hugo Pipes for minify and fingerprint, custom output formats); nothing newer is needed yet.
- **Why:** One static generator across sister projects; a single binary with no package tree to audit.
- **Rejected:** Keeping the old Astro site (a second toolchain and a large dependency tree); upgrading Hugo
  without a reason.

## D2. Static output, Cloudflare Pages, scans from the Internet Archive (2026-11-21)

- **Decision:** Static files only. Host on Cloudflare Pages (not set up yet). Page scans are loaded straight
  from Internet Archive BookReader URLs, `https://archive.org/download/<id>/page/n<leaf>_w<width>.jpg`,
  where `leaf` is the 0-based scan leaf (pipeline decision D20). Pages ask for width 600, with 1200 for
  sharp screens; the Archive serves 642 and 1283 pixels for these.
- **Why:** No server, no database, nothing to hack and nothing to pay for; the scans already live at a
  durable public home.
- **Rejected:** Copying scans into this repository or a bucket (gigabytes, and a second copy to keep right).

## D3. Address scheme (2026-11-21)

- **Decision:** Books at `/collections/<book_id>/`; a book's letters at `/collections/<book_id>/<letter-slug>/`,
  where the slug is the pipeline's `LetterUnit.slug` (superseded by D12: letters are numbered). The 88 curated letters of the old site keep
  `/letter/<slug>/` when they move (not done yet). Downloads sit beside the book page:
  `/collections/<book_id>/<book_id>.epub` and so on.
- **Why:** Book ids are already the pipeline's stable identifiers; keeping the old letter URLs keeps old links alive.
- **Open:** pipeline slugs include a sender fragment (`letter-0020-f-dostoevsky`); if the pipeline ever changes
  a slug, the old URL must redirect. See open questions.

## D4. The site holds design; content comes from the pipeline (2026-11-21)

- **Decision:** The pipeline's `lanterns render-hugo <book_id>` (pipeline D23) writes JSON-front-matter Hugo
  pages and a `manifest.json`. `scripts/sync_from_pipeline.py` copies exactly what the manifest lists, checks
  every SHA-256, and replaces the book folders wholesale. Pages go to `content/collections/<book_id>/`;
  downloads go to `static/collections/<book_id>/` because Hugo would treat the book's Markdown file as a page
  if it sat in `content/`. Synced content is committed so the site builds without the pipeline;
  `./verify` fails if the committed copy drifts from the pipeline output.
- **Why:** Akshara's render-then-sync split. One owner per fact: if a number on a page is wrong, the fix is in
  the pipeline, never in a template.
- **Rejected:** Templates reading the pipeline's `collection_ast.json` directly (8 MB per book, and couples the
  site to the compiler's internal schema); a symlink to the pipeline folder (breaks CI and hosting).

## D5. Editorial periods are cited book data, not site data (2026-11-21)

- **Decision:** The life periods that group letters on a book page (Petersburg, The Fortress, …) live in the
  pipeline's `books/<id>/book.toml` as `[[life_periods]]`, each with a `source`. For Dostoevsky they come from
  the book's own Chronological Table (printed pp. xi–xvi). A book without periods lists its letters in printed
  order.
- **Why:** No invented data on the site; every label traces to a page someone can check.
- **Rejected:** A hand-kept periods file in this repository (content in the design repo).

## D6. No raw HTML from data; strict CSP; JavaScript only as enhancement (2026-11-21)

- **Decision:** Letter text arrives as runs (`{t, c, tag, fn}`) and the templates escape every run; Goldmark's
  `unsafe` stays off. The Content-Security-Policy allows scripts, styles and fonts only from this site and
  images only from this site and `archive.org`; no inline scripts, styles or `style=""` attributes, so charts
  are SVG with geometry in attributes and the lit passage on a scan is an SVG rectangle in the page's
  0–1000 bbox space. The policy has one owner (`params.security.csp` in `hugo.toml`), written to
  Cloudflare's `_headers` by `layouts/index.headers`; `scripts/check_site.py` fails if the dev-server copy
  drifts. One script, `assets/js/site.js` (about 7 KB minified), adds the interactive parts; every page
  reads fully without it.
- **Why:** The owner's security baseline; content from outside is data, never markup.
- **Rejected:** Pre-rendered HTML in Markdown bodies; inline style positions for charts; a JS framework.

## D7. Fonts self-hosted; no runtime dependencies; checks in the standard library (2026-11-21)

- **Decision:** Newsreader 400/400 italic/500 and IBM Plex Mono 400, latin and latin-ext subsets, copied from
  Fontsource 5.3.0 (`@fontsource/newsreader`, `@fontsource/ibm-plex-mono`, SIL OFL 1.1, licence files in
  `static/fonts/`). The sync and check scripts and their tests use only the Python standard library; the only
  external tools are Hugo itself and Node for `node --check`.
- **Why:** No calls to Google Fonts (privacy, CSP); nothing to install, update or audit beyond Hugo.
- **Rejected:** html-validate, htmltest or lychee as dependencies for the skeleton (each is another toolchain;
  `check_site.py` covers the mistakes this site can make). A full W3C validator may be worth adding later.

## D8. Phones are the primary target; checked by a headless browser (2026-11-21)

- **Decision:** The stylesheet is written mobile-first: base rules for a ~360px phone, `min-width` queries at
  600, 761 and 901px. On phones the header is a menu button, covers sit two per row, charts scroll sideways
  inside their own box with a "Swipe sideways" hint, and the book title comes before the frontispiece. On the
  letter page phones get one column, text first; the scan is a separate view reached from a bottom bar
  (Contents, Page/Text, Aa, Next) or by tapping a passage, which opens the page with those lines lit and
  scrolled into view; "Back to the text" returns to the passage. Reading text is at least 18px on phones;
  buttons and block links are at least 44px tall; nothing depends on hover. Scans use width-based `srcset`
  (642w/1283w) with `sizes`, lazy-loaded below the fold. `scripts/check_mobile.mjs` drives Chromium headless
  over its DevTools protocol (Node built-ins only, network to other hosts blocked) at 360, 390 and 768px and
  fails `verify` on sideways page scroll, touch targets under 44px or letter text under 18px.
- **Why:** The owner wants the whole design as phone-friendly as possible; a machine check keeps it that way.
- **Rejected:** Playwright or Puppeteer (large dependency trees for one check); side-by-side text and scan on
  phones (both become unreadable at 360px).

## D9. Licences: MIT for code, CC BY 4.0 for content (2026-11-21)

- **Decision:** The owner's words: "MIT for code, CC BY 4 for letters". Code in this repository and in the
  pipeline is MIT (`LICENSE`). Transcriptions, compiled editions, synced content and data are CC BY 4.0
  (`LICENSE-CONTENT`, with the official legal code and a suggested credit line). The letters themselves are in
  the public domain; the licence covers the transcription and its apparatus. The footer reads
  "Transcriptions CC BY 4.0. Code MIT." and each letter's structured data carries the licence URL.
- **Why:** Free reuse with credit, so copies lead back to the edition and its scans.
- **Rejected:** CC0 for content (briefly chosen as "most permissive", then corrected by the owner the same day).

## D10. The old site's essays, lectures and speeches move here at their current addresses (2026-11-21)

- **Decision:** When the old Astro site is retired, its essays, lectures and speeches pages move to this site
  and keep the URLs they have today. Not migrated yet (a later phase); until then nothing on this site may take
  those addresses.
- **Why:** Old links keep working; nothing published is lost.

## D11. Public repositories; secrets kept out by gitleaks (2026-11-21)

- **Decision:** This repository and the pipeline will be public. Keys live only in `.env` (ignored, with
  `.env.example` as the one tracked template) or a host secret store. gitleaks 8.30.1, pinned in
  `.gitleaks-version` and checksum-verified in CI, runs as a pre-commit hook (`.githooks/pre-commit`, refuses the
  commit on any finding), over the whole history in `./verify`, and in CI on every push. `SECURITY.md` says
  what to do if a key leaks. The full history of both repositories was scanned before this decision: no leaks.
- **Why:** The owner's first worry about going public is leaked keys.
- **Rejected:** Scanning the working tree (`gitleaks dir`): it would read the ignored local `.env` that holds real
  keys in the pipeline folder; the staged-changes hook covers new files instead.

## D12. Letter addresses are numbers, frozen once published; a ledger guards them (2026-11-21)

- **Decision:** Supersedes the slug part of D3. A book's letters live at `/collections/<book_id>/<n>/`, where `n`
  is the letter's sequence number in the edition without padding (letter XX of the Dostoevsky volume is
  `/collections/dostoevsky-family-friends-1914/20/`). Curated letters keep `/letter/<slug>/`. Numbers are frozen
  once published. `published-addresses.txt` lists every page and download address the site serves and only ever
  grows (`scripts/addresses.py update`); `./verify` fails if a listed address is no longer served and has no
  redirect in `static/_redirects`, if a redirect points nowhere, or if a served address is missing from the
  ledger. Each letter also carries the pipeline's `stable_id` (its first printed block, e.g. `p0079-b0002`), so if
  a later re-split renumbers letters, old numbers can be mapped to new ones and redirected.
- **Why:** The owner asked for "whatever is cleaner". Short, readable, citable addresses; the ledger makes
  "never break a link" a machine check instead of a promise.
- **Rejected:** Pipeline slugs such as `letter-0020-f-dostoevsky` (long, and they change when sender metadata
  improves); zero-padded numbers.

## D13. Titles: the printed heading on the page, metadata titles for search (2026-11-21)

- **Decision:** The owner asked for both archival fidelity and search; they are kept in separate places.
  - On the page: no invented titles. A small kicker gives the printed heading as printed ("XX · To his Brother
    Michael"); the headline is the letter's own opening words, cut at the first sentence end, else a clause
    break, within about 90 characters, with an ellipsis if cut. Curated letters will keep their hand-written titles.
  - In `<title>`, Open Graph and Twitter tags: "Sender to recipient, date written out · Paper Lanterns", from
    metadata with full names from the pipeline's `edition.toml` (e.g. "Fyodor Dostoevsky to his brother Michael,
    22 December 1849"), falling back to "Sender, date", "Letter to recipient" or "Letter" when parts are missing.
  - Meta description: the opening words, up to about 155 characters.
  - schema.org JSON-LD: a `Message` on each letter (author, recipient, dateCreated, locationCreated, licence,
    url, and `isPartOf` the `Book` with translator, publisher, 1914 publication and the Internet Archive scan),
    a `Book` on each collection page, a `WebSite` on the home page. `check_site.py` fails if any block does not
    parse. Canonical links on every page; Hugo writes `sitemap.xml`.
- **Why:** Readers see only what the printer printed; search engines get clear, accurate metadata.
- **Rejected:** Hand-written editorial titles for book letters (invented text on the page).

## D14. The whole library is in; pages degrade cleanly when data is missing (2026-11-21)

- **Decision:** All 39 compiled editions (5,017 letters) are synced. Rules that keep large or uneven books readable:
  - A book with no Internet Archive item (today only `vivekananda-letters-1944`, made from a PDF elsewhere) shows
    no scan views, no "light it on the page" hint and no scan images; it says so in plain words.
    `check_site.py` fails on any archive.org address with an empty item id.
  - Generated covers use the frontispiece, else the title page, and draw the page strip from the pipeline's
    run-length `page_runs` (one rectangle per run, not per page): the home page fell from 836 KB to 80 KB.
  - The home page shows the seven largest volumes; the collections page groups every volume by collection,
    in order of publication.
  - The home page's opening salutations are 24 distinct ones from dated letters, spread evenly across the
    library's timeline, keeping only text that is short and ends in punctuation (longer text in that field is a
    pipeline misreading of the letter's first words).
  - Year charts space their ticks by span (5, 10, 50 or 100 years) and compress stroke stacks so the busiest year
    stays within the chart; the decade chart thins its labels as decades multiply.
  - Synced content is rendered from the pipeline's committed code, not from uncommitted work in its folder.
- **Why:** Every book must read well without hand-tuning; missing data must look intentional, never broken.
- **Size:** about 47 MB of pages and 57 MB of downloads in this repository; the largest file is 2 MB.

## D15. The old site's hand-curated content moves here at its own addresses (2026-11-21)

- **Decision:** `scripts/import_legacy.py` copies the old Astro site's published Markdown (87 letters, 10 essays,
  5 lectures, 2 speeches, 1 garden note, 6 curated sets) into `content/{letters,essays,lectures,speeches,garden,sets}/`
  verbatim, so hand-written titles, sources, context and links are exactly as published. Hugo permalinks keep
  `/letter/<file>/`, `/essay/<file>/`, `/lecture/<file>/`, `/speech/<file>/`, `/garden/<file>/` and
  `/collection/<file>/`, with list pages at `/letters/`, `/essays/`, `/lectures/`, `/speeches/` and `/garden/`.
  `verify` fails if the copy drifts from the old repository (when that folder is present). Deliberate exceptions:
  - not migrated: `aristotle-alexander-335bc.md.disabled` (never published) and garden notes marked private;
  - raw HTML poem blocks and `<h5>` headings in Thoreau's "Walking" become Markdown verse with hard line breaks
    and a `{.poem}` class (same 12,500 words in the same order), because this site renders no raw HTML; any
    other raw HTML stops the import;
  - dates such as `62-01-01` (Seneca), which the old site showed as 1962, are padded to `0062-01-01` and shown
    as "AD 62". A date on 1 January is shown as the year alone, since that is how the old site recorded a year
    with no known day.
  - The old themes (`src/content/themes/`) are byte-identical to the six sets and were never served (404 on the
    live site), so they are not migrated separately.
- Each curated page says plainly that it was chosen and transcribed from the named source and has not yet been
  set beside a scan, unlike the collections. YouTube recordings are linked, never embedded (no third-party frames).
- **Why:** Old links keep working and the owner's curation survives unchanged.
- **Open:** the old site's own verification report (45 letters) predates many of the 87 now live; see open questions.

## D16. Every old-site address resolves; old endpoints and the service worker are handled (2026-11-21)

- **Decision:** `legacy-addresses.txt` lists the 128 addresses the old site served: the 123 in its live sitemap
  (paperlanterns.ink, read 2026-11-21) plus `/rss.xml`, `/search-data.json`, `/api/random-content.json`,
  `/sw.js` and `/manifest.json`. All are in the published-address ledger, and `addresses.py check` fails if
  any leaves it. Served here: every content page, `/letters/`, `/essays/`, `/lectures/`, `/speeches/`,
  `/garden/`, `/collections/` (which now also lists the six curated sets), `/about/` (the owner's own About text
  kept word for word, its outdated figures replaced by live counts and a short factual section on the
  collections), `/rss.xml` (books and curated pages), and the two JSON endpoints in their old shapes.
  Redirected (301): `/archive/` to `/letters/`; `/admin/`, `/command/` and `/offline/` to `/`. `/sw.js` is a
  replacement service worker that deletes the old site's caches and unregisters itself, so returning visitors
  are not stuck on cached old pages. `check_site.py` also fails if the feed is not well-formed XML or a JSON
  endpoint does not parse.
- **Why:** The owner's rule: no published link may break.

## D17. Search with Pagefind: a static index built at deploy, one CSP allowance (2026-11-21)

- **Decision:** Pagefind 1.6.0 (CloudCannon; a single Rust binary, the standard search tool for static sites,
  MIT licence, released 2026-11-01) indexes the built site after Hugo runs. Version pinned in `.pagefind-version`;
  CI downloads the official release and checks its SHA-256. Only reading text is indexed: collection letters
  (with their printed headings), the hand-curated pages and each book's introduction (`data-pagefind-body`),
  with page furniture marked `data-pagefind-ignore`. `/search/` uses Pagefind's JavaScript API with our own
  results list built from text nodes (excerpt highlights copied as `<mark>` elements, nothing inserted as HTML),
  loaded only on that page. The CSP gains exactly one allowance, `'wasm-unsafe-eval'`, which Pagefind's
  WebAssembly needs; scripts, data and styles still come only from this site.
- **Why the platform is not enough:** a static site has no server to search on, and a hand-rolled JSON index
  of 5,000 letters would be several megabytes per visit; Pagefind fetches only the few small chunks a query needs.
- **Size:** about 33 MB of index chunks; about 10,700 files in the whole built site (Cloudflare Pages allows
  20,000; `verify` fails above 19,000). The search page works only with JavaScript and says so.
- **Rejected:** Pagefind's own UI (writes HTML strings and styles); a hosted search service (third party, cost).

## D18. People and Explore are generated from the content, never typed by hand (2026-11-21)

- **Decision:** `scripts/build_indexes.py` derives `data/decades.json` (every decade with a dated letter and its
  letters) and `data/people.json` from the synced collections and the hand-curated pages; Hugo content adapters
  (`content/explore/_content.gotmpl`, `content/people/_content.gotmpl`) turn them into `/explore/<decade>s/`
  (51 pages, first-century decades labelled "AD") and `/people/<name>/` (103 pages). `verify` fails if the
  files are stale.
- People are listed as the data records them, not as inferred writers: everyone credited on a volume with the role
  exactly as recorded ("tr.", "ed."; "named on the title page" when there is none), the writers named on the
  hand-curated pages, and counts of collection letters only where the signed name (or the pipeline's
  edition.toml full form) equals a credited name exactly. So the East India Company appears as credited on its
  six volumes, and anthology contributors appear only where a signature matches.
- `data/people-same-person.json` joins printed forms of one person (today only Gandhi's three forms); a pair is
  added only when certain.
- The decade chart links each decade to its Explore page. People and Explore addresses are recorded in the ledger
  like any other.
- **Rejected:** guessing writers from book titles or matching names loosely (would publish wrong attributions).

## D19. Design refinements from the owner's review: header, menu, covers, decade chart (2026-11-21)

- **Header:** six links (Collections, Letters, Essays, People, Explore, About); the logo is the way home and
  search is an icon beside the menu button. The full row shows only from 1100px, where it fits on one line;
  nothing in the header may wrap. `check_mobile.mjs` now also runs at 935 and 1280px and fails if the logo or a
  header link wraps.
- **Menu:** a full-screen reading sheet instead of a dropdown: a search field first, then each destination in
  large Newsreader with a line of real figures (volumes, letters, decades), the current page marked with the
  lamp dot. Built on `<details>`, so it works without JavaScript; with it, the page behind stops scrolling and
  Escape closes it.
- **Covers carry no scans.** Cropped scan plates could not be controlled per book (portraits on some, a sliver of
  title-page type or blank paper on others, poor contrast). Each cover is now typographic: collection tint and
  accent, title and writer, and the shape of the book itself drawn from its page strip (tall where letters are
  printed, middling for the editor's pages, short for front matter and index), as fine page hairlines. Scans stay
  where they are seen whole: framed on the book page and beside each letter.
- **Decade chart:** long silences (more than four empty decades) fold into a short `//` break labelled with its
  dates, so the crowded centuries get the width; the chosen lantern glows with a halo and shows its count; century
  labels are italic serif; scrollbars are thin, and the chart scrolls sideways only below 720px.
- **Why:** the owner's review: "Why does the header suck?", "Looks boring and lazy?", covers "out of contrast,
  clipped", "How do we design this to be more beautiful?"

## D20. Cover system and book-page order (2026-11-21)

- **Covers** (supersedes the cover paragraph of D19): typographic, no scans, three axes of real difference.
  - Colour follows the era of the letters (the weighted middle year): parchment and umber before 1600, madder
    for the 1600s, sage for the 1700s, cornflower for 1800-1849, lavender for 1850-1899, slate teal after 1900,
    grey when undated. The collection is a small italic label, no longer the colour.
  - Layout follows the credits: one writer named on the title page makes their name the hero; two make a pair
    joined by the site's two-lantern string (Sand and Flaubert, Nietzsche and Wagner, Faraday and Schoenbein);
    anthologies credited only to editors or compilers make the title the hero.
  - The picture is the book's own lanterns: one per decade of dated letters on a sagging string, longer where more
    letters survive, the busiest lit. A miniature of the site's decade chart, true for every book.
- **Book page order:** title, figures and "Read the first letter", then the letters straight away (grouped by the
  writer's life periods where the book has them, otherwise by decade, with jump links and two-line openings), then
  the year chart, page strip, downloads and colophon. Before, readers met three charts and the downloads before
  learning the letters could be read.
- **Why:** the owner's review: covers lacked style and looked the same; the book page buried the letters.

## D21. The header steps aside while you read (2026-11-21)

- **Decision:** on every page except letter pages, the header hides while you scroll down past the first screenful
  and slides back on any scroll up, with a hairline and slight translucency; never hidden while the menu is open;
  no motion for readers who ask for reduced motion; without JavaScript it simply stays at the top. Letter pages keep
  their own toolbar and, on phones, the bottom reading bar instead.
- **Why:** a permanently sticky header costs about a tenth of a phone screen on every scroll; a static one strands
  readers at the bottom of 400-letter books.

## D22. Book pages are built around the letters (2026-11-21)

- **Decision** (supersedes the book-page order in D20): a title band in the book's era colour with its lanterns, a
  one-sentence description assembled only from data ("434 letters of Tipu Sultan, written between 1785 and 1811,
  translated by William Kirkpatrick, printed in 1811…"), "Read the first letter", "Browse all letters" and a one-line
  download list; then the first letter as a showcase; then the letters, with tabs (life periods or decades) that
  stay in reach and underline the group on screen; then one "About this edition" section holding the colophon,
  the frontispiece and title-page plates, figures, year chart, page strip with a printed-style contents list keyed
  to it, the files, and the checking stages. Letter rows are set like the head of a small letter: date and place,
  the opening words upright with a lamp-red hanging quote, then the printed number and recipient.
- **Why:** the owner's review asked for the page to be redesigned around reading, with beauty, elegance and
  refinement as the measure.

## D23. The address is paperlanterns.ink (2026-11-21)

- **Decision:** `baseURL`, canonical links, the sitemap, structured data and the credit line use
  `https://paperlanterns.ink/`, the domain the old site already lives on, so the new site replaces it in place.
- **Rejected:** paperlanterns.inc, which was a typo and does not resolve.

## D24. Every book shows its reading score and says plainly that a machine read it (2026-11-21)

- **Decision:** the pipeline's 100-point rubric score travels into each book's front matter (`quality`: score, each
  pillar with its maximum, places flagged). Book pages show it as a seal under the title ("Read by machine. Not yet
  proofread by people. Expect a few slips.") linking to a "How this text was read" section in About this edition: what
  a vision language model is, the five parts of the score, the proofreading stages, and an invitation to Akshara's
  community. Every letter page repeats the status in one line under "How it was read". `/reading/` lists what
  machine reading tends to get wrong, in any book and in letters especially, and how the score is worked out.
  `check_site` fails any book page without exactly one score between 0 and 100. "Typed exactly as printed" became
  "read by machine", because typing implied a person had done it.
- **Why:** the owner wants readers to know the text is a machine reading with a low but real error rate, without it
  reading as an alarm, and to see that proofreading is open to volunteers. The tone is a note, not a warning: no
  warning colours or icons.
- **Rejected:** a banner on every letter (it would shout over the letters); hiding the score in the colophon only
  (the owner asked for it to be prominent).

## D25. The old collections subdomain redirects as a whole, not page by page (2026-11-21)

- **Decision:** when the Astro sites are shut down, `collections.paperlanterns.ink` gets one Cloudflare redirect
  rule sending every address to `https://paperlanterns.ink/collections/`. The main domain keeps its page-by-page
  redirects (`static/_redirects`), which already exist and cost nothing.
- **Why:** the owner is letting the old subdomain go. Its collections are being digitized afresh (three are already
  on the site; Glimpses of Bengal and Nehru's Letters from a Father to His Daughter are listed in the pipeline's
  `config/wishlist-additions.json`), so its 256 letter addresses have no exact new homes. One rule keeps old links
  and search results from ending in an error.
- **Rejected:** 256 individual redirects (no reliable one-to-one mapping, upkeep for little gain); no redirect at
  all (every old link breaks).

## D26. Deploy by uploading a checked build; Cloudflare builds nothing (2026-11-21)

- **Decision:** the site goes live by `wrangler pages deploy` of a folder built and checked on the owner's machine
  (`./verify`, then `hugo --gc --minify` and the pinned, checksum-checked Pagefind). The Pages project
  `paper-lanterns-site` is a direct-upload project, not connected to GitHub. The old collections subdomain is moved
  to a three-line redirect Worker kept in `ops/collections-redirect/`, because Wrangler's login can manage Workers
  domains but not zone redirect rules. Hashed scripts and stylesheets get a year-long immutable cache.
- **Why:** the pre-launch security review pointed out that Cloudflare's build machines do not ship Pagefind, so a
  Cloudflare build would fetch an unpinned package on every deploy. Uploading the build that passed `verify` keeps
  every dependency pinned and checked.
- **Rejected:** a Cloudflare Git build (unpinned Pagefind); deploying from GitHub Actions (needs a Cloudflare API
  token stored as a GitHub secret; worth doing later, with the owner's agreement, so deploys do not depend on one
  laptop).

## D27. The site runs as a Worker serving static files, not a Pages project (2026-11-21)

- **Decision:** `wrangler deploy` uploads the checked `dist/` folder to the Worker `paper-lanterns-site`, which has no
  code of its own (`[assets]` only, `html_handling = "auto-trailing-slash"`, `not_found_handling = "404-page"`).
  `_headers` and `_redirects` work the same way. This replaces the direct-upload Pages project in D26; the rest of
  D26 (Cloudflare builds nothing, deploys use the pinned Pagefind) still holds.
- **Why:** the owner's choice: Workers is where Cloudflare is putting its effort, and the old collections subdomain
  already runs as one. Tested before launch: all pages, all 128 old addresses, headers, the 404 page and search
  behave exactly as on Pages.
- **Rejected:** keeping the Pages project.

## D28. Launch: paperlanterns.ink moved to the Worker (2026-11-21)

- **What changed:** the two CNAME records for `paperlanterns.ink` and `www` (to `paper-lanterns.pages.dev`) were
  deleted with the `cf` CLI and both hostnames attached to the `paper-lanterns-site` Worker as custom domains, which
  recreates their DNS; both were then detached from the old `paper-lanterns` Pages project. The zone route
  `collections.paperlanterns.ink/*` and that hostname's custom domain now point at
  `paper-lanterns-collections-redirect`. The site Worker's workers.dev address is off.
- **Checked live:** all 128 old addresses resolve to a page, security headers present, 404 page returns 404, old
  subdomain answers 301 to `/collections/`.
- **To undo:** recreate the two CNAMEs to `paper-lanterns.pages.dev` (after removing the Worker custom domains),
  re-add the domains to the `paper-lanterns` Pages project, and point the route back at `paper-lanterns-collections`.
- **Left in place on purpose:** the old Pages project and the old collections Worker, until the owner agrees to
  delete them. The unused `paper-lanterns-site` Pages project from D26 was deleted with the owner's OK.

## D29. Home letter and year chart redrawn from the approved canvas (2026-11-22)

- **Home:** the dateline now comes before "Dear reader,". The dot hangs in the margin, so the words line up with
  the body. On phones the letter sits on a narrower sheet. Paragraphs are indented, with no gap between them. The
  sign-off starts 38% from the left. Each postscript is one whole row you can tap, on the grey wash. Approved by the
  owner on their phone; the opening words are not in small caps.
- **Year chart:** one 14×7 block per dated letter, stacked by year, with each year's count above (the busiest year
  larger). The writer's periods are bands across the full height, named above. The longest silence of three years
  or more is named and bracketed. The block for the home page's P.S. letter is in the lamp colour, with a leader
  line up to its date and `featured_note` (from `content/_index.md`). Everything comes from each book's
  `year_counts` and `periods`.
- **Which periods are shaded:** none, by default. Every period name is set in the same grey italic. A book can
  mark periods in `data/marked_periods.json`, which shades them and darkens their names. For Dostoevsky the marked
  periods are The Fortress, Prison at Omsk and Semipalatinsk: his arrest, prison and Siberian exile. The flag lives
  in the site, not the book data, because the book data is copied from the pipeline and verify rejects edits to it.
  The build fails if a marked name doesn't match one of the book's periods. Shading every second period was tried
  first and rejected in design review: it suggested a meaning that isn't there.
- **The silence label:** centred on the gap, with a bracket spanning the gap's full width and no background. When
  the gap is too narrow for two lines, the label goes on three shorter ones. Band edges step around the label.
- **Rejected:** HTML blocks with inline positions, as the canvas drew them. The CSP forbids inline styles, so the
  chart stays an SVG and scrolls inside its own box on phones.

## D30. A denser, more printed reading setting for letter text (2026-11-22)

- **What changed:** letter text is now 19px on phones and 21px on computers (was 20 and 21.5). Lines are 1.5 apart
  on phones and 1.56 on computers (was 1.66), so a paragraph holds together as a block. The weight is a touch
  heavier, 430. Paragraph indents are 1em (was 1.5), still with no gaps. The book's own heading is set in small
  capitals. The dateline and valediction are in italic and the signature is in small capitals. The letter's title
  is calmer (28px on phones, from 34), because it is the letter's first sentence printed again just below. The
  site's copy of the book's heading is shown only when the text has no heading of its own. In the phone bar,
  "Next" is the strongest of the four buttons, and "Page" now reads "Scan".
- **Why:** the owner felt the text was under-styled. The cause was looseness: wide spacing, short lines and a thin
  weight. Approved from a before/after comparison of real pages.
- **Fonts:** the letter text uses the full Newsreader font files (the "Newsreader Text" family in `static/fonts/`,
  from Google Fonts, under the same OFL licence). Only the full files allow weight 430 and shapes tuned to the text
  size. They add about 220 KB for Latin, roman and italic, loaded only on pages that set letter text. Everything
  else on the site keeps the small fixed-weight files. These are font files, not a package, so no dependency was
  added.
- **Rejected:** wider phone margins (the text would no longer line up with the logo); gaps between paragraphs
  (indents already mark them, and letters were printed that way); justified text on phones (gaps open between
  words).

## D31. Share cards for the home page, every book and every letter (2026-11-22)

- **What:** every page now names a 1200×630 share card (`og:image`, with its size and alt text, and
  `twitter:card` `summary_large_image`), served from paperlanterns.ink itself. Before, book and letter pages
  hotlinked a portrait scan from archive.org and every other page had no image. The design was approved by the
  owner from a canvas: the home card is "Dear reader," with the site's description and live counts; a book card
  sets its frontispiece plate beside the title, subtitle, year, letter count and span of years; a letter card makes
  the letter's first words the picture, with names, date and place. Lists, People, Explore and essays use the home
  card.
- **How:** Hugo writes a `card.html` beside each of those pages (an output format, `layouts/**/*.ogcard.html`),
  so the data, counts and escaping stay in Hugo's templates and its HTML escaping covers every title and name.
  `scripts/og_cards.mjs` opens each in the headless Chromium the phone-width check already uses, steps long text
  down until it fits, saves the image beside the page and deletes the `card.html`. No new dependency: a browser was
  already required, and Node's built-in modules do the rest. Hugo's own image tools were rejected because they
  cannot set italic Newsreader with kerning, wrap balanced lines or draw the cover; a Worker that draws cards on
  request was rejected because the site stays static.
- **Size:** letter cards are palette PNGs (`scripts/png_palette.mjs` keeps the 256 commonest colours; about 35 KB
  instead of 80 KB from Chromium), and cards with a photographed plate are JPEG at quality 88. Drawn cards are
  cached in `.cache/og/` by a hash of their page, the fonts and the scripts, so a rebuild draws only what changed;
  CI restores the same cache.
- **Books without a frontispiece** (23 of 39) show their typographic cover from the site in the plate's place.
  The plates are fetched once from the Internet Archive by `scripts/fetch_plates.py` and committed under
  `assets/og/plates/`, so builds and tests never use the network.
- **Never a guess:** a card whose text cannot be fitted stops the build. Two data quirks are handled openly
  instead: a subtitle that repeats the title is left out, and a name line longer than two lines (a heading the
  book printed where names would be) is cut with an ellipsis.
- **Not in the address ledger:** card images are named by each page's `og:image` tag and never linked for readers,
  and a card may change from PNG to JPEG when a book gains a plate, so `scripts/addresses.py` leaves them out.
- **Letter number:** the card says "Letter XX of 87" with the book's own numbering, stripped of "LETTER", dots and
  brackets, or the letter's place in the book where it has none or where the record holds a heading there instead.

## D32. A journal for essays and notes from the making of Paper Lanterns (2026-11-22)

- **What:** a new section at `/journal/`, in the header between Explore and About, with its own feed at
  `/journal/rss.xml` (every post in full). The first post, the owner's introduction, is still being written; the
  journal is in the header and the phone menu from the start (the owner asked for it there before the first
  post); until a post exists, `/journal/` says the first entry is being written.
- **Name:** "Journal" rather than "Blog": the site reads like a press, and a press keeps a journal. The existing
  Garden (short links and quotations from the old site) stays where it is, at its old addresses; it can fold into
  the journal later if the owner wants one place.
- **How it looks:** chosen by the owner from three directions on a design canvas ("The Contents", over "The Open
  Book" and "The Lantern String"). The journal page is a review's contents page: entries numbered in lower-case
  Roman numerals counted from the first post, each with a lantern from the mark hanging from the rule above it, the
  newest lit. The newest entry (or one marked `featured: true`) is set at length: date and reading time in words,
  a display title, its italic subtitle and its opening two paragraphs; earlier ones follow as numbered lines with
  dotted leaders to the date. A post opens with a ruled line naming its number and date, a display title in
  Newsreader's large optical size, its subtitle and byline; the first paragraph is set larger. From 1100px the body
  is a three-column page: section numbers (Roman, from CSS counters) in the left margin, the text on a 680px
  measure, and footnotes moved beside their paragraph in the right margin; on phones they sit under it. A `{.pull}`
  blockquote is a pull quote reaching into the margin; a blockquote whose last line starts with a dash shows that
  line as its source. Each post ends with the author's name beside the lantern mark and a "Cite this entry" line.
  Rejected: the open book (its two-page spread falls apart on a phone and repeats the post's opening) and the
  lantern string as navigation (crowded past eight entries, needs JavaScript, small touch targets); the string
  survives as the lanterns beside each number. No JavaScript is used.
- **Pictures:** a post is a folder (`content/journal/<slug>/index.md`). A file named `cover.*` beside it is the
  cover; it needs `cover.alt`, `cover.credit` and `cover.licence` in front matter or the build stops, so no
  picture is published without saying whose it is. Pictures in the text must be files beside the post (the CSP
  blocks other sites anyway) and need alt text. Hugo resizes them to WebP at build time and never enlarges them.
- **Share card:** each post gets one (D31's machinery, a fourth kind): "From the journal", the title large, the
  subtitle, author and date.
- **Markdown from elsewhere:** posts are expected to be pasted from a chat tool, so the journal's render hooks are
  strict where a mistake would be silent: a `#` heading, a footnote reference with no note and a post with no
  `slug` stop the build with a plain message. Code blocks use CSS classes (Hugo's inline colours break the CSP),
  and a picture on its own line is a figure, not wrapped in a paragraph. `check_site.py` now also fails a feed
  that is escaped twice or uses relative addresses, and any page where a template printed a Go error such as
  `%!s(<nil>)`.
- **No licence claimed** on journal posts: they are the owner's own writing, unlike the public-domain letters,
  so the footer's CC BY line for transcriptions does not cover them and the JSON-LD names no licence.
- **Rejected:** a separate blog tool or subdomain (a second thing to maintain and deploy); comments (a server,
  moderation and personal data); a newsletter signup (the same, plus a third party). The feed covers following.

## D33 — Cloudflare Web Analytics counts visits (2026-11-22)

- **Decision:** allow Cloudflare Web Analytics in `params.security.csp` (and the matching `[server.headers]` copy in
  `hugo.toml`): `https://static.cloudflareinsights.com` in `script-src` and `https://cloudflareinsights.com` in
  `connect-src` (in addition to `'self'`, which covers `/cdn-cgi/rum`). Cloudflare injects the beacon on the
  `paperlanterns.ink` zone, so the templates stay unchanged.
- **Why:** after launch the strict CSP blocked `beacon.min.js` on every page and no visits were counted. Cloudflare
  already serves every request, sets no cookies, and adds no new third party.

## D34. Letter page toolbar, letters rail and reading settings redrawn; light and dark on every page (2026-11-26)

- **Toolbar:** quiet text controls without boxes: "Letters", a "Text / Text and scan / Scan" switch underlined in
  lamp red, "Aa" for reading settings, and the light/dark button. The book title and "Letter 1 of 281" sit beside
  the logo; phones show only the position ("1 of 281") and the light/dark button, the rest stays in the bottom bar.
- **Letters rail** (was "Nearby letters"): the letters around this one hung on a thread like the site's lanterns,
  each with its opening salutation (the printed words up to the first dash, never invented), "to" the recipient
  and the date; the current letter is the lit lantern. A hairline shows how far into the book this letter is. On
  computers it stays beside the text while you scroll; on phones it rises from the bottom as a sheet.
- **Reading settings** left the rail for their own "Aa" panel: text size, line width, page (Light, Dark, Device)
  and Focus, which is now explained in a line and left by "Leave focus" or Escape.
- **Light and dark everywhere:** a moon/sun button in every page header. With no choice made, pages follow the
  device's setting. A small `theme.js` in the head decides before the first paint, so a dark page never flashes
  white; it is a separate file because the CSP allows no inline script. Book title bands get a dark version of
  their era colour; the small covers stay light, like printed covers.
- **Also:** the reading-score seal set the figure and "/100" side by side and "97.5/100" ran out of its ring; the
  figure now sits above "/100", centred.
- **Why:** the owner's review: the letter page's toolbar, panel and layout looked "a little shoddily designed",
  "Nearby letters" felt under-designed, and dark mode could only be reached from inside a letter.
- **Rejected:** keeping the settings inside the rail (it made the rail long and mixed two jobs); a dark mode
  without a stored choice (readers who prefer dark on a light device, or the reverse, need to override it).

## D35. Letters rail, second pass (2026-11-27)

- **Heading** is now the stretch of time the nearby letters cover ("May 1617", "Aug 1876 – Jan 1877"), worked
  out from their dates, instead of a second "Letter N of M" (the toolbar already says it). A book's own period
  name, where it has one, sits under it. With no dates at all it says "Letters nearby".
- **Each entry** gives the date first and never breaks it across lines; a long recipient stops at two lines.
  Opening words are 16px, a step below the letter's text, so the rail reads as a list to pick from.
- **Capitals:** an opening that the transcription keeps in capitals ("RIGHT Honourable", "SIR,") is drawn in small
  capitals with each word's first letter full size, as the old printings set it. Only the drawing changes; the
  text, what a screen reader reads, and what is copied stay exactly as transcribed.
- **Why:** the owner's review of D34: dates split across lines, capitals shouted, long recipients ran to three
  lines, the entries were as big as the letter, and the position was shown twice.
- **Rejected:** one line per entry with the recipient cut short (it cut even "to Johannes Brahms" in a 300px rail);
  lower-casing the capitals in the text itself (it would change what screen readers and copying get).

## D36. Letters rail: heading back, line to the bottom, closing remembered (2026-11-27)

- **Heading:** "Letters nearby" is the rail's heading again; the date range of D35 moved under it as a quiet line,
  with a book's period name after it ("Jul 1849 – Jun 1855 · The Fortress"). The range is left out when the
  nearby letters jump back more than a year in date, as in an anthology ("Selected English Letters" goes 1478,
  1566, undated, 1725, 1702), where "1478 – 1566" was wrong and any range would mislead. Small slips in a printed
  series (a 16 May letter before a 15 May one) still get a range.
- **Line:** on computers the rail is always a full screen tall, so its dividing line runs to the bottom edge
  instead of stopping where the list ends.
- **Hiding:** the rail stays closable on computers, because "Text and scan" and readers who want a calmer page
  need the width. Closing it is now remembered in this browser (`pl:rail`), so it no longer reopens on the next
  letter; `theme.js` hides a closed rail before the first paint so it does not flash open.
- **Why:** the owner's review of D35: the date with no heading read oddly, the line "drops off", and they asked
  whether hiding the rail makes sense.
- **Rejected:** removing the close button (the rail would then always take 300px from the scan view); a range for
  anthologies (it would suggest an order the book does not have).

## D37. Covers as cloth-bound volumes with glowing lanterns (2026-12-01)

- **Decision** (supersedes the look of D20; its three axes stay): each cover is a small cloth-bound book. Deep
  era colour (umber, madder, moss, navy, plum, teal, graphite when undated) on a fine linen weave, a shaded spine and
  a double gilt rule; cream type set centred like a title page (series and span above, writer or title as the hero,
  a lamp between two hairlines, the book's title below, letters and printed year at the foot). The decade string,
  pinned at both ends, carries paper lanterns that glow softly by how many letters their decade holds; the busiest
  burns lamp-red. Lanterns shrink when many decades share the string, and the picture gives up height before any
  text is cut. Cover type is sized in container units, so a cover keeps its proportions at every width and on the
  share card without separate sizes. Covers no longer reuse the page's `.pair` colour, which had turned two-name
  covers grey on the night page.
- **Why:** the owner's review: the covers "suck". Pale tints with thin hairlines read as unfinished, most books
  showed one or two dots on a wire over half an empty cover, and on the night page two-name covers were nearly
  invisible. A second pass for refinement replaced hard-edged glow discs, a diagonal mesh and window-sized type.
- **Rejected:** scan plates again (D19's reasons stand); an envelope or postage-stamp motif (a gimmick that would
  say the same thing on every cover).

## D38. Reading page, book page and site-wide refinement pass (2026-12-04)

- **Decision:** a design-only pass across the site, led by the owner's annotated review.
  - *Reading page.* A letter's head is set like a printed heading (number and period above; sender, then recipient
    in italic; date and place), and a diary entry's head is its date with the writer beneath. The scan panel now
    shows every printed page a letter spans, with a pager, follows the reading position, and washes out the other
    letters that share a page. Reading settings gain line spacing, indented or spaced paragraphs, ragged or justified
    text, a Paper (sepia) page and a switch for printed page numbers, all applied before first paint and restored
    by one "Restore the standard setting". Paragraphs stay indented by default (D30 stands). The letters rail is a
    thread with year markers; the record below a letter is a ruled list (written, printed in, in the book, how it
    was read, the whole book, cite) with a small locator instead of a page barcode.
  - *Book page.* A reading seal (score in a thin lamp ring, two quiet lines, no box), the first letter as an epigraph, decades as small
    paper lanterns, downloads as a "take the book with you" row, and "The book, page by page" as one band of merged
    runs plus a contents list in which each part shows where it sits. Year by year uses soft warm tiles, dashed
    place edges and a lamp-warm wash for the hard years; reference links are a ruled list; life dates are italic.
  - *Elsewhere.* Greetings wall in warm italic with lamp points between greetings; the P.S. lines are typeset
    postscripts under a hairline instead of a washed box; cover captions reduced to the
    book's title and credit; the decade chart hangs real lanterns and its writer list runs in two columns beside a
    sticky decade; collection shelves are modest ruled rows; footer is an even four-column close with a sign-off;
    prose headings are italic instead of synthesized small caps (Newsreader has no `smcp`); search has a ruled
    writing line and filters by kind of page.
  - *Ground.* The page is white (#fff) with warm near-black ink, and the washed bands are a barely-tinted
    neutral (#f7f6f3), replacing the beige paper the owner felt was a cliché; the sepia "Paper" page remains
    in the reading settings. The record below a letter shows a thumbnail of its first printed page, and gives
    the letter's place as "the 2nd of 78 letters in the book, numbered 426 by its editor" (it had shown the
    editor's number against the count). The greetings wall takes at most two greetings from any one book, and
    each decade on the decade chart shows one opening line from those years.
- **Why:** the owner found the reading page, the book page and much of the chrome "clumsy", "unfinished" or
  cartoonish, and asked for a calm, well proportioned, refined whole. Letters starting mid-page showed only one scan
  page, which hid most of the letter's source.
- **Rejected:** icons for the footer's links (words are clearer and a brand logo for GitHub would be the only
  coloured mark on the page); hover highlighting of text blocks while reading (distracting; click only); spacing paragraphs by
  default (D30); a barcode of leaves (read as noise); red as the band colour (too loud beside the decade chart).

## D39. Greetings wall shows greetings, not addresses (2026-12-04)

- The home wall now takes only salutations of 40 characters or fewer that contain a lower-case letter. Longer ones
  were nearly always full superscriptions ("Captain …, commanding U. S. Steamer …"), and all-capital ones shouted
  over their neighbours. About 97 greetings across the library still qualify, so the wall keeps its 24.
- Where a printer set the opening word or words in capitals ("RIGHT Worshipful,", "LOVING Friend …"), the wall shows
  that run in ordinary case (`greeting-case.html`). This is display on the home page only: the letter page, every
  download and the pipeline text keep the printed capitals, as AGENTS.md's fidelity rule requires.
- The point between greetings now ends one greeting (joined by a no-break space) instead of opening the next, so a
  wrapped line never begins with a stray dot; a closing dash ("Dear A., —") stays on its word's line.
- Rejected: synthesized small capitals for the printed caps (Newsreader has no `smcp`, and faked small caps look
  thin); dropping the capitalised greetings outright (they are some of the oldest in the library).

## D40. Letters and diaries as one library; the cover in the title band (2026-12-05)

- *Opening letter.* "Dear reader" now speaks for diaries as well as letters, in the owner's own reason for the
  site: both were written for one reader or for none, so they show people unguarded. It says "I", not "we": the
  library is one person's work. The home title, description, footer and menu line say "letters and diaries".
- *Counts.* Diary entries are no longer called letters: the P.P.S. gives letters and diary entries separately, the
  decade chart is "Letters and diaries, decade by decade" with each decade's own unit (letters, diary entries, or
  both), its writers list says "entries" for a diary, and a diary's book page reads "N diary entries by …".
- *Decade lanterns* are warm paper (amber) like the ones on the covers, each with a soft glow by its count; only
  the chosen decade burns lamp-red. They are drawn a little larger.
- *Book title band.* The book's own cover (`cover-art.html`, shared with the shelves) replaces the small string
  of decade lanterns, which repeated the year-by-year chart lower on the page and left the band's right half empty.
- *All collections.* The last tile on the home shelf is a small row of spines, one per collection (up to 28, the
  largest, in order of printing), in each cover's colour and height by size, diaries with a red ribbon end.
- *Contents lists* are a little tighter, with the opening words a step lighter than the recipient; a period
  heading whose years are the same says "1849", not "1849–1849".
- *Cover captions* are the title alone, upright, at most two balanced lines; the subtitle line (mostly edition notes
  such as "Fourth Edition") is gone from the shelves and stays on the book page.
- *Favicon.* The header mark stays as it is (barrel-shaped and ribbed lanterns were tried and read as jars). The
  favicon is the same two lanterns recomposed to fill a square, about twice as large in a tab, with a light string on
  dark browser themes; an apple-touch icon and 192/512 px manifest icons are added, and the manifest is now linked as
  `/site.webmanifest`: `/manifest.json` stays a redirect to the home page for the old site's address, so linking it
  served HTML to browsers. `check_site` now fails any icon or manifest in the page head that is missing or redirected.
- Rejected: keeping the hero lanterns beside the cover (two pictures compete); a stack-of-covers thumbnail for the
  all-collections tile (too busy at that size); a redrawn header mark with caps, ribs and tassels (fussy at 44 px).

## Open questions for the owner

1. **Curated letters' authenticity.** The old site's verification report covers 45 letters; 87 are live now. Should
   the ones added after that report be re-checked before launch?
2. **People.** People pages list everyone as the books credit them. Do you want writers curated per volume
   (for example, separating the East India Company, which received its letters, from the factors who wrote them)?
3. **Akshara community link.** The notice links to https://akshara.ink/. Is there a page for joining the community or
   proofreading that it should point to instead?
4. **Journal licence.** Should your journal posts carry a licence (for example CC BY 4.0, like the transcriptions),
   or stay all rights reserved? Today the site claims none for them (D32).
