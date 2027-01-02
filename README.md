# Acrostic Labs

**The fourth pillar of digital advertising** — powered at runtime by the official Google GenAI SDK (`@google/genai`) Interactions API using **`gemini-3.5-flash-lite`** with deterministic fact auditing and edge caching.

Google Search Ads, AdSense, and AdMob proved in the twenty-first century that intent-aligned advertising is the most effective economic engine for funding free journalism, independent creators, and universal access to information. Today, zero-click AI summaries and intrusive banner blockers threaten that bargain.

**Acrostic Labs** resolves this crisis without interrupting the reader: it weaves an emotional **Acrostic Signal** (such as `BELIEVE`, `COURAGE`, `HOPE`, `BELONG`, `DREAM BIG`, `FEARLESS`, `PURE JOY`, `KINDNESS`, `FREEDOM`, `TOGETHER`, or any custom 3–28 letter phrase) directly into the initial letters of consecutive lines, sentences, and paragraphs across three live surfaces—**Digital Publishers**, **Generative AI Chat**, and **Text-Rich Social Networks**—while preserving every date, day, time, figure, and underlying meaning verbatim across both desktop and mobile.

---

## Architecture Diagram

```text
+-----------------------------------------------------------------------------+
|                    Acrostic Labs Client (React 19 + Vite)                   |
|                                                                             |
|  [ Digital Publisher ]    [ Generative AI Chat ]    [ Social Networks ]     |
|  - Dense summary lines    - Plain-English prose     - Creator voices        |
|  - Full drop-cap prose    - Woven takeaway core     - Fixed 9-line posts    |
|  - Acrostic/Original view - Continuation prose      - Verbatim continuation |
|  - Live Tile Atelier (7 display fonts, frosted/clear glass, frames, colors) |
+--------------------------------------+--------------------------------------+
                                       |
                        POST /api/acrostic/weave
                        POST /api/acrostic/chat
                                       |
+--------------------------------------v--------------------------------------+
|                  Express Server (server.ts / server/gemini.ts)              |
|                                                                             |
|  1. Fast Single-Pass Synthesis   -->  gemini-3.5-flash-lite                 |
|     - Official @google/genai Interactions API (thinking_level: "minimal")   |
|     - Strict JSON schema output with multi-word phrase break indices        |
|     - Protected facts: dates, years, days, times, and figures kept verbatim |
|                                                                             |
|  2. Programmatic Letter Audit    -->  line[i][0] === letters[i]             |
|     - Automatic targeted repair pass if any initial letter mismatches       |
|                                                                             |
|  3. Deterministic Fact Audit & Edge Cache                                   |
|     - Semantic preservation %, protected fact verification, sub-5ms repeat  |
|       serving via server-side edge cache + client-side preset prefetch      |
+-----------------------------------------------------------------------------+
```

---

## Three Live Surfaces

1. **Digital Publisher (`PublisherSurface`)**
   - Broadsheet editorial design on archival newsprint (`#FAF7F0`) with full content parity across desktop and mobile (zero truncation or dropped paragraphs).
   - Dual woven structures on the same story:
     - **Upper Dense Summary:** Compact inline lines spelling the active phrase vertically with a 6× Gestalt proximity ratio (`2px` intra-word gap vs. `12px` inter-word phrase break).
     - **Lower Feature Narrative:** Toggle between `Paragraphs` and `Sentences`, plus an **`Acrostic / Original`** toggle for direct side-by-side comparison.
   - Shorter phrases keep all remaining canonical paragraphs and sentences verbatim beneath the woven block; longer phrases (>10 letters) map smoothly at sentence level so no content is ever lost.

2. **Generative AI Chat (`AiChatSurface`)**
   - Multi-turn conversational Q&A powered by `/api/acrostic/chat` in plain, approachable English (no cluttered code blocks, charts, or math).
   - Each answer delivers an opening, a single-line **Woven Acrostic Core**, a full **continuation paragraph** so answers never stop short at keyword length, a closing takeaway, and a clickable follow-up suggestion.

3. **Rich-Text Social Networks (`SocialSurface`)**
   - Creator posts across economics, investing, and product design with subtle *"Sponsored via Acrostic"* attribution and fixed 9-sentence canonical fidelity.
   - Switching between single keywords and multi-word phrases re-weaves the post live while keeping all remaining sentences intact underneath aligned flush with the prose column.

---

## Key Differentiators

- **Tile Atelier (`TileAtelierDrawer`)**: Live typography and finish studio with 7 fine-press display fonts (`Fraunces`, `Cormorant Garamond`, `Cinzel`, `Bodoni Moda`, `Playfair Display`, `Unifraktur`, `Syne`), 7 surface finishes including **Frosted Glass** and **Clear Transparent**, opacity slider (`0%–100%`), hairline/double/borderless frames, frosted blur, custom color pickers, and automatic contrast protection. Persists in `localStorage` and updates instantaneously across every surface.
- **Clickable Letter Attribution (`OfferDrawer`)**: Every acrostic letter tile on every surface is clickable, opening the advertiser's full destination briefing with the clicked letter highlighted and cookie-free contextual attribution.
- **Cognitive Science & Gmail Proof (`ThesisDrawer`)**: Connects the four-pillar legacy to foveal reading physics, banner blindness, Gestalt proximity (`6×`), the Von Restorff effect, dual-coding mnemonic recall, the commercial aircraft livery effect, the **Google Gmail inbox text-ad proof** (*"Words are worth a thousand photos when there are no distracting banners in the way"*), and emotional Super Bowl storytelling.
- **Self-Stretch Seamless Alignment**: Drop-cap tiles stretch cleanly to match wrapped lines so consecutive letters of a word (such as `O`→`P` in `SHOP`) never suffer blank gaps on any viewport width.

---

## Environment Setup

Copy `.env.example` to `.env` and add your Gemini API key:

```env
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
```

Install dependencies and run locally:

```bash
npm install
npm run dev
```

For production builds:

```bash
npm run build
npm start
```

---

## Key Modules

- `server.ts` — Express server serving `/api/acrostic/weave`, `/api/acrostic/chat`, `/api/health`, and Vite dev/production assets.
- `server/gemini.ts` — `@google/genai` Interactions API wrapper executing `gemini-3.5-flash-lite` single-pass synthesis, programmatic letter verification with targeted repair passes, deterministic semantic/fact auditing, and in-memory edge caching.
- `src/shared/types.ts` — Shared TypeScript interfaces for server and client.
- `src/shared/brands.ts` — 10 trademark-free emotional preset signals (`BELIEVE`, `COURAGE`, `HOPE`, `BELONG`, `DREAM BIG`, `FEARLESS`, `PURE JOY`, `KINDNESS`, `FREEDOM`, `TOGETHER`), multi-word phrase normalization, custom phrase palette generator, and canonical editorial/social content.
- `src/shared/tileStyles.ts` — Display font registry, glass/transparent surface finishes, and WCAG-aware contrast computation.
- `src/components/` — `PublisherSurface`, `AiChatSurface`, `SocialSurface`, `AcrosticTile`, `TileAtelierDrawer`, `VerificationPill`, `ThesisDrawer`, `OfferDrawer`, and `CustomBrandModal`.
