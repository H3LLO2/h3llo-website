# Design System — Open Decisions

*Audit produced 2026-04-21 by design-system-audit agent. Read `../README.md` for folder context.*

**Scope:** Design-system tokens and patterns only. Copy, content, routing, backend, SEO, stack are out of scope.
**Locked (not revisited):** Tangerine `#F97316` · slash-separator wordmark · Header A1 Bold · Nav V6 transparent-blur + scroll-condense · phase-markers with 01/02/03 side-indicator.

---

## Status overview (patched 2026-04-22)

De fleste design-tokens er pure engineering-calls — agentens anbefaling er typisk god default der bare skal ratificeres. Kun 2 items er RESOLVED (har allerede låste svar andetsteds).

| # | Decision | Status | Resolution / anbefaling |
|---|---|---|---|
| 1 | Spacing scale | ✅ RESOLVED | Tailwind 4px + 3 semantic aliases (section/container/inset) — Claude Design håndterer størrelser — 2026-04-23 |
| 2 | Container / max-width | ✅ RESOLVED | 3-tier (7xl/5xl/2xl) — fikser header/section mismatch bug — Claude Design håndterer — 2026-04-23 |
| 3 | Border-radius tokens | ✅ RESOLVED | 4-token scale (none/base/lg/pill) — Claude Design håndterer — 2026-04-23 |
| 4 | Shadow/elevation tokens | ✅ RESOLVED | 3 tokens (none/hover/overlay) — aldrig på knapper — Claude Design håndterer — 2026-04-23 |
| 5 | Motion tokens | ✅ RESOLVED | 4 durations (120/200/320/600ms) + 3 easings. Scroll-condense = base+ease-in-out 320ms — 2026-04-23 |
| 6 | Typografi-skala + fonts | ✅ RESOLVED | Instrument Sans + JetBrains Mono. **Drop Instrument Serif** — 2026-04-23 |
| 7 | Dark/light section strategi | ✅ RESOLVED | Alternating låst i `§3` + `locked-06` (ikke user-toggle) |
| 8 | Accent usage rules | ✅ RESOLVED | Max 3 steder per skærm: fase-indikator/slash, fokusring, hero-fremhævning. **Primær CTA = sort, IKKE Tangerine** — 2026-04-23 |
| 9 | Button hierarchy | ✅ RESOLVED | `§5.9` låser 3 variants + named labels ("Book et møde" primær, "Få en analyse" sekundær) |
| 10 | Responsive breakpoints | ✅ RESOLVED | 3 named (sm 640 / md 768 / lg 1024) — Claude Design håndterer — 2026-04-23 |
| 11 | Case-card pattern | ✅ RESOLVED | 2 korttyper: stat-hero (store cases, intet screenshot) + duotone thumb (portfolio) — 2026-04-23 |
| 12 | Stat-block pattern | ✅ RESOLVED | Tal sort/hvid, JetBrains Mono label, count-up ved scroll — Claude Design håndterer størrelser — 2026-04-23 |
| 13 | Icon system | ✅ RESOLVED | Lucide only, stroke 1.5, `currentColor`, aldrig accent-fyldt — 2026-04-23 |
| 14 | Imagery treatment | ✅ RESOLVED | Thumbnails: Tangerine duotone (RDR-stil). Case-detaljesider: fuld farve. Portræt: B&W. Polemik App Store: fuld farve — 2026-04-23 |
| 15 | Form field styling | ✅ RESOLVED | Eksisterende design er kanonisk: fuld kant, label over i Mono caps, Tangerine fokuskant, sort tekst — 2026-04-23 |
| 16 | Focus states + accessibility | ✅ RESOLVED | 2px Tangerine outline, offset 2px, alle interaktive elementer — 2026-04-23 |
| 17 | Loading/empty/error states | ✅ RESOLVED | Polerede skeletons + loading states overalt. Ikke minimalt sæt — premium feel — 2026-04-23 |
| 18 | Favicon + OG template | ✅ RESOLVED | Favicon: "H3" i Instrument Sans ExtraBold, hvid på #0a0a0a (Anthropic-æstetik). OG: sort baggrund, hvid wordmark, sidetitel — 2026-04-23 |
| 19 | Wordmark/phase tokens | ✅ RESOLVED | **250ms crossfade** låst i `locked-05` (ikke 300ms) |
| 20 | Grain + selection + scroll | ✅ RESOLVED | Grain fjernet. Tangerine tekstmarkering (orange baggrund, sort tekst). Smooth scroll beholdes — 2026-04-23 |

