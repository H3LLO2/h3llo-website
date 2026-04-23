# Locked: Sales-flow — Den sekvens siden skal love

**Låst:** `WEBSITE-SPEC §1 + §5.1 + §5.5 + §7` + `lead-magnet-concept.md` flywheel + `ACTIONPLAN`
**Source:** Konsistent narrative på tværs af alle docs

## Den lovede sekvens (user-facing)

Dette er den **customer journey** siden skal kommunikere på /, /kontakt, og /analyse-thank-you:

```
1. Book møde (via Cal.com)
2. Vi kommer ud til jer
3. Vi forstår problemet
4. Vi viser fungerende prototype — på stedet, uforpligtende
5. Hvis ja → færdigt produkt om 1-3 uger
6. Pris ≈ én månedsløn for en udvikler
```

Hvert led har en eksplicit tillids-signal:

- "Cal.com" = lav friktion, ikke telefon-tag
- "Uforpligtende" = ingen commitment i første skridt
- "På stedet" = vi kommer til jer, I flytter jer ikke
- "1-3 uger" = konkret, ikke 3-6 måneder
- "Månedsløn" = relaterbart anker, ikke abstrakt

## Booking-mekanisme

**Cal.com er låst** (ikke Calendly, ikke HubSpot meetings). Kilder:
- `MASTER-INDEX.md` + `ACTIONPLAN.md 5.2.8`
- WEBSITE-SPEC §5.5

Blueprint siger stadig "Calendry eller tilsvarende" — **outdated**, ignorer.

Embed-valg (inline vs floating vs link-out): se `decisions-open/03-tech-infra.md #5`. Anbefaling: inline embed på /kontakt + modal-trigger fra hero CTA.

## CTA-string kanon

**"Book et møde"** — alt andet er variation.

Ikke: "Book demo", "Kontakt os", "Book samtale", "Start projekt", "Find ud af mere".

Sekundær CTA: **"Få en analyse"** (→ /analyse). Kun i hero-sektioner hvor primær + sekundær vises side-om-side per `07-language-voice.md` og WEBSITE-SPEC §5.9.

## Pris-tale — hvad der MÅ siges ved launch

**Må siges** (åbent for alle sider):

- *"Til en pris der svarer til en månedsløn"* (metafor, ikke tal)
- *"55-130k"* i case-studier (historiske fakta, ikke prisliste)
- *"Uforpligtende møde"* (gratis, ingen skjulte omkostninger)

**Må IKKE siges før kalibrering (per WEBSITE-SPEC §12):**

- Ingen prisliste per service
- Ingen "fra 55.000 DKK" på service-siderne (kommer efter 5-10 projekter)
- Ingen pris-kalkulator

Se `20-pricing-transparency.md` for fuld regel.

## Forventnings-copy (kanon fra §5.5)

Sætningen optræder verbatim på /kontakt og som bund-CTA på forsiden:

> *"Vi kommer ud til jer, forstår jeres udfordring, og viser jer en fungerende prototype — uforpligtende."*

Låst som `common.expectation_statement` i i18n.

## Tre-CTA-regel per side

Fra WEBSITE-SPEC §5.9:

- **Én primær CTA per sektion.** "Book et møde" vinder altid når der er konflikt.
- Sekundære CTAs er muted/ghost-style — "Få en analyse", "Se cases", osv.
- Headeren har højst **én sekundær + én primær**. Flere = støj.
- Body/footer må have flere sektioner hver med én primær + evt. én muted.

## Relateret til

- `21-commercial-terms.md` — betalings-terms (50/50), IP, garanti
- `22-analyse-form-email.md` — /analyse flow integration med sales-funnel
- `13-customer-profile.md` — sekvensen er kalibreret til direktør-læseren, ikke tech-personer
