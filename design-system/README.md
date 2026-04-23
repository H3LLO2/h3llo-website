# H3LLO Design System

A design system for **H3LLO** (h3llo.dk) — a Danish AI-native software company founded by Lasse Koertsen. H3LLO builds custom software, AI agents, and apps for business leaders (CEOs/directors) at 30–200-person Danish companies in non-tech sectors (logistics, production, media, service).

## The product: the marketing site

There's one primary design surface at launch: **the H3LLO marketing website** (h3llo.dk), built on Next.js 16 + Tailwind v4 + shadcn/ui. Pages in scope for launch:

- Home (`/`) — with the 3-phase scroll pattern (Audit → Software → Agentic AI)
- Services (`/services`) + 10 service pages
- Cases (`/cases`) + case-detail pages
- About (`/om`), Contact (`/kontakt`)
- `/analyse` — lead-gen analysis form

Post-launch: Blog, `/quiz`. Not in scope: pricing, MVPs page, cookie banner (GA4 cookieless), chatbot widgets.

## Sources this system was built from

All content in this repo is derived from the handoff folder the user attached:

| Source | Type | Used for |
|---|---|---|
| `BRIEF.md` | Master summary | Core rules + tech stack |
| `01-accent-tangerine.md` | Locked decision | Accent color + tokens + contrast rules |
| `02-wordmark-slash.md` | Locked decision | `H3LLO / {phase}` wordmark structure + CSS |
| `03-header-a1-bold.md` | Locked decision | Header typography + size tokens |
| `04-nav-v6.md` | Locked decision | Nav bar, mega-menu, scroll-condense behavior |
| `05-scroll-pattern.md` | Locked decision | Homepage 3-phase scroll, progress bar, side-indicator |
| `06-aesthetic-monochrome.md` | Locked decision | Master aesthetic: monochrome, typography-driven |
| `09-services-taxonomy.md` | Locked decision | 5 primary + 5 secondary services |
| `26-logo-rendering-policy.md` | Locked decision | Client-logo usage rules (AO Johansen, JP) |
| `color-board.html` | 5,752-line scratchpad | Reference CSS, wordmark variants, nav V6 markup |
| `designvalg-final.png` | Screenshot | Visual summary of final direction |
| `h3llo_logo_no_bg.png` | Legacy PNG | **Deprecated** — spec overrides: brand has no logo mark |
| `fonts/*.woff2` | Instrument Sans | Primary typeface (400 / 500 / 600 / 700 + 400/700 italic) |

Live production scratchpad: `https://h3llo-v2.vercel.app/color-board.html`

## Index — files in this system

```
README.md                       ← you are here
SKILL.md                        ← cross-compatible Agent Skill entrypoint
colors_and_type.css             ← CSS tokens + semantic type styles
assets/                         ← logo PNG (legacy), designvalg screenshot
fonts/                          ← Instrument Sans woff2 (400/500/600/700 + italics)
preview/                        ← design-system cards rendered for the Design System tab
ui_kits/
  website/                      ← h3llo.dk — marketing-site recreation
    README.md
    index.html                  ← interactive click-through prototype
    Header.jsx                  ← nav V6
    Hero.jsx
    PhaseMarker.jsx
    ServiceCard.jsx
    CaseCard.jsx
    Footer.jsx
    …
```

---

## CONTENT FUNDAMENTALS

H3LLO's copy voice is **Danish-first, factual, confident, shippable**. Numbers are the hero. Adjectives are a liability. The tone is tech-leader — never startup, never agency.

### Language

- **Danish** is primary (`da-DK`). All UI copy, nav links, CTAs, service names are Danish: "Book et møde", "Få en analyse", "Services", "Cases", "Om", "Kontakt".
- **English** appears only for proper technical terms the audience already uses: "AI Agenter", "Custom Software", "Dashboards & BI", "Agentic AI".
- No translation of "AI" to Danish.

### Person

- **"Vi"** (we) — the company. Even though H3LLO is one person, the voice is plural. It signals teamwork and production-scale.
- **"Du/dit"** (you/your) — directed at the reader, who is a 30–200-person company leader. Never `de/deres` (formal) — H3LLO is direct, not corporate.

### Casing & typography

- **Sentence case** for headlines and nav. Not Title Case. Not ALL-CAPS.
- **ALL-CAPS** allowed in mono eyebrows only (`FASE 01 / 03`, `POSITIONING LINE`) — always with wide letter-spacing (0.14–0.20em).
- **Emphasis** uses Tangerine `<em>` inline inside larger display text, not bold or underline. Pick one phrase per headline, max.

### Tone filters (prioritized)

Every copy + design decision is checked against four words, in order:

1. **Professionelt** — tech-leader look. Not startup. Not agency.
2. **Fremtidsorienteret** — we know where the market is going.
3. **Ambitiøst** — "Denmark's AI-native", not "one of many".
4. **Tilgængeligt** — a director at a 50-person company should feel this is for them, not just for CTOs.

The last two (ambitiøst + tilgængeligt) are in tension. Too accessible → cheap. Too ambitious → intimidating. Every sentence resolves that tension.

### Rules of thumb

- **Tal frem for features.** "9 dages levering" always beats "rapid development cycle".
- **Kundens sprog, ikke tech-stack.** "Vi bygger lagerstyring" beats "Event-sourced .NET 10".
- **Link til case = bevis.** Every primary service has a case-study reference.
- **Specific numbers > round numbers.** "1.000.000+ DKK sparret" beats "lots saved".
- **No exclamation marks.** Ever.
- **No emoji.** Ever.
- **No lists used as hero content.** A list signals "many options" — H3LLO signals "clear direction".

### Forbidden

- ❌ Startup / neon / "disrupt"-sprog
- ❌ "Innovative løsninger", "cutting-edge", "game-changer", "skalerbar"
- ❌ "Let us help you" / "Vi hjælper dig" (too consulting-agency)
- ❌ Stock-photo captions, testimonial pull-quotes without a named person + company
- ❌ Implied partnerships ("Partners: AO Johansen") — only factual framing allowed ("Produkter vi bygger bliver brugt af teams hos …"). See `26-logo-rendering-policy.md`.

### Voice examples

| Context | Good | Bad |
|---|---|---|
| Hero | "Vi bygger *custom software* der holder i produktion — på 3 uger." | "Innovative AI-løsninger til fremtidens virksomhed." |
| Stat | "1.000.000+ DKK sparret · DRS Buffer / AO Johansen" | "Significant cost savings for our clients." |
| Service | "Skræddersyede systemer bygget præcis til kundens behov." | "We deliver tailored, scalable solutions." |
| CTA | "Book et møde" / "Få en analyse" | "Get started today!" |
| Eyebrow | `POSITIONING LINE` / `FASE 02 / 03` | "Why H3LLO?" |

---

## VISUAL FOUNDATIONS

The aesthetic is **monochrome, typography-driven, minimal**. Reference brands: OpenAI, Anthropic, Vercel. Content speaks — not graphics.

### Color

