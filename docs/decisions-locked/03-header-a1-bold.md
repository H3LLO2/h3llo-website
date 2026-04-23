# Locked: Header — A1 Bold

**Låst:** 2026-04-21
**Source:** `color-board.html` header-mock `A1 Bold · Fase 1 (Audit)` (linje 3236-3253)
**Pattern:** Bold wordmark + muted phase-ord inline, ingen stacking.

## HTML (simplified, fra color-board.html)

```html
<div class="hm-bar">
  <!-- LEFT: wordmark + phase -->
  <div class="v-bold" style="display:flex; gap:0.5em; align-items:baseline;">
    <span class="mark">H3LLO</span>
    <span class="phase">Audit</span>
  </div>

  <!-- RIGHT: nav-links + CTA -->
  <div class="hm-right">
    <span class="hm-link">Software</span>
    <span class="hm-link">Agentic AI</span>
    <span class="hm-link">Kontakt</span>
    <span class="hm-cta">Book samtale</span>
  </div>
</div>
```

## CSS (fra color-board.html ~linje 376-401)

```css
.hm-bar {
  padding: 22px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  backdrop-filter: blur(14px);
}

.v-bold .mark {
  font-weight: 700;
  letter-spacing: -0.01em;
  color: #0a0a0a;
}

.v-bold .phase {
  font-weight: 400;
  color: rgba(0,0,0,0.5);  /* muted */
  /* inline next to mark with gap: 0.5em — see flex on parent */
}

.hm-link {
  font-size: 13px;
  color: #0a0a0a;
}

.hm-cta {
  font-size: 13px;
  padding: 8px 14px;
  background: #0a0a0a;
  color: #fafafa;
  border-radius: 0.25rem;
  font-weight: 500;
}

/* Dark mode */
.header-mock.dark { background: #0a0a0a; }
.header-mock.dark .hm-link { color: #fafafa; }
.header-mock.dark .hm-cta { background: #fafafa; color: #0a0a0a; }
```

## Size tokens (fra design-system audit #19)

Rest state (top of page, pre-scroll):

| Element | Size | Weight | Color |
|---|---|---|---|
| Wordmark (`mark`) | 1.5rem (24px) | 700 | `fg` |
| Slash (`sep`) | 1.5rem | 400 | Tangerine (if decided) or `muted-fg` |
| Phase (`p`) | 1.5rem | 400 | `muted-fg` (50% opacity of fg) |
| Nav-links | 0.875rem (14px) | 500 | `fg` |
| CTA | 0.875rem | 500 | inverted (fg bg, bg text) |

Condensed state (after 80px scroll — se nav V6):

- Wordmark: 1.125rem (18px)
- Phase-ord: `opacity: 0; max-width: 0` (fades out)
- Slash remains (evt. accent)
- Header padding: 22px → 12px

## Kilde

- HTML mock for alle 3 faser: `color-board.html` linje 3236-3321 (A1 Bold Fase 1, 2, 3)
- CSS for `.hm-bar` og `.v-bold`: ~linje 376-415
- Live: https://h3llo-v2.vercel.app/color-board.html#header-mocks

## Integration med nav V6

A1 Bold er **header-typografien**, ikke hele nav-behaviour. Typografien (bold wordmark + muted phase inline) bruges inden i V6's transparent-blur stage. Se `04-nav-v6.md` for dropdown-mega, scroll-condense animation, og CTA-placering.

## Hvad blev fravalgt

Fravalgt i header-mock sektionen: A3 (Tight + Serif phase), A5 (stiliseret "3"), Dark-primary variants (uden bold modifier), plus 8 andre varianter. A1 Bold vandt fordi den er mest neutral/læsbar på alle 3 faser og ikke låser sig fast til én specifik tone (Serif phase ville fx pege for kraftigt mod "editorial" i stedet for "tech-leader").
