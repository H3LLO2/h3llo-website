# Locked: Scroll-pattern — Phase-markers + side-indicator

**Låst:** 2026-04-21
**Source:** `color-board.html` scroll-demo template (CSS ~linje 418-670, template HTML ~linje 4870-4960)
**Pattern:** Forsiden deles i 3 fase-sektioner (Audit → Software → Agentic AI). Hver fase har en typografisk phase-marker (`Fase 01/03` + stort fase-navn i Tangerine). Højre kant viser et side-indicator med 01/02/03-dots der highlighter aktiv fase + en Tangerine progress-linje i toppen.

## Komponenter

```
┌─────────────────────────────────────────────────┐
│  [header A1 Bold]                               │ ← sticky, scroll-condense (se 04-nav-v6.md)
├─────────────────────────────────────────────────┤
│  [progress-bar — Tangerine fill]               │ ← 1px høj, fylder som man scroller
│                                                 │
│  HERO                                           │
│                                            01 │ ← side-indicator
│                                                 │   01/02/03 — aktiv bliver Tangerine
│  ───────────────────────────                   │
│  Fase 01 / 03                              02 │
│  Audit                                         │ ← phase-marker block
│                                                 │
│  [audit-sektionens indhold]                    │
│                                                 │
│  ───────────────────────────                   │
│  Fase 02 / 03                              03 │
│  Software                                      │
│  ...                                            │
└─────────────────────────────────────────────────┘
```

## Key CSS (fra color-board.html linje 418-668)

### Container + tokens (dark default, light override)

```css
.scroll-demo {
  --c: #f97316;                             /* accent */
  --sd-bg: #0a0a0a;
  --sd-bg-audit: #0e0e0e;
  --sd-bg-software: #0a0a0a;
  --sd-bg-agentic: #050505;
  --sd-fg: #fafafa;
  --sd-fg-muted: rgba(250,250,250,0.65);
  --sd-fg-dim: rgba(250,250,250,0.45);
  --sd-fg-faint: rgba(250,250,250,0.3);
  --sd-border-soft: rgba(255,255,255,0.06);
  --sd-cta-bg: #fafafa;
  --sd-cta-fg: #0a0a0a;
  --sd-header-bg: rgba(10,10,10,0.72);
}

/* Light override — token-inversion */
.scroll-demo.light {
  --sd-bg: #ffffff;
  --sd-bg-audit: #fafafa;
  --sd-bg-software: #ffffff;
  --sd-bg-agentic: #f4f4f4;
  --sd-fg: #0a0a0a;
  --sd-fg-muted: rgba(10,10,10,0.65);
  --sd-header-bg: rgba(255,255,255,0.82);
  /* etc. */
}
```

### Progress-bar (Tangerine fill i toppen)

```css
.sd-progress {
  position: absolute;
  top: 59px; left: 0; right: 0;
  height: 1px;
  background: var(--sd-border-soft);
}
.sd-progress-fill {
  height: 100%;
  background: var(--c);              /* Tangerine */
  width: 0%;
  transition: width 0.15s ease;
}
```

### Phase-marker block (typografisk divider mellem faser)

```css
.sd-phase-marker-block {
  padding: 80px 48px 60px;
  border-top: 1px solid var(--sd-border);
}
.spm-num {
  font-family: "JetBrains Mono", monospace;
  font-size: 12px;
  letter-spacing: 0.2em;
  color: var(--sd-fg-dim);
  text-transform: uppercase;
  margin-bottom: 18px;
}
.spm-label {
  font-size: 68px;
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1;
  color: var(--c);                   /* accent on label */
}
```

### Side-indicator (right-rail 01/02/03)

```css
.sd-side-indicator {
  position: absolute;
  right: 18px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: 6px;
  pointer-events: none;
}
.ssi-dot {
  font-family: "JetBrains Mono", monospace;
  font-size: 10px;
  letter-spacing: 0.16em;
  color: var(--sd-fg-faint);
  text-align: right;
  padding: 6px 10px 6px 16px;
  border-right: 1px solid var(--sd-border);
  transition: color 0.3s, border-color 0.3s, padding 0.3s;
}
.ssi-dot.active {
  color: var(--c);                   /* Tangerine */
  border-right-color: var(--c);
  padding-right: 14px;
}
```

### Reveal-on-scroll animation

```css
.sd-reveal {
  opacity: 0;
  transform: translateY(18px);
  transition:
    opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}
.sd-reveal.visible { opacity: 1; transform: none; }
```