**Alle items låst 2026-04-23.** ✅

---

### 1. Spacing scale — canonical grid
**Status:** UNDECIDED (partially inherited)
**Context:** Current codebase is pure Tailwind default (`gap-8`, `py-24`, `py-32`, `px-6`, `mb-12`). The color-board mixes 8/16/24/32/48/64/96 px but also has one-offs (14, 18, 22). No token layer above Tailwind's default 4 px step.
**The question:** Do we commit to Tailwind's 4 px step (spacing-0 through spacing-96 as-is), or define a semantic layer (`--space-section`, `--space-component`, `--space-inline`) on top? And is the vertical rhythm for section padding locked at `py-24 md:py-32` (96/128 px) as the existing `Section` component enforces?
**Recommendation (AGENT-RECOMMENDS):** Keep Tailwind 4 px step as atomic, but lock three semantic aliases: section block `clamp(5rem, 10vw, 8rem)`, container gutter `clamp(1.5rem, 4vw, 3rem)`, component inset `1rem / 1.5rem / 2rem`. Drop the 14/18/22 one-offs from color-board.
**Blocks:** Every section, hero, card, form. Cannot start build until page rhythm is codified.

---

### 2. Container / max-width
**Status:** UNDECIDED
**Context:** `Section` uses `max-w-5xl` (1024 px). `Header` uses `max-w-6xl` (1152 px). Color-board wraps at `max-width: 1280px`. Three different widths already in play.
**The question:** One container width site-wide, or tiered (hero-wide / content-standard / prose-narrow)?
**Recommendation (AGENT-RECOMMENDS):** Three tiers — wide `max-w-7xl` (1280) for hero/marquee/phase-markers, standard `max-w-5xl` (1024) for body sections, prose `max-w-2xl` (672) for blog/long copy. Header and footer use wide. Align header and section containers — current mismatch is a visible bug.
**Blocks:** Header, every section component, hero alignment with scroll-condense nav.

---

### 3. Border-radius tokens
**Status:** DECIDED at one value, UNDECIDED elsewhere
**Context:** Spec and globals.css both set `--radius: 0.25rem` (4 px). shadcn pipeline derives `radius-sm/md/lg/xl` from it (0/2/4/8 px). Color-board uses 0.25 rem almost universally — but also `border-radius: 999px` for pill CTAs/swatches and `4px` on one dot.
**The question:** Is 0.25 rem truly universal (cards, buttons, inputs, image crops, hero-cards)? Are pills (999px) allowed for status chips only, or also for secondary CTAs? Do large hero-cards/case-cards get a larger radius (say 0.5 rem) to feel heavier?
**Recommendation (AGENT-RECOMMENDS):** Four-token scale: `--radius-none: 0`, `--radius: 0.25rem` (default — buttons, cards, inputs, images), `--radius-lg: 0.5rem` (hero/case-cards only, to differentiate hierarchy), `--radius-pill: 999px` (status chips, accent dots, never on CTAs — keeps the tech-leader aesthetic square). Kill shadcn's auto-derived sm/md/lg/xl — they conflict with a deliberate scale.
**Blocks:** Button, Card, Input, hero blocks, case-card pattern.

---

