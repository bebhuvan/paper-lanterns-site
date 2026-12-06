# AGENTS.md — Paper Lanterns Site (`paperlanterns.ink`)

Read this file alongside [README.md](README.md), [DECISIONS.md](DECISIONS.md), and [JOURNAL_STYLE_GUIDE.md](JOURNAL_STYLE_GUIDE.md) (voice, anti-AI-tells, and cover art house style for `content/journal/`) before modifying templates, styles, scripts, data files, journal posts, or deployment config. Every invariant below is enforced mechanically by `./verify`.

---

## 1. Design-Only Boundary & Strict Security / Asset Budgets

1. **Pipeline Owns Book Content:** Never hand-edit `content/collections/<book_id>/` or `static/collections/<book_id>/`. Render upstream in `../Paper Lanterns New` (`uv run lanterns render-hugo <book_id>`), copy via `python3 scripts/sync_from_pipeline.py <book_id>`, fetch any new frontispieces via `python3 scripts/fetch_plates.py`, rebuild derived indexes via `python3 scripts/build_indexes.py`, and maintain curated book notes in `data/book-notes.json`.
2. **Strict CSP & Zero Inline Code:** Never emit inline `<script>` (except valid JSON-LD), `<style>`, `style=""`, or `on*=""` attributes. Keep total built JavaScript `<= 50 KB` and total built Worker files `<= 95,000` (Cloudflare Workers Paid `100,000` limit).
3. **Permanent Addresses (`published-addresses.txt`):** Once an address is published, it must stay served or carry an explicit `301` rule in `static/_redirects`. Run `python3 scripts/addresses.py update <built-dir>` **after** `node scripts/og_cards.mjs <built-dir>` (which deletes temporary `card.html` templates).

---

## 2. Git Commit & Live Deployment Discipline

1. **Pre-Flight Hygiene & Secret Gate:**
   - Run `git status --short` at task start and before committing. Keep `git config core.hooksPath .githooks` active (`gitleaks 8.30.1` pre-commit hook). Never commit `.env` or `.env.*` secrets, `.cache/`, `public/`, or `dist/`.
   - Never run `git reset --hard`, `git clean`, or blind `git add -A` when another session has unrelated in-flight edits; stage explicit paths (`git add <paths>`).
2. **Tier 1 — Auto-Commit Locally at Every Verified Milestone (No Prompt Needed):**
   - Once your requested site/design/sync task passes `./verify` (or `./verify --skip-pipeline` when pipeline `./verify` already passed on an unchanged pipeline commit), **commit your changes locally** with a clear Conventional Commit (`feat(...)`, `fix(...)`, `chore(...)`, `docs(...)`) before finishing—never leave completed, verified work uncommitted.
3. **Tier 2 & Tier 3 — Never Push or Deploy Live Without Explicit Owner Instruction:**
   - **Never** run `git push` or `wrangler deploy` automatically.
   - Only push `origin/main` (`bebhuvan/paper-lanterns-site`) and deploy live to `https://paperlanterns.ink` (`rm -rf dist && hugo --gc --minify --destination dist && node scripts/og_cards.mjs dist && pagefind --site dist && wrangler deploy`) when the owner explicitly says **`"take live"`**, **`"deploy"`**, or **`"push"`**—and always verify `git status --short` is empty afterward.