- **Surfaces are only black `#0a0a0a` or white `#ffffff`.** Dark and light sections alternate down the page. No mid-tone grays as section backgrounds.
- **One accent: Tangerine `#F97316`.** Three allowed roles (LOCKED, design #8):
  1. Phase-indicator / slash / progress-bar fill
  2. Focus ring (`:focus-visible` outline on every interactive element)
  3. Emphasis-word inside display headlines (`<em>`)

  **CTA is NOT an accent use.** Primary CTAs are black-on-light / white-on-dark, darken slightly on hover — they never turn Tangerine.
- **No secondary colors.** No gradients — **except one**: the nav mega-menu's brand-card uses a conic-gradient (orange → magenta → violet → cyan) as a deliberate moment of iridescence.
- **No body-link color.** Links use underline. No accent-blue.
- **Contrast:** Tangerine on white **fails AA** for body text. On white, Tangerine is only allowed on large display emphasis (>24px), CTA fill (with dark text on top), and hairline UI elements. On dark `#0A0A0A` it's AA-safe as text.

### Typography

- **One family: Instrument Sans.** Weights: 400, 500, 600, 700 + 400/700 italic. Self-hosted woff2.
- **JetBrains Mono** is secondary: mono for eyebrows / numerals / meta labels (400 / 500). No serif family is used anywhere in the brand.css`).
- **Typography IS the hero.** Hero headlines are `clamp(48px, 7.5vw, 96px)`, weight 500, letter-spacing `-0.035em`. No hero illustrations, no hero images.
- **Hierarchy is built from size and tracking, not weight.** Body is 400. Display is 500 (not 700). Bold 700 is reserved for the wordmark `mark` and a few header variants.
- **Eyebrows** use mono, ALL-CAPS, wide tracking (0.16–0.20em) — e.g. `FASE 01 / 03`.

### Wordmark (there is no logo mark)

The brand identity is purely typographic: **`H3LLO / {phase}`** where `{phase}` rotates on homepage scroll: `Audit`, `Software`, `Agentic AI`.

- `H3LLO` — 700 weight, `-0.01em` tracking, foreground color
- `/` — separator at `#bcbcbc` on light, `rgba(255,255,255,0.3)` on dark. (Open question: may become Tangerine in header rest-state.)
- `{phase}` — 400 weight, muted (50% fg opacity)
- On interior pages: only `H3LLO`, no phase-word.
- On scroll-condense: phase-word fades to `opacity: 0; max-width: 0`.

**The legacy gradient logo PNG in `assets/h3llo_logo_no_bg.png` is superseded by the spec.** Do not use it in new designs. The brand has no logo mark — ever.

### Backgrounds

- **Solid black or solid white only** for section backgrounds.
- **No hand-drawn illustrations.** No stock photos. No AI-hype visuals (glowing brains, neon, robots).
- **Optional noise overlay:** the color-board uses a subtle SVG fractal noise at ~6% opacity site-wide. Grain keep/kill is an open decision (`decisions-open #20`).
- **One radial-glow exception:** nav V6's hero stage has `radial-gradient(ellipse at 70% 0%, tangerine@22%, transparent 55%)` + a subtle secondary glow. Only used in the nav hero stage, not broadly.
- **Imagery:** B&W team photos only (Lasse, optionally Jonas). **Case thumbnails use Tangerine duotone** (orange-tinted monochrome, RDR-style) on grid/portfolio views. Case detail pages show screenshots in full color. Polemik App Store shots may keep original color as "shipped product" signal.

### Motion

- **Timing (locked 4-token scale):** `--dur-instant: 120ms` (press/micro), `--dur-fast: 200ms` (hover), `--dur-base: 320ms` (scroll-condense), `--dur-slow: 600ms` (reveal entrance). Phase-word crossfade is exactly **250ms**.
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` for reveals (`--ease-standard`). `ease-in-out` for scroll-condense.
- **Reveal-on-scroll:** `opacity: 0 → 1` + `translateY(18px → 0)`, triggered by IntersectionObserver.
- **Scroll-condense** on header: padding `22px → 12px`, wordmark `19px → 16px`, phase-word `opacity: 1 → 0`.
- **Phase-word crossfade:** 250–300ms opacity swap when scrolling into a new phase.
- **No bounce.** No spring overshoot. No decorative motion.

### Hover + press states

- **Links:** color stays, underline appears or strengthens. Never change to accent.
- **Nav links:** rest `rgba(250,250,250,0.85)` → hover `rgba(250,250,250,1)` on dark; equivalent on light.
- **Primary CTA (dark pill on light):** rest `#0a0a0a` → hover `--accent` (#F97316). CTA turns Tangerine on hover.
- **Accent CTA:** rest `#F97316` → hover `#EA580C` (`--accent-on-light-hover`).
- **Ghost CTA / text link:** rest `fg-muted` → hover `fg`. No background fill on hover.
- **Press:** no scale, no shrink. Slight darkening via `:active` filter at most. Monochrome aesthetic = no dramatic press.

### Borders

- **Hairlines only: 1px.** No thick borders.
- **Light:** `var(--border)` = `#e5e5e5`. Soft `rgba(0,0,0,0.06)`. Strong `rgba(0,0,0,0.15)`.
- **Dark:** `rgba(255,255,255,0.08)` (standard), `rgba(255,255,255,0.06)` (soft), `rgba(255,255,255,0.15)` (strong).
- Borders appear on: card edges, section dividers between phases, hairline under sticky header.

### Shadows

- **Two shadow tokens, both soft:**
  - `--shadow-card: 0 8px 30px rgba(0,0,0,0.08)` — cards, pulled on hover only
  - `--shadow-pop: 0 20px 50px -10px rgba(0,0,0,0.18)` — tournament mockup lift, dropdown mega
- **No inner shadows.** No chunky Material-style elevations.

### Corners & radii

- **Default: `0.25rem` (4px).** All buttons, cards, CTAs. Tight.
- `0.5rem` (8px) — mega-menu brand card.
- `0.75rem` (12px) — dropdown mega container.
- `999px` — pills only for secondary proof-strips (rare). Primary CTA is NOT a pill — it's a 4px-radius rectangle.

### Transparency + blur

- **Sticky nav** uses `rgba(10,10,16,0.55)` with `backdrop-filter: blur(18px)` (rest), → `rgba(10,10,16,0.85)` + `blur(18px)` (condensed).
- **Mega-menu dropdown:** `rgba(14,14,22,0.85)` + `blur(24px)`.
- **Light-mode nav:** `rgba(255,255,255,0.82)` + `blur(18px)`.
- Blur is used only on overlaid chrome (header, dropdown) — never on content cards.

### Cards

- 1px border, 0.25rem radius, solid white or solid black fill, no shadow at rest, `--shadow-card` on hover with `translateY(-2px)`.
- Internal padding: 24–32px.
- No background images, no gradients.

### Layout

- **Content max-width: 1280px**, centered. Tight gutters 24–48px.
- **Full-bleed dark sections** alternate with full-bleed light sections. No neutral-gray seams.
- **The homepage is 3 phases**, each its own section block with a phase-marker divider at the top. Side-indicator (`01/02/03`) is fixed right, bound to active phase.
- **Grid:** 12-col implicit, most layouts fall back to CSS grid or flex with 28–48px gap.

### Accent-usage rules (hard limits)

- **Max 3 accent uses per screen.** Phase-indicator/slash + focus ring + one hero emphasis word fills the budget.
- **Never:** accent on body links, accent on icons, accent on stat numbers, accent on borders, accent as a background wash.
- **Always:** accent on emphasis words is paired with large type (≥24px) so contrast passes.

---

## ICONOGRAPHY

**H3LLO uses almost no icons.** The aesthetic is typography-driven: the brand's spec explicitly warns against "illustrationer (tegnet grafik, ikoner som dekoration)" and "startup / neon" motifs.

### What's allowed

- **Mono-style stroke icons**, used *sparingly*, only in functional UI spots: form field prefixes, nav mobile-hamburger, dropdown chevrons, case-card arrow-arrows.
- **Monochrome only.** Icons are `currentColor` — never Tangerine, never colored. (Tangerine on icons is explicitly forbidden per accent-rule #4.)
- **Stroke weight:** 1.5–2px, matching Instrument Sans's typographic weight at equivalent size.

### Recommended set — **Lucide (CDN)**

The spec's services-taxonomy doc (`09-services-taxonomy.md #13`) recommends **Lucide** for service-icon treatment in nav-mega. Lucide matches H3LLO's monochrome / minimal stroke aesthetic. Use via CDN:

```html
<script src="https://unpkg.com/lucide@latest"></script>
<!-- or React: https://unpkg.com/lucide-react -->
```

**Substitution flag:** the user did not ship custom icon SVGs. We're defaulting to Lucide because it is the library the spec names. If the brand later commissions a custom icon set, replace Lucide everywhere.

### Emoji

**Never.** Not in copy, not in UI, not in admin tooling. The aesthetic policy in `06-aesthetic-monochrome.md` explicitly forbids it.

### Unicode characters used as "icons"

A handful of typographic glyphs are allowed, treated as typography not icons:

- **`/`** — the wordmark separator (never replace with an icon)
- **`→`** — inline nav arrows ("Se services →", "Se alle cases →"). Always the character, never an SVG.
- **`·`** — mid-dot for meta-line separators ("Fase 01 · 03", "H3LLO · Agentic AI")

### Logos (client logos)

- Render **B&W / monochrome** only. See `26-logo-rendering-policy.md`.
- Subtle reference-strip placement, never hero. Phrasing: "Produkter vi bygger bliver brugt af teams hos [LOGO] [LOGO]."
- Not yet supplied. When the user adds AO Johansen / Jyllands-Posten / Danrobotics logos, place them in `assets/client-logos/` and convert to mono at render time via `filter: grayscale(1) brightness(0.8)`.

### The H3LLO wordmark

It is the "logo". Do not use the PNG in `assets/`. Always render as HTML text with the CSS in `colors_and_type.css` + the rules in `02-wordmark-slash.md`.

---

## FONT SUBSTITUTION FLAGS

- ✅ **Instrument Sans** — self-hosted in `fonts/`, all needed weights supplied.
- 🚫 **Instrument Serif** — DROPPED per design #6. Brand uses Instrument Sans + JetBrains Mono only.
- ⚠️ **JetBrains Mono** — NOT yet supplied as local woff2. Loaded from Google Fonts CDN. Used for all eyebrows / meta / mono labels — high visual exposure. **Locked decision #13 requires self-hosting** — please provide woff2 files (weights 400 + 500) for `fonts/` and I'll swap the `@import` for local `@font-face` declarations.

## TODO

- [ ] **Self-host JetBrains Mono** (design #13). Drop `jetbrains-mono-400.woff2` and `jetbrains-mono-500.woff2` into `fonts/`, then replace the `@import` in `colors_and_type.css` with local `@font-face` declarations.

---

## Known open decisions (not yet locked by the user)

From the handoff, these are flagged "not yet locked":

- Separator-color decision: Tangerine `/` in header rest-state vs. always muted-gray (`02-wordmark-slash.md` §A/B)
- Exact spacing, radii, shadow tokens beyond what's locked (`decisions-open/02 #1, #3, #4`)
- Typography scale beyond display/h1 (`decisions-open/02 #6`)
- Grain-overlay keep/kill (`decisions-open/02 #20`)
- Mobile hamburger-behavior for nav V6 (`decisions-open/02 #10`)
- Final copy for each service page (`decisions-open/01 #4`)