### 4. Shadow / elevation tokens
**Status:** UNDECIDED
**Context:** Color-board uses three values ad-hoc: `0 8px 30px rgba(0,0,0,0.08)` (hover-lift), `0 12px 30px rgba(0,0,0,0.14)` (emphasized), `0 20px 50px -10px rgba(0,0,0,0.18)` (big card hover). shadcn button uses `shadow-xs`. No token layer.
**The question:** OpenAI/Anthropic/Vercel references mostly avoid shadows — do we allow them at all on light sections, or is elevation expressed via borders + background only? Dark sections literally cannot use shadow.
**Recommendation (AGENT-RECOMMENDS):** Define three tokens and commit to restraint: `--shadow-none: none` (default, dark sections always), `--shadow-hover: 0 4px 16px rgba(10,10,10,0.06)` (case-card/service-card hover only), `--shadow-overlay: 0 16px 48px rgba(10,10,10,0.12)` (dropdown menus, modal). Never on buttons — they use border/background state changes. This matches the tech-leader reference set.
**Blocks:** Cards (all variants), dropdown menu, dialog/modal, mobile sheet.

---

### 5. Motion tokens — durations and easings
**Status:** UNDECIDED (seven inconsistent values in play)
**Context:** Color-board uses `0.15s`, `0.2s`, `0.25s`, `0.3s`, `0.9s`, `2s`, `cubic-bezier(0.22, 1, 0.36, 1)`, `ease`, `linear`. Page uses `duration: 0.6` with `[0.25, 0.1, 0.25, 1]`. Hover-lift uses `0.3s ease`. No shared vocabulary. Nav V6 scroll-condense and phase-marker transitions have no defined timing yet.
**The question:** Standardized duration + easing tokens for the whole site. Crucially, the scroll-condense feel requires a specific timing — what is it?
**Recommendation (AGENT-RECOMMENDS):** Four durations (`--dur-instant: 120ms`, `--dur-fast: 200ms`, `--dur-base: 320ms`, `--dur-slow: 600ms`) and three easings (`--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` for enter/reveal, `--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)` for scroll-condense, `linear` for marquee only). Nav V6 condense = base + ease-in-out. Section fade-in = slow + ease-out. Hover states = fast + ease-out. Kill the 0.9s one-offs.
**Blocks:** Header (nav V6 condense), every animated section, hover states, phase-marker transitions, page transitions. This is load-bearing for the "feel."

---

### 6. Typography scale beyond the hero/header
**Status:** UNDECIDED
**Context:** `Instrument Sans` (variable, body) + `Instrument Serif` (accent) + `JetBrains Mono` (labels/eyebrows) all loaded in color-board. globals.css loads only Instrument Sans. Page uses `text-[clamp(2.25rem,8vw,6.5rem)]` for H1, `text-4xl md:text-6xl` for H2 — no tokens. Body text fluctuates between `text-base md:text-lg` and `text-lg md:text-xl`.
**The question:** Lock a full scale: Display / H1 / H2 / H3 / H4 / Body-lg / Body / Caption / Mono-eyebrow / Mono-stat. Are Instrument Serif and JetBrains Mono both in the final stack, or just one accent face? (Three families is already on the edge of too many for "minimal.")
**Recommendation (AGENT-RECOMMENDS):** Two families only: Instrument Sans (everything) + JetBrains Mono (eyebrows, stat numbers, case-study metadata). Drop Instrument Serif — color-board uses it only for decorative flourishes and it dilutes the tech-leader voice. Fluid scale via `clamp()`: display 3.5-6.5 rem, H1 2.25-4.5 rem, H2 1.75-3 rem, H3 1.375-1.75 rem, body-lg 1.125-1.25 rem, body 1rem, caption 0.8125 rem, mono-eyebrow 0.6875 rem (tracking 0.18 em, uppercase).
**Blocks:** Every page, every component. Nothing can be built without this.

---