## HTML-skelet (fra template ~linje 4870-4960)

```html
<div class="scroll-demo">
  <!-- Sticky header, progress bar, side-indicator -->
  <div class="sd-header">...</div>
  <div class="sd-progress"><div class="sd-progress-fill"></div></div>
  <div class="sd-side-indicator">
    <div class="ssi-dot" data-idx="0">01</div>
    <div class="ssi-dot" data-idx="1">02</div>
    <div class="ssi-dot" data-idx="2">03</div>
  </div>

  <div class="sd-scroll">
    <!-- Hero -->
    <section class="sd-hero" data-phase="Software">
      <div class="sd-hero-eyebrow sd-reveal">[Positioning line]</div>
      <div class="sd-hero-headline sd-reveal">Headline med <em>accent-ord</em>.</div>
      <div class="sd-hero-sub sd-reveal">Sub-body.</div>
      <div class="sd-hero-cta-row sd-reveal">
        <span class="sd-hero-cta-primary">Book et møde</span>
        <span class="sd-hero-cta-ghost">Se services →</span>
      </div>
    </section>

    <!-- Fase 01 marker -->
    <section class="sd-phase-marker-block" data-phase="Audit" data-phase-idx="0">
      <div class="spm-num sd-reveal">Fase 01 / 03</div>
      <div class="spm-label sd-reveal">Audit</div>
    </section>
    <section class="sd-block" data-phase="Audit">
      <!-- audit-sektionens indhold -->
    </section>

    <!-- Fase 02 marker + block -->
    <section class="sd-phase-marker-block" data-phase="Software" data-phase-idx="1">
      <div class="spm-num sd-reveal">Fase 02 / 03</div>
      <div class="spm-label sd-reveal">Software</div>
    </section>
    <section class="sd-block" data-phase="Software">...</section>

    <!-- Fase 03 marker + block -->
    <section class="sd-phase-marker-block" data-phase="Agentic AI" data-phase-idx="2">
      <div class="spm-num sd-reveal">Fase 03 / 03</div>
      <div class="spm-label sd-reveal">Agentic AI</div>
    </section>
    <section class="sd-block" data-phase="Agentic AI">...</section>
  </div>
</div>
```

## JavaScript — hvad der skal drive pattern'et

Tre bevægelser reagerer på scroll:

1. **Progress-bar fill**: `width = (scrollTop / scrollMax) * 100%`
2. **Side-indicator active dot**: `IntersectionObserver` på `.sd-phase-marker-block` + `.sd-block`, toggle `.active` på tilsvarende `.ssi-dot`
3. **Reveal-on-scroll**: `IntersectionObserver` på `.sd-reveal` → add `.visible` når entry.isIntersecting
4. **Header phase-word swap** (interaktion med nav V6 fase-ord): når en ny fase bliver aktiv, crossfade `.sd-phase-word` (via `.swapping` class, 250ms fade)

Se `color-board.html` scroll-demo JS (~linje 5180-5260) for reference-implementation.

## Integration med nav V6

Phase-ordet i headeren (se `04-nav-v6.md`) bindes til aktiv fase i scroll-pattern. Når man scroller ind i fase 1 → headeren viser `H3LLO / Audit`. Fase 2 → `H3LLO / Software`. Osv. Crossfade 300ms mellem skift.

Når headeren kondenserer (`[data-scrolled="true"]`) **efter** user har scrollet ~80px, phase-ordet fader helt ud — brugerens kontekst er tydelig nok fra section-headings, nav'en behøver ikke gentage den.

## Kilde

- CSS for scroll-demo: `color-board.html` linje 418-668
- Template HTML: `color-board.html` linje ~4870-4960 (`<template id="sd-template">`)
- Interactive demo: https://h3llo-v2.vercel.app/color-board.html#isd-host
- Scroll-demo section: https://h3llo-v2.vercel.app/color-board.html (linje 3396 i source)

## Hvad blev fravalgt

6 scroll-demo varianter blev prototyped. De fravalgte havde fx: horizontal scroll, side-by-side phase panels, overlapping hero-cards, minimal without phase markers. Det valgte pattern vandt fordi det (a) er standard vertical scroll (sticks to web-kognitiv default), (b) phase-markers giver klar struktur uden at blive tunge som fuld-width dividers, (c) side-indicator + progress-bar giver subtil orientation uden at dominere layoutet.
