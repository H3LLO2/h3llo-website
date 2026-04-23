# Locked: Virksomhedsnavn — H3LLO

**Låst:** Bekræftet i `ACTIONPLAN.md 1.1.1` + `operations/decisions-log.md` item 9
**Source:** `ACTIONPLAN.md` + `operations/decisions-log.md`

## Beslutning

**H3LLO er navnet.** Ingen navneskift. Intet under-brand. Det juridiske selskab OG det offentlige brand er det samme.

Tidligere overvejet undernavn/brand er droppet.

## Evidens

- `operations/decisions-log.md`: *"Navnet: H3LLO er navnet. Besluttet. Ingen navneskift. ✓"*
- `ACTIONPLAN.md 1.1.1`: *"Virksomhedsnavn: H3LLO — BESLUTTET. Navnet beholdes. Ingen navneskift."*

## Overrider disse tidligere udsagn

- `synthesis/business-definition.md §Firmanavn`: *"parkeret. Grundlæggeren overvejer…"* → **outdated**
- `coverage.md #11`: *"H3LLO passer ikke længere"* → **outdated**
- `MASTER-INDEX.md` "Beslutninger": *"Navn: H3LLO — parkeret, muligt undernavn"* → **outdated**

Disse docs skal opdateres til at matche ACTIONPLAN. Indtil det sker: behold `website-build/` som source of truth for navne-beslutningen.

## Website-konsekvenser

- Wordmark render i alle headers, footers, OG-images, favicons bruger "H3LLO" (se `02-wordmark-slash.md`)
- Meta-title på enhver side må gerne indeholde "H3LLO"
- Social handles: lås `@h3llo` eller `h3llo.dk` som kanoniske
- Ingen parentes-tilføjelser ("H3LLO (ApS)", "H3LLO Software") — rent wordmark
- Footer impressum: H3LLO ApS + CVR 45421937

## Hvorfor dette skal låses i en selv-stående fil

Navne-status fremstår forskelligt i forskellige docs. Et agent der læser `business-definition.md` alene vil tro navnet er åbent. Dette fil stopper den re-åbning.
