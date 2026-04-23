# Locked: Commercial Terms — Betaling, IP, garanti

**Låst:** `operations/build-vs-buy/contract-templates.md` + `MASTER-INDEX.md` + `ACTIONPLAN.md 1.3.2-1.3.4`
**Source:** Kontrakt-standard besluttet i build-vs-buy

## Betalings-model

**50% forud, 50% ved levering.** (Standard for alle projekter over prototype-kategori.)

- 50% forud = ved kontraktunderskrivelse
- 50% ved levering = ved godkendt levering (funktionalitet demonstreret hos kunden)
- Ingen delbetalinger. Ingen milestones. To fakturaer per projekt.

Fra `contract-templates.md`: *"Betaling: 50% forud, 50% ved levering (standard)."*
`MASTER-INDEX.md` bekræfter.

## IP-overdragelse

**Kunden ejer alt ved fuld betaling.**

- Før betaling: H3LLO ejer koden (lever i vores repo)
- Ved fuld betaling: IP transfereres til kunden
- Kunden får source code, dokumentation, deployment-adgang
- Ingen tilbage-licens til os (vi kan ikke genbruge kunde-kode i andre projekter)

## Garanti

**90 dage fra levering.**

Status: *pending advokat-gennemgang* per `contract-templates.md`. Direktionen er låst; eksakt juridisk formulering TBD.

Site-konsekvens: /faq og /vilkår kan nævne 90-dages-garantien, men ikke før advokat-review er overstået. Flag som open: `decisions-open/05-conflicts-to-resolve.md`.

## Care obligatorisk første 3 måneder

Fra `operations/care-additions-from-spec.md #5`:

> *"Care er obligatorisk de første 3 måneder [efter levering]."*

**Website-konsekvens:** /faq eller /care service-side skal nævne dette som en **forventnings-sætning**, ikke et hidden-clause. Hellere nu end en "surprise" på fakturaen.

Formulering: *"Efter levering kører projektet på Care-abonnement de første 3 måneder — det er vores kvalitetsgaranti i produktion."*

## Andet der må siges på /faq

- Ingen time-priser, alt er værdi-baseret
- Uforpligtende første møde (gratis)
- Ingen binding ud over Care-3-mdr

## Hvad der kommer på siden

Disse terms er **mest-stillede spørgsmål** i B2B software. De tilhører:

1. **/faq** (når siden eksisterer — se `decisions-open/01-content-copy.md #15` parking af /faq)
2. **/vilkår** (juridisk page, allerede stub i repo)
3. **/analyse email-template** (må nævne "Estimeret investering" + "Care 3 mdr inkluderet")

De tilhører IKKE:

- /hero-sektionen (for meget detail)
- Service-side copy (medmindre som sidebar-faktaboks)

## Evidens

- `operations/build-vs-buy/contract-templates.md`: *"IP: Kunden ejer alt ved fuld betaling. Betaling: 50% forud, 50% ved levering (standard). Garanti: 90 dage (til advokat-gennemgang)."*
- `MASTER-INDEX.md`: bekræfter betaling + IP
- `ACTIONPLAN.md 1.3.2 + 1.3.3`: BESLUTTET for payment + IP
- `care-additions-from-spec.md #5`: 3-mdr obligatorisk Care

## Relateret til

- `20-pricing-transparency.md` — hvornår priser vises (separat spørgsmål)
- `22-care-tiers.md` — Care tier-navne og priser
- `17-sales-flow.md` — den sekvens kunden går igennem
