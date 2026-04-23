# Locked: Pricing Transparency — Hvornår og hvordan priser vises på siden

**Låst:** `WEBSITE-SPEC §12` + `operations/build-vs-buy/pricing-tool.md`
**Source:** Eksplicit regel, gentaget på tværs af docs

## Beslutning

**Ved launch: ingen priser på siden.**

**Efter 5-10 kalibrerede projekter:** publicér ranges per kategori i format "Custom software: fra 55.000 DKK" — ikke midpoints, ikke pris-kalkulator, ikke specifikke tal.

## Interne pris-kategorier (må IKKE publiceres direkte)

Kun til intern brug / sales-samtaler:

| Kategori | Range |
|---|---|
| Prototype | 15.000-30.000 DKK |
| Simpel | 40.000-75.000 DKK |
| Custom | 75.000-150.000 DKK |
| Stort + AI | 150.000-300.000 DKK |

Care: 2.499-4.999 DKK/md (separate, se `21-care-tiers.md`).

## Hvad der MÅ stå på siden ved launch

- **Pris-metaforer:** "Til en pris der svarer til en månedsløn" (per `17-sales-flow.md`)
- **Historiske case-priser som fakta:** DRS Buffer 130k, JP Vagtplan 55-75k, DanSafety 1M+ DKK årlig besparelse — disse er allerede i `synthesis/case-studies.md` og MÅ citeres i case-studier og på forsidens proof-ranking
- **"Uforpligtende møde":** intet prisanker overhovedet

## Hvad der IKKE må stå på siden ved launch

- Prisliste på `/services`
- "Fra X kr." på service-sider
- Pris-kalkulator
- Sammenlignings-tabel med hyldevare-priser
- Time-priser *(aldrig — se nedenfor)*

## Aldrig-reglen: time-priser

Kunden må ALDRIG se en timeseddel eller time-pris. Pricing er værdi-baseret, ikke time-baseret.

Fra `ACTIONPLAN.md 1.3.4` BESLUTTET og `operations/build-vs-buy/pricing-tool.md`.

Konsekvens: intet "X kr/time" fremgår af kontrakter, fakturaer, website, eller salgs-materiale.

## Post-kalibrering: når priser kommer på

Efter 5-10 projekter er kalibreret, åbnes en service-siders pris-sektion i format:

> Custom Software — fra 55.000 DKK
> AI Agenter — fra 75.000 DKK
> Apps — fra 40.000 DKK
> Afhænger af scope og kompleksitet.

Rationale: *"Det filtrerer forkerte leads ud og sætter forventninger"* — `pricing-tool.md`.

Når dette punkt rammes, opret `/pricing` siden som separat CTA eller inline i `/services`.

## Website-konsekvenser

- **Service-siderne:** pris-felt omitted ved launch per `09-services-taxonomy.md`
- **/analyse rapport-email:** MÅ indeholde "estimeret investering: priskategori" men ikke eksakt tal
- **/faq:** kan have entry "Hvad koster det?" med svar: *"Afhænger af scope. Kontakt os for konkret estimat — vi kommer ud og vurderer gratis."*
- **Case-studies:** MÅ vise historisk projekt-pris som fakta (allerede gør det)
- **Meta-descriptions:** MÅ bruge pris-metafor, må IKKE bruge tal

## Evidens

- `WEBSITE-SPEC §12`: *"Ikke til launch. Vent til prismodellen er kalibreret efter 5-10 projekter."*
- `operations/build-vs-buy/pricing-tool.md`: full regel + rationale
- `MASTER-INDEX.md`: pris-kategorier listet som besluttet
- `ACTIONPLAN.md 1.3.1 + 1.3.4` BESLUTTET

## Relateret til

- `09-services-taxonomy.md` — per-service template omits price
- `17-sales-flow.md` — "månedsløn"-metaforen
- `21-commercial-terms.md` — 50/50 betalings-terms
