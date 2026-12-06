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

## 2. Journal Cover Image Design Language: *The Paper Lanterns Mezzotint Plate*

Every post in `content/journal/<slug>/` carries a `cover.jpg` (16:9 landscape, ~1408×768 or 1600×900, optimized JPEG) with `cover.alt`, `cover.credit`, and `cover.licence` in front matter (enforced by Hugo build).

### The House Aesthetic
Paper Lanterns rejects polite white-background vector/ink sketches (the default indie-tech/Substack look) and rejects AI "dark-academia" fantasy orange-glow clichés. Our permanent Journal visual language is **the 19th-Century Mezzotint / Aquatint Plate**—inspired by J.M.W. Turner’s *Liber Studiorum*, British Museum copperplate chiaroscuro, and Vilhelm Hammershøi’s quiet interiors. It pairs naturally with Newsreader serif typography and works seamlessly across all three site themes (Light `#ffffff`, Sepia `#f4ecdb`, and Dark `#1c1a17`).

### Six Non-Negotiable Visual Invariants
1. **Medium & Surface:** Velvety charcoal-soot mezzotint / aquatint printmaking texture with finely grained tonal transitions—like ink scraped back from a darkened copperplate. Never flat digital vectors, never thin CAD line-art, never glossy photorealism, never heavy woodgrain noise.
2. **Palette (Restrained Monochrome + Warm Ivory):**
   - **Ground / Shadow:** Velvety charcoal-soot black (`#141312` to `#1C1A17`—matching the site's Dark theme).
   - **Highlights / Light:** Warm bone-ivory (`#E8DFCE` to `#EEE8DD`) with at most the faintest muted antique brass-ochre (`#B8925A`).
   - **Strictly Forbidden:** Bright orange neon glow, digital radial airbrush halos, saturated colors, or multi-color palettes.
3. **Asymmetric Composition & Silence (55–70% Negative Space):**
   - Never center-align a symmetrical scene or place objects inside a fairy-tale archway.
   - Use quiet, gallery-grade **asymmetric tension** (rule of thirds): let 55–70% of the wide 16:9 canvas remain expansive, velvety dark aquatint silence, anchoring the still-life subject in one corner/quadrant and balancing it with the lantern in the opposite upper quadrant.
4. **The Signature Motif (Quiet Pleated Paper Lantern):**
   - Every cover includes the delicate **pleated diamond paper lantern** suspended on an ultra-fine vertical thread, softly lit from within in muted warm bone-ivory. It acts as a quiet visual counterweight—never an oversized glowing orb dominating the center.
5. **Distinct Still-Life Subject Per Post:**
   - Vary the cropped historical still-life objects and camera angle on every post to reflect the topic while keeping the same copperplate voice:
     - *Letters, Diaries, and a Patron (`letters-diaries-and-a-patron`):* lower-left cropped dark table with an open diary, twine-tied folded letter, and two stacked leather volumes; pleated lantern hanging in the upper right.
     - *Future posts:* e.g., an unrolled papyrus scroll & carved stone fragment (classical), a brass inkpot & folded monsoon-era dispatch (Indian correspondence), a pressed botanical leaf & field notebook (naturalists), a fountain pen across a music manuscript (composers), or a lone ship's logbook & compass (voyages).
6. **Zero Text & Clean Framing:** Full-bleed edge-to-edge velvety mezzotint plate (no inner white border, no box frame, no embedded typography or watermarks). Always write a concrete, descriptive `cover.alt` in front matter.

### Prompt Blueprint for Future Agents
When generating a new Journal cover, start from this structure and swap only the bracketed `[SUBJECT]`:
> *Generate a 16:9 refined 19th-century British mezzotint / aquatint fine-press plate (inspired by J.M.W. Turner's Liber Studiorum and museum copperplate chiaroscuro) — strictly asymmetric, restrained, painterly-monochrome, with ZERO AI dark-academia clichés and ZERO bright orange glow. Ground: velvety charcoal-soot black mezzotint (#141312) with finely grained aquatint tonal transitions. Palette: almost monochrome warm bone-ivory (#E8DFCE) and the faintest muted antique brass-ochre (#B8925A). Composition (asymmetric intimate crop, 60% velvety dark negative space): in one lower quadrant, [SUBJECT — 2–3 concrete historical objects catching soft bone-ivory light]; in the opposite upper quadrant, the small, delicate silhouette of a pleated diamond paper lantern hanging high on a thin vertical thread, softly lit in muted warm ivory. Zero text, zero borders, zero centered archway, zero fantasy glow.*

---

## 3. Technical Checklist for Every Journal Post

- Folder: `content/journal/<slug>/index.md` + `content/journal/<slug>/cover.jpg`
- Required front matter: `title`, `subtitle`, `date` (`YYYY-MM-DD`), `author`, `slug`, `description`, and `cover` (`alt`, `credit: "Paper Lanterns"`, `licence: "CC BY 4.0"`).
- Headings: use `##` and `###` only (never `#` inside the body — D32 render hook rejects `#`).
- Links: use relative site paths (`/collections/...`, `/diaries/`, `/prayag-verma-collection/`) for internal links; verify every linked slug actually exists in `content/collections/`.
- Build & verify: run `./verify --skip-pipeline` (and update `published-addresses.txt` if required by the build script) before committing locally.
