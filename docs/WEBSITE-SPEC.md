# H3LLO Website — Komplet Spec

*Oprettet: 2026-04-17*
*Alt der vedrører hjemmesiden samlet i ét dokument.*
*Kilder: `synthesis/website-blueprint.md`, `synthesis/business-definition.md`, `synthesis/case-studies.md`, `synthesis/elevator-pitches.md`, `transcript/block-08.md`, `checkpoints/checkpoint-01-decisions-answers.md`, `operations/lead-magnet-concept.md`*

---

## 1. FORMÅL

Hjemmesidens primære formål er at generere **"Book et møde"**-konverteringer. Salget lukkes IKKE online — det lukkes live hos kunden med en prototype-demo. Hjemmesiden skal bygge nok tillid til at direktøren booker det møde.

Sekundært: SEO, thought leadership, social proof, portfolio.

---

## 2. STATUS

- [x] Visuel retning besluttet (sort/hvid, typografi-drevet, minimal, tech-leder æstetik)
- [x] Eksisterende design: ~10% færdig, retningen er der. Kører på localhost:3000.
- [x] Alt copy er placeholder — skal skrives
- [ ] Færdigt design
- [ ] Dansk copy
- [ ] Engelsk version
- [ ] Deploy

**Tidslinje:** Bygges efter/sideløbende med H3LLO Ops. Lasse styrer.

---

## 3. ÆSTETIK & DESIGNRETNING

**Besluttet:** Sort/hvid, typografi-drevet, minimal. OpenAI/Anthropic/Vercel-retning.
- Ingen stock photos
- Ingen illustrationer
- Ingen AI-hype-grafik (robotbilleder, glødende neon)
- Lad indholdet og tallene tale
- Stor, bold typografi
- Mørke og hvide sektioner vekslende

**Eksisterende screenshots:** Se `transcript/block-08.md` for visuel analyse af nuværende design.

**Brand-følelse (checkpoint-bekræftet):**
- Professionelt
- Fremtidsorienteret
- Ambitiøst
- Tilgængeligt

**ALDRIG:**
- Billigt / discount
- Startup / neon / "disrupt"
- Nørdet / kun for tech-folk
- AI-hype / robotbilleder

---

## 4. SPROG

- Fuld dansk (primær) + fuld engelsk version
- Dansk med naturlige engelske fagtermer (software, dashboard, AI, app)
- Kort. Aldrig mere end nødvendigt.
- Tal i resultater, ikke adjektiver
- Brug kundens sprog, ikke tech-jargon

**Routing (besluttet):** Undermappe-pattern. Dansk på root (`/`, `/services`, `/cases`...), engelsk på `/en/` (`/en/services`, `/en/cases`...). SEO-venligt, ingen subdomæne-kompleksitet, standard Next.js i18n-mønster.

**Implementation-standard:** Alle strings skal fra dag ét gå gennem i18n-pattern (`t('key')` eller lignende) — ingen hardcoded dansk tekst i JSX. Det gør engelsk-oversættelsen til en dictionary-fil-job i stedet for en refactor. Engelsk kan tilføjes efter launch, men strukturen skal være klar fra start.

---

## 5. SIDESTRUKTUR

### 5.1 Forside (/)

**Formål:** Fang opmærksomheden, positionér, byg tillid, driv til "Book et møde."

**Hero-sektion:**
- Headline der kommunikerer positioneringen i kundens sprog
- Subheadline: du kan nu få software der passer præcis til din virksomhed
- CTA: "Book et møde"