### 7. Dark/light section strategy
**Status:** UNDECIDED (structural — cannot ship without)
**Context:** Spec says "mørke/hvide sektioner vekslende" (dark/white alternating). globals.css has a `.dark` variant wired but `:root` is hard-coded light only — dark variables are missing. `Section` component accepts a `dark` prop that flips `bg-black text-white`. There's no token inversion — just a manual flip.
**The question:** Alternating dark/light sections (current approach) or full dark-mode site-wide toggle? What's the canonical dark background — pure `#000`, `#0a0a0a`, or warmer? How does Tangerine accent behave on dark vs light (contrast ratio)?
**Recommendation (AGENT-RECOMMENDS):** Alternating sections, not user-toggle dark mode. Two explicit surface sets: `--surface-light: #ffffff / --fg-light: #0a0a0a` and `--surface-dark: #0a0a0a / --fg-dark: #fafafa` (not pure black — softer, matches existing primary). Tangerine `#F97316` passes AA on both but test the exact combo. Define `--accent-on-dark: #F97316`, `--accent-on-light: #F97316` (same value, but document that light sections may need a hover-darken to `#EA580C` for contrast on buttons). Phase-marker accent line uses raw Tangerine regardless of surface.
**Blocks:** Every section, every button variant, header (scroll-condense crosses surfaces), phase-markers, accent usage anywhere.

---

### 8. Accent usage rules
**Status:** UNDECIDED
**Context:** Tangerine is locked as the accent color, but there's no rule about where it's allowed. Color-board shows it on: em-text in hero, wordmark slash, phase-indicator line, bullet dots, CTA backgrounds, icons. That's already 6 uses — risk of "accent inflation" that kills the minimal feel.
**The question:** What exactly does accent mark? Only the positioning-line? Primary CTA? Links on hover? Stat numbers? All of them dilutes; none of them wastes the locked decision.
**Recommendation (AGENT-RECOMMENDS):** Three allowed uses, ranked: (1) positioning-line + phase-indicator (the scroll-pattern accent — locked), (2) primary CTA background/fill, (3) single-word emphasis in hero/section titles (`<em>` styling). Forbidden: body links (use underline instead), icons (keep monochrome), stat numbers (keep black/white — tal skal tale), borders, backgrounds. If it appears more than 3 times per screen, it's broken.
**Blocks:** Button primary variant, hero treatment, link styles, icon color policy.

---

### 9. Button hierarchy — primary / secondary / ghost / link
**Status:** UNDECIDED
**Context:** Current `Button` has 6 variants from shadcn defaults (default, destructive, outline, secondary, ghost, link) — most not needed. Spec §5.9 explicitly names "én primær + én sekundær/ghost + link." Header currently uses default-variant `Button` (black bg). No accent-filled variant exists yet.
**The question:** Which 3 variants survive, and how does each look? Is primary Tangerine-filled or black-filled? (Anthropic = black-filled, OpenAI = black-filled, Vercel = black-filled. Tangerine on primary would break the reference set.)
**Recommendation (AGENT-RECOMMENDS):** Three variants only — kill destructive, outline, secondary.
- **Primary** (`Book et møde`): black bg on light / white bg on dark. Tangerine is NOT on primary — it's too loud for repeated CTAs.
- **Secondary / ghost** (`Få en analyse`): transparent bg, 1px border matching fg, same hover as primary inverted.
- **Link** (inline, footer): underline on hover only, no background ever.
Accent appears only on the tiny dot/arrow inside primary on hover (subtle, motion-driven).
**Blocks:** Header CTA pair, every page hero, every mid-section CTA, forms.

---

### 10. Responsive breakpoints & mobile-first strategy
**Status:** UNDECIDED (Tailwind defaults inherited silently)
**Context:** Codebase uses `sm:` `md:` rarely, and the color-board has a mobile media query `@media (max-width: ~768px)` style block. No named breakpoints documented. Hero uses `clamp()` for font-size (fluid), but layouts use discrete breaks.
**The question:** Three breakpoints (mobile, tablet, desktop) or Tailwind's five? Where does the scroll-condense nav collapse to a hamburger? Where do case-cards go from 3-col to 1-col?
**Recommendation (AGENT-RECOMMENDS):** Three named breakpoints on top of Tailwind (`sm: 640` / `md: 768` / `lg: 1024` — drop xl/2xl explicit usage). Design targets: mobile-first at 375, tablet target 768, desktop target 1280 (container max). Hamburger appears below md. Case-cards: 1-col mobile, 2-col md, 3-col lg. Phase-marker side-indicator hidden below md.
**Blocks:** Header mobile behavior, case-card grid, stat blocks, dropdown→sheet switch.

