# Locked: Top 4 Cases + Portfolio Categories

**Låst:** 2026-04-13 (block-05) + 2026-04-17 (WEBSITE-SPEC §5.3)
**Source:** `synthesis/case-studies.md`, `WEBSITE-SPEC.md §5.3`

## Top 4 (fuld case study-behandling)

Dette er de fire der får fuld side + bruges som forside-proof. Rækkefølgen afspejler gravitas + diversity (logistik, industri, medie, public service).

### 1. DRS Buffer / AO Johansen
- **Branche:** Logistik / industriel automation
- **Problem:** Ingen software til at styre en fysisk buffer med 236 rullelinjer + robotter
- **Løsning:** Event-sourcet realtidssystem med heatmap-dashboard
- **Resultat:** 130k DKK · 9 dages leveringstid · i produktion
- **Bonus:** AO Johansen planlægger at sælge systemet videre som produkt

### 2. DanSafety / Danrobotics
- **Branche:** Industriel robotteknik
- **Problem:** 4.000 timer/år på CE-mærkning efter ISO 12100
- **Løsning:** AI-platform med RAG til dokumentgennemgang
- **Resultat:** 50-80% reduktion · 1.000.000+ DKK årlig besparelse

### 3. JP Vagtplan / Jyllands-Posten
- **Branche:** Medie
- **Problem:** Excel-vagtplan styret af VBA-makroer
- **Løsning:** Desktop-app med fairness-algoritme
- **Resultat:** 55-75k DKK · 1-2 dages leveringstid · 45% bedre end spec

### 4. Polemik
- **Branche:** Demokrati / public service
- **Problem:** Manglede en tilgængelig meningsmålings-app til valget 2026
- **Løsning:** React Native app, live i App Store
- **Resultat:** 3 dages leveringstid · gratis public service · "hjalp danskerne finde deres politiske ståsted"

## Portfolio-kategorisering (under top 4)

Spec §5.3 grupperer øvrige cases i tre temaer:

**Enterprise & Industri**
- DRS Buffer, DanSafety, Danrobotics Doc Platform

**Apps**
- Priskrigeren, PumpeTjek, Polemik, dagligdosis

**Værktøjer & Automatisering**
- JP Vagtplan, Stealth Time Tracker, Ved Kanalen

(Se `synthesis/case-studies.md` for komplet portfolio-liste; de fulde case-beskrivelser er kun defineret for Top 4 pt.)

## Tone — case-siderne

Locked fra spec §5.3:

- **Tal og effekt, ikke teknologi.** "1.000.000+ DKK sparret" — ikke "event-sourced .NET 10."
- **Kundens sprog.** "Vi fjernede JP's Excel-mareridt" > "Vi erstattede VBA-makroer med en desktop-app."
- **Struktur per case** (se `decisions-open/01-content-copy.md` #5 for den låste struktur-beslutning): Overblik-tabel → Udfordring → Løsning → Resultat → (Historien, optional)

## Rettigheds-status

**Ikke låst.** Om AO Johansen og Jyllands-Posten har givet skriftlig tilladelse til at bruge deres logo / navn i marketing — ikke bekræftet i docs. Deres navne kan altid bruges som fakta (vi byggede det for dem). Logos kræver afklaring.

→ Se `decisions-open/01-content-copy.md` #3 for logo-rettigheds-task + interim-løsning (navne som typografi, ingen logo-filer før grønt lys).

## Konsekvenser for website-struktur

- **Forside-social-proof** bruger tal fra de 4 cases + navne (ikke nødvendigvis logos)
- **/cases-siden** lister top 4 som fulde cards øverst + categorized portfolio nedenunder
- **Services-siderne** linker til relevant case per service (Custom Software → DRS Buffer; AI Agenter → DanSafety; Apps → Polemik; Automatisering → JP Vagtplan; Care → ingen dedikeret endnu)

## Kilde

- `synthesis/case-studies.md` (fuld tekst for top 4 + portfolio-liste)
- `WEBSITE-SPEC.md` §5.3 (cases/portfolio-struktur)
- `transcript/block-03.md` (DRS Buffer-samtalen)
- `transcript/block-05.md` (portfolio-valg)
- `transcript/block-11.md` (Polemik-konteksten)
