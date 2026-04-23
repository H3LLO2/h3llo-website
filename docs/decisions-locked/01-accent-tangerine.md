# Locked: Accent — Tangerine

**Låst:** 2026-04-21
**Source:** `color-board.html` accent-card #20 (linje 4036-4058), vundet i tournament
**Hex:** `#F97316`
**Hex fg (dark text on accent):** `#3a1a00`

## Vibe

*"Bright energetic orange. Vercel-accent energy without the cartoon — confident and shippable."*
Tag: `20 · Warm software`.

## Tint ramp (6 stops fra lys til mørk)

Genereret via CSS `color-mix(in oklab, #F97316 X%, white/black)`:

```css
/* light → dark, via color-mix */
/* 10%, 25%, 50%, 75%, 100%, og 75% med sort */
color-mix(in oklab, #F97316 10%, #ffffff)  /* #fef3ea ish */
color-mix(in oklab, #F97316 25%, #ffffff)
color-mix(in oklab, #F97316 50%, #ffffff)
color-mix(in oklab, #F97316 75%, #ffffff)
#F97316                                     /* pure */
color-mix(in oklab, #F97316 75%, #000000)  /* mørk tint */
```

## Typiske contrast-værdier

| Kombination | Ratio | AA pass |
|---|---|---|
| `#F97316` text on `#FFFFFF` | ~3.4:1 | ❌ for text < 18pt (fails AA). OK for UI > 3:1. |
| `#F97316` text on `#0A0A0A` | ~6.3:1 | ✅ AA for normal text |
| `#FFFFFF` text on `#F97316` bg | ~3.4:1 | ❌ bruger `#0A0A0A` text på accent-bg i stedet (~6.3:1 ✅) |

→ **Regel:** På lys baggrund må Tangerine aldrig være brødtekst. Den lever på accent-linjer, primære CTA-flader (med sort tekst), emphasis-ord (store nok til at passere AA), phase-indicator. På mørk baggrund er den AA-safe som text.

## Anbefalet brug (fra design-system audit #8)

Tre tilladte roller, rangeret:

1. **Positioning-line + phase-indicator** (scroll-pattern — låst, se `05-scroll-pattern.md`)
2. **Primary CTA** (`Book et møde`) — accent bg med `#0A0A0A` tekst
3. **Emphasis-ord** i hero/section titles via `<em>` styling

Forbudt: body-links (brug underline), icons (keep monochrome), stat-tal (keep b/w), borders, backgrounds.

## CSS-token forslag

```css
:root {
  --accent: #F97316;
  --accent-fg: #0A0A0A;           /* text on accent bg */
  --accent-on-dark: #F97316;      /* AA-safe as text */
  --accent-on-light-hover: #EA580C; /* darker for button hover on light bg */
}
```

## Kilde til full card i color-board.html

- Card HTML: linje 4036-4058
- `.accent-card` CSS: ~linje 1316 (inkluderer `.tint-ramp`, `.accent-hero`, `.accent-body`)
- Live: https://h3llo-v2.vercel.app/color-board.html (scroll til accent-grid, card 20)

## Hvad blev fravalgt

Fravalgt i tournament: Oxblood (#881337), Deep teal (#115E59), Moss olive (#4D5B32), Klein blue (#002FA7), Midnight ink (#1E1B4B) m.fl. — 26 kandidater i alt. Tangerine vandt på kombinationen af energi + "shippable" + Vercel-reference uden at være hverken børne-pink, konsulent-blå eller gallery-acid.