---

### 11. Case-card pattern
**Status:** UNDECIDED (multiple prototyped in color-board)
**Context:** Spec lists 4 top cases (DRS Buffer, DanSafety, JP Vagtplan, Polemik) + categorized portfolio. Color-board has several card prototypes — none named as winner. Existing `/cases/danrobotics` page exists but pattern isn't locked.
**The question:** Which card wins for the cases grid? Text-only with stat-hero? Screenshot-tinted? Logo + stat + hover reveal? Does the same pattern serve for the top-4 full cases AND the categorized portfolio, or two patterns (hero-card + thumbnail-card)?
**Recommendation (AGENT-RECOMMENDS):** Two patterns. **Full case-card** (homepage + `/cases` top): stat-hero (giant number in Instrument Sans ExtraBold, mono-label below, company name, 1-line result, small arrow-link — no screenshot). **Portfolio thumb-card** (categorized below): small screenshot (desaturated / duotone in black+white), name, category tag, hover reveals 1-line result. Screenshots are always cropped 16:10, grayscaled, with a `1px` border — no drop-shadows, no tilts, no device mockups.
**Blocks:** Homepage social-proof section, `/cases` page (entire page), link-outs from `/services`.

---

### 12. Stat-block pattern (numbers as hero)
**Status:** UNDECIDED
**Context:** Spec ranks hard numbers as the #1 homepage element. Color-board shows big numbers but no canonical treatment. Existing page imports `AnimatedCounter`. Is the animation always on? What about the unit/suffix styling ("DKK", "%", "+")?
**The question:** Exact typography and layout for stat-blocks (`1.000.000+ DKK`, `59%`, `9 dage`). Animated count-up on scroll yes/no? Number / unit / label hierarchy?
**Recommendation (AGENT-RECOMMENDS):** Number in Instrument Sans 700 at `clamp(3rem, 9vw, 7rem)`, tracking -0.04 em. Unit (DKK/%) inline at 0.4× number size, weight 500, color `--muted-fg`. Label below in JetBrains Mono 0.6875 rem, uppercase, tracking 0.18 em. Three stats horizontal on md+, stacked on mobile. Count-up animation on first scroll-into-view only (`once: true`), duration 1200 ms, ease-out, respecting `prefers-reduced-motion`.
**Blocks:** Homepage social proof (top-ranked page element), every case study hero, `/om` if team stats appear.

---

### 13. Icon system
**Status:** UNDECIDED
**Context:** Codebase already uses Lucide (`ArrowRight, Clock, Zap, Shield, Bot, Factory, ScanBarcode, FileCheck, ArrowUpRight`). Spec says no illustrations. Color-board shows sparse custom inline SVG for some markers.
**The question:** Lucide everywhere, or Lucide + custom SVG for phase-markers/logo marks? Stroke width? Size scale? Color policy (always fg, never accent)?
**Recommendation (AGENT-RECOMMENDS):** Lucide as the only library. Stroke width 1.5 (not Lucide default 2 — thinner reads more premium). Size scale tied to text: `size-4` inline, `size-5` buttons, `size-6` card headers, `size-8` feature blocks. Color always `currentColor` (never accent-filled — keeps minimalism). Custom SVG allowed only for: wordmark, phase-marker glyph, Polemik/AO/JP logos.
**Blocks:** Service icons, feature lists, button icons, header logo, footer.

---

### 14. Imagery / photo treatment
**Status:** UNDECIDED
**Context:** Spec forbids stock photos AND illustrations AND AI-hype graphics. But cases need visual proof. Existing `/om` page direction and team photos (Lasse + Jonas) not addressed.
**The question:** Case screenshots: raw color, grayscale, or duotone-tinted? Team photos on `/om`: yes or no? If yes, treatment (B&W, matched crop, background-removed)? Product screenshots inside case-detail pages?
**Recommendation (AGENT-RECOMMENDS):** Case screenshots: desaturated to 0% saturation + 95% black mix overlay at 0.5 opacity (near-duotone), with `1px` border at `--border`. Team photos: yes, B&W only, tight crop above shoulders, flat neutral background, same size / same treatment for Lasse and Jonas. No illustrations ever. Loom/product video thumbnails get the same grayscale treatment. One exception: App Store screenshots on Polemik case keep original color to signal "real shipped product" — but framed in a device-less container (no iPhone mockup).
**Blocks:** `/cases` entire visual language, `/om` page, homepage social-proof logo row.

