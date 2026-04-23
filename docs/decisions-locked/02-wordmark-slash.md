# Locked: Wordmark — C · Slash-separator

**Låst:** 2026-04-21
**Source:** `color-board.html` wordmark grid (linje 3102-3108)
**Pattern:** `H3LLO / {phase}` hvor `{phase}` er `Audit`, `Software`, eller `Agentic AI`.

## HTML-struktur

```html
<div class="wm-row">
  <span class="h">H3LLO</span>
  <span class="sep">/</span>
  <span class="p">Audit</span>
</div>
```

Tre varianter på forsiden — samme struktur, kun phase-ordet skifter:

```html
<span class="h">H3LLO</span> <span class="sep">/</span> <span class="p">Audit</span>
<span class="h">H3LLO</span> <span class="sep">/</span> <span class="p">Software</span>
<span class="h">H3LLO</span> <span class="sep">/</span> <span class="p">Agentic AI</span>
```

## CSS (fra color-board.html ~linje 198-210)

```css
.wm-row {
  font-size: 32px;      /* demo size — scales up/down per context */
  font-weight: 500;
  letter-spacing: -0.01em;
}

.wm-row .h {
  color: #0a0a0a;       /* mark: bold foreground */
  font-weight: 500;     /* in header A1 Bold this becomes 700 */
}

.wm-row .sep {
  color: #bcbcbc;       /* separator: light gray at rest */
  font-weight: 400;
  margin: 0 0.35em;
}

.wm-row .p {
  color: #8a8a8a;       /* phase-word: muted */
  font-weight: 400;
}

/* On dark background */
.wm-dark .h { color: #fafafa; }
.wm-dark .sep { color: rgba(250,250,250,0.3); }
.wm-dark .p { color: rgba(250,250,250,0.55); }
```

## Behavior — phase rotation på forsiden

Phase-ordet er **ikke** permanent i nav'en. Det rotates via scroll-state på forsiden:

- Top af siden: kun `H3LLO` (rest state)
- Scroll til fase 1 sektion: `H3LLO / Audit` fade-in
- Scroll til fase 2: `H3LLO / Software` crossfade
- Scroll til fase 3: `H3LLO / Agentic AI` crossfade

På undersider vises kun `H3LLO` uden phase.

Se `04-nav-v6.md` for hvordan scroll-condense interagerer med phase-word (den fader helt ud når headeren kondenserer).

## Separator color decision (design-system audit #8 + #19)

Separator `/` er `#bcbcbc` i rest-state (light gray) i color-board. To muligheder for den rigtige side:

**Option A (anbefalet — audit #19):** Separator er **Tangerine** når header er i rest-state, for at give en branded-moment. På alt andet end header er separator `muted-fg`.

**Option B (konservativ):** Separator altid `muted-fg` (grå) — ingen accent-inflation. Følger design-system audit #8's advarsel om max 3 accent-uses per screen.

**→ Kræver beslutning.** Se `decisions-open/02-design-system.md` #8 og #19.

## Kilde

- Wordmark grid HTML: `color-board.html` linje 3102-3108 (variant C)
- Wordmark CSS: `color-board.html` linje 198-230
- Andre fravalgte varianter: A (inline med mellemrum), B (bullet), D (phase som eyebrow), E (stacked), F (tag/bracket), G (omvendt hierarki)

Fravalgt fordi: slash-separator giver visuel hierarki mellem brand (H3LLO) og kontekst (fase-ord) uden at bruge farve, og undgår stacked-layout der ville tage dobbelt højde i headeren.
