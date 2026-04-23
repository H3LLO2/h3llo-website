# Locked: /analyse — Form-felter og email-template

**Låst:** `WEBSITE-SPEC §8` (master) + `operations/lead-magnet-concept.md` (email-template struktur)
**Source:** Spec §8 er nyere end concept (2026-04-17 vs 2026-04-15). Spec vinder på field-list; concept vinder på email-struktur.

## /analyse formular — 7 felter

Per spec §8:

| # | Felt | Type | Påkrævet |
|---|---|---|---|
| 1 | Virksomhedsnavn | text | Ja |
| 2 | Website URL | URL | Ja |
| 3 | Kontaktperson | text | Ja |
| 4 | Email | email | Ja |
| 5 | "Hvad er jeres største daglige tidssluger?" | textarea | Ja |
| 6 | "Hvor mange ansatte har I?" | select (range) | Ja |
| 7 | "Bruger I Excel/manuelle processer til noget der burde være automatiseret?" | yes/no/"måske" | Ja |

**Bonus-felt** fra `lead-magnet-concept.md` der kan tilføjes hvis ikke støj:

- "Har I fået bygget software før?" (yes/no) — god qualifier mod dårlig-kunde-profilen

GDPR-consent-checkbox påkrævet som felt #8 (ikke-nummereret i listen ovenfor):

> *"Jeg giver samtykke til at H3LLO behandler mine oplysninger for at sende mig en personlig software-analyse. [link til privatlivspolitik]"*

## Landing-page copy (fra concept)

### Hero

> **"Hvilken software mangler din virksomhed?"**

Subhead: *"Udfyld formularen — du modtager en personlig analyse med konkrete software-forslag inden for 24 timer."*

### Social proof (eksplicit locked i concept)

> *"Vi har bygget software for AO Johansen, Jyllands-Posten og 15+ andre virksomheder."*

Passer til proof-ranking (`16-proof-ranking.md` — kundenavne først). Tallet "15+" kan opdateres til "17+" eller "20+" afhængigt af aktuel count.

### Forventnings-sætning

> *"Du modtager din analyse inden for 24 timer."*

Er kanonisk — må IKKE ændres uden at opdatere /analyse thank-you-side og email-template.

## Email-template struktur (fra concept)

Subject-pattern: *"Din H3LLO software-analyse — [virksomhedsnavn]"*

Body (parafraseret struktur — full template i `lead-magnet-concept.md` lines 110-149):

1. **Greeting + kontekst** (1-2 sætninger)
2. **MULIGHED 1** blok — per mulighed:
   - Hvad det løser (1-2 sætninger)
   - Hvad vi bygger (plain language)
   - Pris-kategori (IKKE præcis tal — per `20-pricing-transparency.md`)
   - Estimeret leveringstid
   - Link til lignende case
3. **MULIGHED 2** blok (samme struktur)
4. **MULIGHED 3** (optional)
5. **SAMLET POTENTIALE** blok — "estimeret besparelse/ROI"
6. **Cal.com CTA** — "Book et møde og se en prototype"
7. Signed by Lasse Koertsen

Tone: skriv som Lasse ville skrive direkte til direktøren — ikke marketing-blast.

## Quality guardrails (Paperclip SOUL-regler)

Fra `lead-magnet-concept.md`:

- **Aldrig fabrikér tal.** Hver stat refererer til rigtig case eller mærkes "estimeret/ca."
- **Baser altid forslag på eksisterende cases** — hvis kundens problem ligner DanSafety, foreslå RAG-løsning og link til den case
- **"Estimeret" / "ca." / "typisk"** mandatory for alle pris-tal og tidslinjer
- **Lasse reviewer hver 5. rapport** som quality check

## Flow til Ops

Per `lead-magnet-concept.md` + `ACTIONPLAN`:

1. Form submit → server action
2. Paperclip Content Writer genererer rapport
3. Email sendes via Resend
4. Lead auto-oprettes i Ops CRM
5. Rapport gemmes i `/clients/[firma]/analyse-YYYYMMDD.pdf`
6. Telegram-notif til Lasse

Detail-level er engineering-concern — se `decisions-open/03-tech-infra.md #4` (form backend).

## Follow-up cadence

Per `lead-magnet-concept.md`:

- **T+3 dage:** auto-email *"Har I haft tid til at kigge?"* (én gang)
- **T+X:** Lasse manual outreach hvis lead kvalificeret

## Evidens

- `WEBSITE-SPEC §8` (master, 2026-04-17)
- `operations/lead-magnet-concept.md` (email-template, quality-regler, flywheel)
- MASTER-INDEX: WEBSITE-SPEC er master-doc

## Relateret til

- `17-sales-flow.md` — /analyse er sekundær lead-gen ved siden af "Book et møde"
- `20-pricing-transparency.md` — pris-kategori i email, ikke præcise tal
- `decisions-open/01-content-copy.md #9` → RESOLVES via dette fil
- `decisions-open/03-tech-infra.md #4` — backend-implementation