---

### 15. Form field styling
**Status:** UNDECIDED
**Context:** `/kontakt` exists, lead-magnet `/analyse` spec calls for 5-7 fields, and H3LLO Ops has forms too (different project but same tokens likely wanted). No `Input`/`Textarea`/`Select` component in `components/ui`.
**The question:** Underline-only (minimalist, Vercel-style) or full-bordered (Anthropic-style)? Label-above or floating? Error state treatment?
**Recommendation (AGENT-RECOMMENDS):** Full-bordered, `1px border-border`, `--radius 0.25rem`, label-above in JetBrains Mono 0.75 rem uppercase tracking 0.12 em. Focus: border becomes Tangerine accent, no ring/shadow. Error: border `--destructive` + inline message below. Height 44 px (touch-safe). This matches Anthropic's form style and stays on-brand.
**Blocks:** `/kontakt`, `/analyse`, `/quiz`, newsletter signup in footer.

---

### 16. Focus states & accessibility contrast
**Status:** UNDECIDED
**Context:** shadcn button uses `focus-visible:ring-ring/50 ring-[3px]`. No site-wide focus policy. Tangerine on white: contrast ratio ~3.4:1 (fails AA for text, passes for UI components ≥3:1).
**The question:** Focus ring — Tangerine or black? Ring width? Does every interactive element get the same treatment, or do links use underline-only? Contrast rule for accent-on-surface?
**Recommendation (AGENT-RECOMMENDS):** Site-wide focus: 2 px outline, offset 2 px, color `--accent` (Tangerine) on any surface — the accent finally earns the visibility it provides. Kill the 3 px ring. Contrast rule: never put Tangerine text smaller than 1.125 rem on white (fails AA). Tangerine as background with white/black text is fine for CTAs. Document which combos pass AA explicitly in a `/design-system` debug page.
**Blocks:** All interactive elements, legal compliance, keyboard navigation.

---