**Social proof — tal (stærkeste element, rangeret #1):**
- AO Johansen og Jyllands-Posten som logos/navne
- Hårde tal: besparelser i kroner, leveringstider, procentbesparelser
- F.eks.: "1.000.000+ DKK i besparelse" / "59% billigere end bureau" / "9 dages leveringstid"

**Positioneringssektion:**
- "Vi konsulterer ikke. Vi implementerer."
- Evt. sammenligning: traditionel pris/tid vs. H3LLO pris/tid

**Services — overblik:**
- De 5 primære services med korte beskrivelser
- Custom Software, AI Agenter, Apps, Automatisering, Care
- Links til services-side

**CTA-sektion (bund):**
- Stærk CTA mod "Book et møde"
- Forventningssætning: "Vi kommer ud til jer og viser en prototype — uforpligtende"

**Knap til lead magnet:** Link til den separate analyse-landingsside (se sektion 8).

---

### 5.2 Services / Ydelser (/services)

**Formål:** Vis bredde og dybde. Kunden skal genkende sit problem.

**Primære (mest plads):**
1. Custom Software
2. AI Agenter
3. Apps
4. Automatisering
5. Care

**Sekundære (kortere):**
6. Prototyping
7. AI Implementering
8. Factory (Coming Soon)
9. Dashboards & BI
10. AI Training & Workshops

**Per service:**
- Kort beskrivelse (2-3 sætninger)
- Hvad kunden får
- Typisk leveringstid og prisramme (hvor relevant)
- Link til relevant case

---

### 5.3 Cases / Portfolio (/cases)

**Formål:** Bevis. Lad resultaterne tale.

**Top cases (fuld case study):**

#### DRS Buffer / AO Johansen
- Branche: Logistik / Industriel automation
- Problem: Ingen software til at styre fysisk buffer — 236 rullelinjer, robotter
- Løsning: Event-sourcet realtidssystem med heatmap-dashboard
- Resultat: 130k DKK, 9 dage, i produktion
- Kunden planlægger at sælge systemet videre

#### DanSafety / Danrobotics
- Branche: Industriel robotteknik
- Problem: 4.000 timer/år på CE-mærkning efter ISO 12100
- Løsning: AI-platform med RAG til dokumentgennemgang
- Resultat: 50-80% reduktion, 1.000.000+ DKK årlig besparelse

#### JP Vagtplan / Jyllands-Posten
- Branche: Medie
- Problem: Excel-vagtplan med VBA-makroer
- Løsning: Desktop-app med fairness-algoritme
- Resultat: 55-75k DKK, 1-2 dage, 45% bedre end spec

#### Polemik
- Branche: Demokrati / Public Service
- Problem: Manglede tilgængelig meningsmålings-app til valget
- Løsning: React Native app, live i App Store
- Resultat: 3 dage, gratis Public Service

**Kategoriseret portfolio:**
- **Enterprise & Industri:** DRS Buffer, DanSafety, Danrobotics Doc Platform
- **Apps:** Priskrigeren, PumpeTjek, Polemik, dagligdosis
- **Værktøjer & Automatisering:** JP Vagtplan, Stealth Time Tracker, Ved Kanalen

**Tone:** Tal og effekt, ikke teknologi. "1.000.000+ DKK i besparelse" — ikke "event-sourced .NET 10."

**Fuld case study indhold:** Se `synthesis/case-studies.md`

---

### 5.4 Om os (/about)

**Formål:** Menneskeliggøre firmaet. Kort og direkte.

**Indhold:**
- Lasse Koertsen: navn, titel, foto, 1-2 sætninger
- Jonas: samme behandling (hvis partnerskab bekræftes)
- Kort om virksomheden: hvornår grundlagt, hvad vi tror på, hvor vi er på vej hen
- IKKE karrierevej eller lang baghistorie — det hører til LinkedIn

**Tone:** Selvsikkert men ikke selvoptaget. Fokus på hvad kunden får ud af teamet.

---

### 5.5 Kontakt (/contact)

**Formål:** Reducer friktion. Gør det nemt.

**Indhold:**
- "Book et møde" som primær CTA (Cal.com)
- Forventningssætning: "Vi kommer ud til jer, forstår jeres udfordring, og viser jer en fungerende prototype — uforpligtende."
- Kontaktformular som sekundær mulighed
- Telefonnummer og email synligt

**Tone:** "Vi er klar. Ring, skriv, eller book direkte."

---

### 5.6 Blog / Indsigter (/blog)

- Thought leadership: AI i dansk erhvervsliv, cases, holdninger
- Vigtigt for SEO og LinkedIn-distribution
- Ikke nødvendigt til launch — tilføjes når content pipeline kører
- Tech: MDX filer i git, Paperclip laver PR, Lasse merger

---

### 5.7 MVPs (/mvps eller lignende)

**Formål:** Vise bredden af hvad H3LLO kan bygge. Kunder browser gennem 40-50 MVP'er for at få idéer til hvad der er muligt — og genkende deres eget problem i noget vi allerede har løst.

**Status:** Placeholder. Fuld definition og build sker senere. Lasse bygger og definerer siden selv.

**Foreløbige noter (forventes uddybet):**
- Omfang: 40-50 MVP'er
- Format: Browse/filtrér-oplevelse (ikke fuld case study per entry — mere som portfolio-thumbnails)
- Rolle i funnel: inspiration + proof af bredde, ikke primær konvertering
- Relation til `/cases`: MVP'er er lettere/mindre end de fulde cases; måske overlap, måske helt separat

**TODO:**
- Definér struktur (kategorier, filtre, detalje-niveau per MVP)
- Definér indhold per MVP (navn, skærmbillede/visual, 1-linje beskrivelse, evt. kategori/tags, evt. "lignende case"-link)
- Beslutte om MVP-siden skal erstatte eller supplere `/cases`
- URL-mønster (`/mvps`, `/eksempler`, `/inspiration`?)

---

### 5.8 Quiz-landing (placeholder)

**Formål:** Sekundær lead-gen-kanal til siden af `/analyse`. Kunden svarer på ~15 strukturerede spørgsmål om hvilken software de kunne tænke sig. Output: konkret forslag/rapport (format TBD).

**Status:** Placeholder. Lasse sender eksempel på hvordan det skal fungere. Fuld spec følger.

**Foreløbige noter:**
- Eksisterer sideløbende med `/analyse` (analyse-rapport-kanalen) — to forskellige indgange til samme mål (kvalificerede leads)
- `/analyse` = kvalitativt, de beskriver deres problem
- `/quiz` = struktureret, de vælger mellem muligheder
- Potentiel placering i hovednav som sekundær CTA, eller kun fra forsiden/footer
- URL TBD (`/quiz`, `/spørgsmål`, `/sparring`?)

**TODO:**
- Definér spørgsmålene (eksempel kommer fra Lasse)
- Definér output-format (rapport? direkte booking-forslag? e-mail?)
- Beslutte placering i nav-hierarkiet
- Tone (samme som `/analyse`? mere legende?)

---

### 5.9 Header nav-struktur & CTA strategi

**Header-layout (besluttet):**
- **Venstre:** H3LLO wordmark (fikseret) + fase-ord der skifter på forsiden (Audit/Software/Agentic AI)
- **Midt:** Services (dropdown) · Cases · Om
- **Højre:** Sekundær CTA (muted link/ghost-button, f.eks. "Få en analyse") + primær CTA (fuld knap "Book et møde")

**Services dropdown:**
- Hover/klik på "Services" åbner mega-menu med de 5 primære services (Custom Software, AI Agenter, Apps, Automatisering, Care)
- Mulighed for sub-kategorier under hver service (TBD når content er defineret)
- Skal også virke på mobil (tap-to-expand, ikke hover)

**CTA strategi (besluttet):**
- **Én primær CTA per side-sektion.** "Book et møde" er den universelle primære.
- **Sekundære CTA'er** tilbudte i muted/ghost-stil på strategiske steder (hero, mid-page, footer). Eksempler: "Få en analyse" (→ /analyse), "Tag quiz" (→ /quiz).
- **Ikke alle CTAs i header.** Headeren har højst én sekundær + én primær. Flere CTAs = støj.
- **Body/footer kan have flere.** Forsiden kan have 3+ CTA-sektioner (hero-CTA, mid-page-CTA, bund-CTA) — hver med én dominant + evt. en muted.
- **Regel:** Én ting skal visuelt vinde på hver skærm. De andre er alternativer, ikke konkurrenter.

**Sekundær CTA i headeren — vælg én:**
Lige nu: `/analyse` er det primære valg som sekundær header-CTA (mest udbygget). `/quiz` bliver sekundær i hero/body i stedet. Kan ændres når quiz-flowet er defineret.

---

### 5.10 Mulige ekstra sider

**FAQ (/faq):** Typiske spørgsmål — pris, proces, hvad sker efter levering, hvad er Care.

**Priser (/pricing):** Overvej at publicere ranges per kategori EFTER prismodellen er kalibreret med 5-10 projekter. Ikke til launch.

---

## 6. NØGLEBESKEDER PER SIDE

| Side | Primær besked | Sekundær besked |
|------|--------------|-----------------|
| Forside | Vi bygger den software din virksomhed har brug for — hurtigt og til en pris du har råd til | AO Johansen og JP stoler på os. Book et møde og se det selv. |
| Services | Vi dækker alt fra custom systemer til apps til løbende vedligeholdelse | Hver løsning er skræddersyet — ingen hyldevarer |
| Cases | Hårde tal fra rigtige virksomheder | Vi leverer mere end specen |
| Om os | To mennesker med de bedste AI-værktøjer i verden | Vi forstår din forretning, ikke bare teknologien |
| Kontakt | Det koster ingenting at tale med os | Vi kommer ud til jer og viser en prototype på stedet |

---

## 7. POSITIONERING & COPY-RETNING

### Kernepositionering
"Danmarks AI-native softwarevirksomhed"

### Mission (intern, ikke nødvendigvis på siden)
Gøre kvalitetssoftware tilgængeligt for alle virksomheder.

### Værditilbud (i kundens sprog)
"I har et problem der koster jer tid og penge. Vi kommer ud, forstår det, og viser jer en prototype inden vi går hjem. Siger I ja, har I et færdigt produkt om 3 uger. Til en pris der svarer til en månedsløn."

### Elevator pitch (godkendt, kan bruges som udgangspunkt for hero)
"Du fortæller mig dit problem. Jeg viser dig en fungerende prototype på 10 minutter. Siger du ja, kører den i produktion om 3 uger. Vi har bygget robotstyring til AO Johansen, CE-mærkningssoftware til industrien, fjernet JP's Excel-mareridt, og hjulpet danskerne med at finde deres politiske ståsted under valget 2026 med appen Polemik — 17 produkter på 4 måneder. Vi bruger state-of-the-art AI-teknologi til at producere software der holder i produktion, på kort tid og til en pris der gør det muligt for alle virksomheder at få præcis det de har brug for."

### Stærke formuleringer fra interview (til copy-inspiration)
- "Når jeg hører det og spytter noget ud der matcher deres tankegang, så overtager jeg det visuelle billede inde i deres hoved" *(om prototyping som salgsværktøj)*
- "En boremaskine kan ikke samle et helt møbel alene" *(om AI vs. håndværk)*
- "Vi konsulterer ikke. Vi implementerer."
- "Stop med at behandle AI som en praktikant" *(fra eksisterende placeholder)*

### Differentiering (til copy)
- Mod inerti: vi kan vise dig løsningen på 10 minutter, så det ikke er abstrakt
- Mod hyldevare: vi bygger præcis hvad du har brug for
- Mod softwarehuse: 10x hurtigere og 5-10x billigere
- Mod konsulenthuse: vi taler dit sprog, ikke konsulentsprog
- Mod intern ansættelse: en månedsløn for et færdigt produkt

---

## 8. LEAD MAGNET LANDINGSSIDE (/analyse)

**Separat side, IKKE forsiden.** Forsiden har en knap der linker hertil.

**Koncept:** Gratis software-analyse. Kunden udfylder formular → Paperclip genererer personaliseret rapport om konkrete software-muligheder → sendt som branded email.

**Formular (5-7 felter):**
- Virksomhedsnavn
- Website URL
- Kontaktperson + email
- "Hvad er jeres største daglige tidssluger?"
- "Hvor mange ansatte har I?" (range)
- "Bruger I Excel/manuelle processer til noget der burde være automatiseret?"
- "Hvad ville I ønske var nemmere i jeres hverdag?"

**Rapporten:**
- 2-3 konkrete software-forslag (ikke generisk "AI kan X")
- Per forslag: hvad det løser, estimeret priskategori, estimeret tid
- Relevant case study link
- Samlet potentiel besparelse
- CTA: "Book et møde — vi viser jer en prototype"

**Landingsside-indhold:**
- Hero: "Hvilken software mangler din virksomhed?"
- Kort forklaring af hvad de får
- Formular
- Social proof
- Forventningssætning: "Du modtager din analyse inden for 24 timer"

**Fuld spec:** Se `operations/lead-magnet-concept.md`

---

## 9. CARE PORTAL (care.h3llo.dk)

**Separat frontend** — ikke del af hovedhjemmesiden. Kunder med Care-abonnement logger ind her.

**Sider:**
1. Dashboard: "Alt kører ✅" eller "2 issues ⚠️", uptime, response time, errors
2. Tickets: opret bugs, spørgsmål, ønsker. Se status og historik.
3. Sundhedsrapporter: månedlige rapporter med uptime, incidents, anbefalinger
4. Plan & Fakturering: nuværende plan, næste betaling

**Auth:** Magic link via email. Multi-bruger per kunde.
**Stack:** SvelteKit, læser fra samme API/database som Ops.

**Fuld spec:** Se `operations/care-additions-from-spec.md` og Care Spec v2.1.

---

## 10. TEKNISK STACK (hjemmeside)

| | |
|---|---|
| Framework | Allerede startet (check repo — localhost:3000) |
| Styling | Sort/hvid, typografi-drevet |
| Booking | Cal.com integration |
| Analytics | GA4 |
| Blog | MDX filer i git |
| Hosting | TBD (Vercel? Self-hosted?) |
| Sprog | i18n — dansk + engelsk |

---

## 11. SEO

**Status:** Markeret som MEGA vigtigt. Kræver separat forløb.

**Besluttet:**
- Programmatic SEO strategi baseret på known winners i kategorien
- Fuld automatisering via Paperclip
- Google Search Console (gratis) til monitoring
- GA4 til analytics

**Ikke besluttet:**
- Konkret SEO-strategi (content clusters, keyword targets, programmatic approach)
- SEO tooling ud over GSC/GA4

**TODO:** Aggressiv research i separat forløb.

---

## 12. PRISER PÅ HJEMMESIDEN

**Ikke til launch.** Vent til prismodellen er kalibreret efter 5-10 projekter.

Derefter publicér ranges per kategori:
- "Custom software: fra 55.000 DKK"
- "AI agenter: fra 75.000 DKK"
- "Afhænger af scope og kompleksitet"

Det filtrerer forkerte leads og sætter forventninger.

---

## 13. KONKURRENTER PÅ WEBSIDEN

Researched konkurrenter (ingen er AI-native):
- Brandstoff — digitalisering af SMV'er
- 1902 Software — AI-drevet udvikling
- Uptime Development — AI custom software
- Centic, Diviso, Axla — klassiske softwarehuse

**Vores differentiering:** Vi er AI-native. De har tilføjet AI. First-mover vindue åbent, lukker om 12-18 måneder.

*Fuld research:* `transcript/block-07.md`

---

## 14. CONTENT STRATEGI (for hjemmesiden)

**Blog/content publiceres via MDX i git.** Paperclip Content Writer laver PR, Lasse merger.

**Marketing rigs (content-strategi per service offering):**
- Company Brand — Lasses thought leadership, filosofi, behind-the-scenes (2x/uge LinkedIn)
- Custom Software — Cases, teknisk content, ROI (1x/uge)
- AI Agents — Automation cases, AI forklaret for ledere (1x/uge)
- Apps — App showcases, App Store historier (1x/uge)
- Care — Rettet mod eksisterende kunder, upsell, nyhedsbrev

**Case study auto-generation:** Triggered ved projektafslutning i Ops → Paperclip drafter → Lasse reviewer → publiceret på hjemmesiden.

---

## 15. CHECKLIST — Hvad der skal til for launch

### Must have
- [ ] Forsiden færdig (design + dansk copy)
- [ ] Cases-side med minimum 3-4 cases
- [ ] Services-side med top 5
- [ ] Om os (kort)
- [ ] Kontakt med Cal.com booking
- [ ] Responsivt design (mobil)
- [ ] Meta tags / OG tags for social sharing
- [ ] Google Search Console tilsluttet
- [ ] GA4 tilsluttet
- [ ] Cookie-banner (eller brug GA4 cookieless mode)
- [ ] Favicon + branding

### Should have (launch eller kort efter)
- [ ] Engelsk version
- [ ] Lead magnet landingsside (/analyse)
- [ ] Blog-sektion (selv uden indhold — klar til at modtage MDX posts)
- [ ] FAQ-side
- [ ] Nyhedsbrev sign-up (Listmonk integration)
- [ ] MVPs-side (40-50 MVP'er, se §5.7 — Lasse bygger/definerer)
- [ ] Quiz-landing (se §5.8 — venter på Lasses eksempel)

### Nice to have (efter launch)
- [ ] Prisside med ranges
- [ ] Interaktiv portfolio med filtrering
- [ ] Testimonials / kundecitater
- [ ] Video-content (Loom walkthroughs af cases)
- [ ] Programmatic SEO sider
