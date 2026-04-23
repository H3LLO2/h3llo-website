# Locked: Language & Voice

**Låst:** 2026-04-17 (WEBSITE-SPEC §4 + synthesis/business-definition.md)
**Source:** `WEBSITE-SPEC.md §4`, `synthesis/elevator-pitches.md`, `synthesis/business-definition.md §Kerneværdier`

## Routing-strategi

- **Dansk primær** på root: `/`, `/services`, `/cases`, `/om`, `/kontakt`, `/analyse`
- **Engelsk på subpath**: `/en/`, `/en/services`, `/en/cases`, osv.
- **i18n-pattern fra dag 1** — ingen hardcoded dansk tekst i JSX, alle strings gennem `t('key')`-pattern

→ Rationale: SEO-venligt, ingen subdomæne-kompleksitet, standard Next.js pattern. Refactor senere = 2-3 dages rewrite — lås tooling FØR kode begynder (se `decisions-open/03-tech-infra.md` #2 — `next-intl` anbefales).

## Tone — skal

- **Kort.** Aldrig mere end nødvendigt. To-sætnings-bio slår fem-sætnings-bio.
- **Tal i resultater, ikke adjektiver.** "1.000.000+ DKK sparret" > "imponerende besparelser."
- **Kundens sprog.** Direktøren for en 50-persons virksomhed. Ikke CTO, ikke udvikler, ikke tech-blogger.
- **Selvsikker uden at prale.** "Vi implementerer" > "Vi er stolte af at kunne implementere."
- **Konkret frem for abstrakt.** "Vi bygger vagtplanen om på 3 dage" > "Vi optimerer HR-processer."

## Tone — aldrig

- Tech-jargon ("stack", "pipeline", "endpoint") i body-copy
- Konsulent-sprog ("leverage", "synergi", "stakeholder", "scope", "deliverable")
- AI-hype ("revolutionary", "game-changing", "disruption", "next-generation")
- Startup-sprog ("vi er passionate om", "vi tror på en verden hvor")
- Generiske adjektiver ("innovative", "skalerbar", "banebrydende")
- Oversalg ("Top 1%", "best-in-class") — uverificerbart og bryder tone
- Engelsk "konsulentificering" af danske sætninger

## Engelske fagtermer — OK at bruge på dansk

Naturlige engelske ord der ikke har gode danske alternativer og som kundens sprog faktisk bruger:

`software`, `dashboard`, `app`, `AI`, `case`, `prototype`, `workflow`, `API`, `backend`, `frontend` (kun hvis nødvendigt — hellere "systemet"), `onboarding`, `iOS`, `Android`

## Signature-fraser (fra elevator-pitches.md + block-11)

Må genbruges direkte — har været i pitch og er landingsklare:

- *"Vi konsulterer ikke. Vi implementerer."*
- *"En boremaskine kan ikke samle et helt møbel alene."* (AI-som-værktøj-metafor)
- *"Du fortæller mig dit problem. Jeg viser dig en fungerende prototype på 10 minutter."* (åbner for elevator pitch)
- *"Vi viser før vi sælger."*
- *"Til en pris der svarer til en månedsløn."*

## Positioning-line (fra WEBSITE-SPEC §7 — se også `08-positioning.md`)

**Kernepositionering:** *"Danmarks AI-native softwarevirksomhed."*

Dette er IKKE automatisk hero-headline. Spec §5.1 siger headline skal være "i kundens sprog" — positioning-line kan leve som eyebrow, subhead eller footer-claim, men ikke nødvendigvis H1. Se `decisions-open/01-content-copy.md` #1.

## "Vi" vs "jeg" — ikke afgjort

Pitches er skrevet i "jeg" (Lasse-centric). Spec og business-definition bruger "vi." Valget afhænger af Jonas-partnerskab-status — se `decisions-open/01-content-copy.md` #6.

Interim-regel: Brug "vi" overalt på website. Hvis Jonas ikke er med ved launch, frames det som "vi = virksomheden H3LLO" ikke "vi = Lasse og Jonas."

## Kilde

- `WEBSITE-SPEC.md` §4 (Sprog) + §7 (Positionering)
- `synthesis/business-definition.md` §Kerneværdier, §Brand
- `synthesis/elevator-pitches.md` (10-sek / 30-sek / 2-min versioner)
- `transcript/block-11.md` (vision, anti-slop, positionering)
