# Paper Lanterns — Journal Style Guide (Voice & Cover Art)

Read this before drafting any post in `content/journal/` or generating its `cover.jpg`.

---

## 1. Bhuvan’s Voice & Editorial Style

Paper Lanterns is a solo, passion-driven archival project run out of Bangalore. The Journal should always sound like one real person talking to a curious friend across a table—never like a press release, a corporate blog, or an AI essay.

### What Bhuvan’s voice sounds like
- **Conversational, direct, and slightly loose:** He often opens with a warm, unpretentious greeting (*"Hello, readers."*, *"Hello, fellow traveler."*) and writes the way he speaks—natural rhythm, occasional asides (*"Truth be told..."*, *"Not that you asked..."*), honest admissions (*"I haven't read these yet"*, *"I'm still figuring this out"*).
- **Evocative without being flowery:** When he talks about why letters and diaries matter, he speaks from genuine feeling—about intimacy, vulnerability, lyricality, the private person behind the public book—using plain, vivid words rather than grandiose academic prose.
- **Concrete and grounded:** He links directly to the books, letters, and people he mentions, quotes specific lines that moved him (e.g., Dostoevsky, Seneca, Francis Bacon, Thoreau), and gives real numbers rather than vague hype.
- **Honest about imperfections & constraints:** He openly discloses that vision-language model extraction has low single-digit error rates, that he works alone out of his own salary, that community proofing is the long-term answer, and—whenever an AI like Gemini drafts a post for him—states that clearly right upfront.
- **Warm, low-pressure sign-off:** He thanks the reader for landing on the site, reminds them everything is free and in the public domain, invites feedback/suggestions/API credit support with zero compulsion, and shares his real contact links (`bhuvan@bebhuvan.com`, [Twitter `@bebhuvan`](https://x.com/bebhuvan)).
- **Word choice notes:** Bhuvan uses *"digitizing"* casually (even knowing *"transcribing"* or *"encoding"* is more technically precise); keep it natural and mix in *"transcribing"* or *"restoring"* only where it fits organically. Keep posts tight—don't pad with fluff or repeat the same point twice.

### AI Writing Tells to Kill on Sight
Never let these patterns into a Paper Lanterns journal post:
1. **No "Not X, but Y" / "It's not just X — it's Y" antithesis spam.** (Use at most once if genuinely earned; never as a rhythmic crutch.)
2. **No triadic / rule-of-three padding** (*"rich, vibrant, and timeless"*, *"curated, preserved, and illuminated"*).
3. **No banned AI vocabulary:** *delve, tapestry, testament, beacon, realm, landscape, interplay, underscores, resonates deeply, rich tapestry, quiet power, quiet magic, enduring legacy, luminous, treasure trove of human experience* (note: if Bhuvan himself uses a phrase like *"treasure trove"*, use it in his playful phrasing, not polished AI-speak).
4. **No throat-clearing intros or wrap-up summaries:** Don't start with *"In a world where..."* or *"Since the dawn of time..."*, and don't end with *"Ultimately, Paper Lanterns reminds us that..."*.
5. **No over-polished symmetry or em-dash overload:** Don't put an em-dash in every other sentence. Vary sentence length naturally. Use plain commas, periods, and parentheses where a human would.
6. **No sycophantic or performative transitions:** Cut *"What's more,"*, *"Furthermore,"*, *"Moreover,"*, *"That said,"*, *"Let's dive in"*, *"Here's why that matters:"*.
7. **No invented facts or unverified numbers:** Every volume count, letter count, URL, and quote must be checked against the actual site content (`content/collections/`, `data/prayag_verma.json`).

### Upfront AI Disclosure Rule
When Gemini (or any AI assistant) drafts a post from Bhuvan’s notes or voice dictation, include a short, clear, unmissable disclosure right at the top of the post (before the main body, e.g., an italicized note stating that Gemini wrote the post from Bhuvan’s notes and dictation).

---

## 2. Journal Cover Image House Style

Every post in `content/journal/<slug>/` carries a `cover.jpg` (16:9 landscape, ~1408×768 or 1600×900, saved as optimized JPEG ~200–350 KB) with `cover.alt`, `cover.credit`, and `cover.licence` in front matter (enforced by Hugo build).

### Visual Specification (Locked House Style)
Reference covers:
- `content/journal/welcome-to-paper-lanterns/cover.jpg`
- `content/journal/letters-from-ancient-greece-and-rome/cover.jpg`

Every cover must follow these six invariants—locking the **visual grammar** while **varying the scene, subject, and camera angle** on every post so no two covers ever look like clones of the same desk:
1. **Medium:** Minimalist fine-line black pen-and-ink etching / editorial bookplate illustration with crisp parallel hatching and architectural linework. No watercolor wash, no grey shading fills, no photorealism, no heavy black solid blocks.
2. **Background:** Pure solid white (`#FFFFFF`) with generous white margins framing a centered floating vignette (no outer border or box frame).
3. **Signature Motif (Flexible Placement):** A **pleated diamond-shaped paper lantern** (with a tiny bottom tassel) woven naturally into the scene—hanging from a ceiling cord, a wrought-iron wall bracket, an archway, or a garden branch—never locked to one fixed composition.
4. **Single Spot Color Rule:** Strictly monochrome black ink on pure white, with **exactly one small vermilion-red (`#C0392B`) accent** — e.g., a single wax seal, a silk ribbon bookmark, or a cord tie. Never add a second color.
5. **Distinct Scene & Composition Per Post:** Never repeat the same 3/4 writing-desk-beside-a-window layout. Match the setting and framing to the post's subject:
   - *Intro (`welcome-to-paper-lanterns`):* wooden writing desk beside a shuttered window, twine-tied letters, vermilion wax seal.
   - *Ancient Greece & Rome (`letters-from-ancient-greece-and-rome`):* Ionic stone colonnade, papyrus scroll & wax tablet, vermilion wax seal.
   - *Letters, Diaries, and a Patron (`letters-diaries-and-a-patron`):* tall arched library bookcase packed with bound volumes, wooden step-stool, lantern on a wrought-iron wall bracket, foreground reading stand with an open diary and a single vermilion ribbon bookmark.
   - *Future posts:* vary freely—e.g., an overhead still life of open folios and letters, a veranda arch or coastal lighthouse, a library alcove chair, a music stand with manuscript pages, or a botanical press—always preserving the black ink etching, pure white ground, pleated paper lantern, and single vermilion accent.
6. **Zero Text & Clean Accessibility:** No embedded title text or watermarks in the image. Always write a concrete, descriptive `cover.alt` in front matter.

---

## 3. Technical Checklist for Every Journal Post

- Folder: `content/journal/<slug>/index.md` + `content/journal/<slug>/cover.jpg`
- Required front matter: `title`, `subtitle`, `date` (`YYYY-MM-DD`), `author`, `slug`, `description`, and `cover` (`alt`, `credit: "Paper Lanterns"`, `licence: "CC BY 4.0"`).
- Headings: use `##` and `###` only (never `#` inside the body — D32 render hook rejects `#`).
- Links: use relative site paths (`/collections/...`, `/diaries/`, `/prayag-verma-collection/`) for internal links; verify every linked slug actually exists in `content/collections/`.
- Build & verify: run `./verify --skip-pipeline` (and update `published-addresses.txt` if required by the build script) before committing locally.
