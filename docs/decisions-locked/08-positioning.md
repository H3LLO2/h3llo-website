# Locked: Positioning & Core Messaging

**Låst:** 2026-04-11 (business-definition.md færdig) + 2026-04-17 (website-spec §7)
**Source:** `synthesis/business-definition.md`, `synthesis/elevator-pitches.md`, `WEBSITE-SPEC.md §7`

## Kernepositionering

> **Danmarks AI-native softwarevirksomhed**

Dette er det ene claim vi rejser. Ikke "en af Danmarks"; ikke "førende AI-virksomhed"; specifikt **AI-native** (bygget fra bunden med AI som fundament, i modsætning til software-huse der har tilføjet AI som tjeneste).

## Mission (intern — må citeres på siden men ikke sælger)

At gøre kvalitetssoftware tilgængeligt for alle virksomheder. Demokratisere adgangen til software der før var forbeholdt store virksomheder med millionbudgetter og IT-afdelinger.

## Vision (fremtidsbillede)

> At blive kendt som "dem der viste Danmark hvad AI faktisk kan bygge."

## Værditilbud — i kundens sprog

*"I har et problem der koster tid og penge. Vi kommer ud, forstår det, og viser jer en fungerende prototype inden vi går hjem. Siger I ja, har I et færdigt produkt om 3 uger — til en pris der svarer til en månedsløn."*

→ Dette er **den eneste version** hvor vi kombinerer (a) problem-framing, (b) prototype-demo, (c) tidslinje, (d) pris-metafor. Bliver source of truth for forsidens hero-narrative.

## Elevator pitch (godkendt, må bruges som hero-udgangspunkt)

*"Du fortæller mig dit problem. Jeg viser dig en fungerende prototype på 10 minutter. Siger du ja, kører den i produktion om 3 uger."*

Udvidet version inkluderer proof: *"Vi har bygget robotstyring til AO Johansen, CE-mærkningssoftware til industrien, fjernet JP's Excel-mareridt, og hjulpet danskerne med at finde deres politiske ståsted til valget 2026 med appen Polemik — 17 produkter på 4 måneder."*

Se `synthesis/elevator-pitches.md` for 10-sek / 30-sek / 2-min udgaver.

## Differentiering — hvad vi slår, og hvordan

| Konkurrent | Deres svaghed | Vores vinkel |
|---|---|---|
| **Inerti** ("vi har ikke tid") | Beslutning udsættes | Vi viser løsningen på 10 min — ikke abstrakt |
| **Hyldevare** (SAP, Salesforce) | Kunden tilpasser sig softwaren | Vi bygger præcis det de har brug for |
| **Softwarehuse** (Brandstoff, 1902, Centic) | 3-6 måneder, 300-500k | 10x hurtigere, 5-10x billigere |
| **Konsulenthuse** (McKinsey etc.) | Taler konsulentsprog, leverer rapporter | Vi taler kundens sprog, leverer fungerende systemer |
| **Intern ansættelse** | 500k+/år, ~3 mdr. onboarding, enkeltperson-risiko | Månedsløn for færdigt produkt |

## First-mover vindue

Ingen dansk softwarevirksomhed er AI-native i dag (2026-04). Brandstoff, 1902, Uptime Development, Centic, Diviso, Axla m.fl. har tilføjet AI som tjeneste — de er ikke bygget på det. Vindue vurderes åbent 12-18 måneder.

→ Website-konsekvens: Positioning skal hamre AI-native hårdt NU. Om 12 måneder er det tabt som differentiator.

## Hvad positionering betyder for website-copy

- **Hero H1** må bruge positioning-line ELLER kundens-sprog-værditilbud — ikke begge (kundens sprog vinder per spec §5.1). Se `decisions-open/01-content-copy.md` #1.
- **Om-os-sektionen** skal lede med positioning-line, ikke "About us"-narrative.
- **Services-intro** skal minde om at det er **AI-native** — ikke "AI-powered" eller "AI-enhanced".
- **Meta-descriptions** skal alle indeholde "Danmarks AI-native softwarevirksomhed" eller variant.

## Case-name hierarki

Cases fungerer som proof af positioning:

1. **AO Johansen** (DRS Buffer robotstyring) — enterprise-gravitas, logistik/industri
2. **Jyllands-Posten** (JP Vagtplan) — medie-troværdighed, genkendelighed
3. **Danrobotics** (DanSafety CE-mærkning) — industri/technical depth
4. **Polemik** (public service app) — cultural relevance, App Store-shipped

→ Spec §5.1 ranker hårde tal > logos. Men navne alene (uden logo) må altid bruges — det er fakta, ikke branding. Logo-rettigheder er separat afklaring (`decisions-open/01-content-copy.md` #3).

## Kilde

- `synthesis/business-definition.md` (kernepositionering, mission, vision, værditilbud)
- `synthesis/elevator-pitches.md` (10-sek / 30-sek / 2-min versioner)
- `WEBSITE-SPEC.md` §7 (Positionering & copy-retning)
- `transcript/block-11.md` (vision-samtalen)
