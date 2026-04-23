# H3LLO UI Kit — Website components

Component reference for the H3LLO marketing site. This is **not** a working site — it's a sheet that shows each atom and molecule of the kit so you can see the visual system in one place.

When we build the actual site later, these components get assembled into real pages. For now, use this as:
- a visual spec — typography, spacing, the nav/hero/case-card pattern
- a source of truth — every element shown here is locked by the handoff specs

## Files

- `index.html` — component reference sheet (all atoms + molecules on one page)
- `Header.jsx` — nav V6 (transparent-blur, scroll-condense, mega-menu)
- `Hero.jsx` — hero pattern: positioning line → display headline → CTA row
- `PhaseMarker.jsx` — large Tangerine phase-label divider ("Audit" / "Software" / "Agentic AI")
- `CaseCard.jsx` — monochrome case card with factual framing
- `ServiceGrid.jsx` — 5 primary + 5 secondary service grid (`09-services-taxonomy.md`)
- `LogoStrip.jsx` — client-logo row (factual framing per `26-logo-rendering-policy.md`)
- `Footer.jsx` — minimal, typography-only
- `kit.css` — local styles importing `colors_and_type.css`

## Not included

The full site assembly (routing, forms, interactive scroll pattern, page transitions) — to be built later as a separate project. No case-detail or contact-page layouts here; they're site-level concerns, not kit primitives.
