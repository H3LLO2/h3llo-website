# Locked: MVPs page — parked til post-launch

**Låst:** 2026-04-17 (WEBSITE-SPEC §5.7)
**Source:** `WEBSITE-SPEC.md §5.7`

## Hvad der ER låst

| | |
|---|---|
| **Omfang** | 40-50 MVP'er |
| **Format** | Browse/filter-oplevelse — thumbnail-style, ikke full case study per entry |
| **Rolle i funnel** | Inspiration + proof af bredde. IKKE primær konvertering. |
| **Ejerskab** | Lasse bygger og definerer siden selv — ikke en bureau-opgave |
| **Launch-timing** | Post-launch (listed i §15 "Should have") |
| **Relation til /cases** | Top 4 fulde cases forbliver kanoniske; MVPs sameksisterer som bredere, lavere-effort samling |

## Hvad der driver beslutningen

Fra spec §5.7: *"Kunder browser gennem 40-50 MVP'er for at få idéer til hvad der er muligt — og genkende deres eget problem i noget vi allerede har løst."*

→ Sidens formål er pattern-matching for kundens problem, ikke sales-conversion. Det gør den stor, bred, og billig-per-entry snarere end lille, dyb, og dyr-per-entry.

## Hvad der IKKE er låst

Disse er placeret i `decisions-open/01-content-copy.md #18`:

- URL-slug (`/mvps`, `/eksempler`, `/inspiration`, `/portfolio`?)
- Kategori-struktur (filter-dimensioner: branche? service-type? leveringstid?)
- Per-MVP template (navn, skærmbillede, 1-linje beskrivelse, tags, evt. "lignende case"-link?)
- Skal den erstatte eller supplere `/cases`? (Anbefaling i audit: supplement — top 4 bliver, MVPs lever ved siden af)
- Detail-niveau per MVP (separat side per MVP eller kun modal/drawer?)

→ Ikke launch-kritisk. Må løses når Lasse har tid til at definere strukturen.

## Konsekvenser for launch-site

- Nav-mega-menu (se `04-nav-v6.md`) har ikke plads til MVPs-entry før siden eksisterer
- Url-reservation anbefales: Gemme `/mvps` slug så internal linking kan plan omkring den
- `/cases` skal ikke overdimensioneres for at kompensere for manglende MVPs — det er to forskellige typer proof, ikke konkurrenter

## Kilde

- `WEBSITE-SPEC.md` §5.7 (MVPs)
- `WEBSITE-SPEC.md` §15 (launch-checklist — "Should have")