### 17. Loading / skeleton / empty / error states
**Status:** UNDECIDED
**Context:** Static site, so most pages don't need loading states — but `/kontakt` form, `/analyse` submission, and any future Cal.com embed do. No `Skeleton` component exists. 404 page undefined. Error boundaries undefined.
**The question:** Loading spinner style? Skeleton blocks yes/no? Empty states for blog/cases before they're populated? 404 treatment?
**Recommendation (AGENT-RECOMMENDS):** Minimal set — no skeletons (site is static/server-rendered, skeletons signal SPA which isn't the feel). Loading spinner: single Tangerine 1px arc, 16 px, 1 s linear rotation, only on form submit. Empty state for blog: typographic `"Første post lander snart."` — no illustrations. 404: giant `404` in display size, single link back to `/`, same dark/light alternation pattern as other pages. Error boundary: inherits 404 visual with different copy.
**Blocks:** Form submit flow, 404 page, future blog launch.

---

### 18. Favicon, app icons, OG image template
**Status:** UNDECIDED
**Context:** `favicon.ico` exists in `/app`. No Apple touch icons, no maskable PWA icons, no OG image generator. Launch checklist (spec §15) explicitly requires favicon + OG tags.
**The question:** Icon mark — just "H3" in Tangerine on black? Or the slash separator? OG image template — auto-generated per page via Vercel OG, or one static hero image?
**Recommendation (AGENT-RECOMMENDS):** Icon mark: "H3" in Instrument Sans ExtraBold white on `#0a0a0a` ground, Tangerine slash accent below. Generate 16/32/180 (apple-touch)/192/512 (maskable) + SVG. OG image template: 1200×630, black bg, white wordmark top-left, page title in display-size bottom-left, Tangerine accent line right edge. Dynamic via `next/og` — title pulled from page metadata. Same template every page, not per-case-custom.
**Blocks:** Launch checklist, social sharing, PWA-readiness.

---

### 19. Wordmark + fase-ord rendering (A1 Bold details)
**Status:** DECIDED at high level, UNDECIDED at token level
**Context:** Header A1 Bold is locked: wordmark bold, fase-ord inline and muted. But exact sizing, the Tangerine slash, and scroll-condense transform behavior aren't in tokens yet.
**The question:** Pixel-specific: wordmark size at rest vs condensed? Slash color always Tangerine or only at rest? Fase-ord animation when it rotates (fade / slide / typewriter)?
**Recommendation (AGENT-RECOMMENDS):** Rest: wordmark 1.5 rem (24 px) weight 700, slash Tangerine weight 400, fase-ord 1.5 rem weight 400 color `--muted-fg`. Condensed (after 80 px scroll): wordmark 1.125 rem, fase-ord fades out entirely (`opacity 0 --dur-base --ease-in-out`), slash remains Tangerine. Fase-ord rotation on homepage: crossfade only (300 ms), never slide/typewriter — too playful for the tech-leader voice.
**Blocks:** Header (the most-seen component), scroll-condense feel, brand consistency.

---

### 20. Grain overlay, selection color, scroll behavior — keep or kill?
**Status:** UNDECIDED (legacy in globals.css)
**Context:** globals.css has a `.grain` overlay (SVG noise at 0.06 opacity), Tangerine-less `::selection` (pure black/white), `scroll-behavior: smooth`, and `.hover-lift` utility. The homepage wraps everything in `<div className="grain">`. These predate the color-board decisions.
**The question:** Does grain survive the minimal/tech-leader direction? OpenAI and Anthropic use zero grain. Vercel sometimes uses subtle noise. Should selection color become Tangerine? Is smooth-scroll compatible with scroll-condense nav + phase-markers?
**Recommendation (AGENT-RECOMMENDS):** Kill grain — it's a small tactile win but fights the "clean tech-leader" direction and slightly obscures screenshots. Update selection to Tangerine bg + black fg (finally a branded moment). Keep `scroll-behavior: smooth` but test with phase-markers — if scroll-snap is added later for phase sections, smooth and snap may fight. Kill `hover-lift` utility — replaced by standardized shadow tokens (decision #4).
**Blocks:** globals.css cleanup, which must happen before token layer goes in.

---

## Meta-observations

**Coherence risks.** The biggest risk is accent inflation. Tangerine is locked, but the color-board prototypes it on 6+ uses. Without decisions #8 and #19, Tangerine will slowly eat the "minimal, typography-driven" goal and push the site toward a "startup" vibe the spec explicitly forbids. The second risk is font proliferation — three families (Instrument Sans + Serif + JetBrains Mono) is one more than OpenAI/Anthropic/Vercel use. Recommend dropping Instrument Serif.

**Where "OpenAI-style minimal" clashes with spec.** The spec wants "tilgængeligt" (approachable) alongside "professionelt." OpenAI-minimal reads cold/corporate to Danish SMB directors. The grain overlay (#20) and the fase-ord rotation were the codebase's previous warmth levers — killing grain without replacement may over-correct into sterility. Tangerine accent, team B&W photos (#14), and a single display-size human sentence on `/om` are the remaining warmth carriers. Don't kill all three.

**Existing globals.css conflicts with color-board decisions.** globals.css has no Tangerine (`--accent: #f5f5f5` — literal gray from shadcn defaults), no dark-mode token set (despite `.dark` variant wiring), no motion tokens, and an orphan grain/hover-lift utility set. The shadcn radius-derivation (`sm/md/lg/xl` from `--radius`) fights decision #3's deliberate 4-step scale. A token-layer rewrite of globals.css is decision-zero before any component work. Header uses `max-w-6xl` while Section uses `max-w-5xl` — already a visible misalignment bug (decision #2).
