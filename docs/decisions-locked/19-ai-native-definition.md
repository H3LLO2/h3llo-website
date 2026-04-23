# Locked: "AI-native" definition — AI i processen, ikke produktet

**Låst:** `operations/vision.md` + `ACTIONPLAN.md 1.1.5` BESLUTTET + `business-definition.md §Kerneværdier`
**Source:** Konsistent defineret på tværs af tre docs

## Beslutning

"AI-native" på siden betyder **AI i udviklings-processen**, ikke nødvendigvis i det leverede produkt.

- Vi bygger software — nogle gange indeholder det AI, nogle gange gør det ikke
- Positioneringen er om HVORDAN vi bygger, ikke HVAD vi bygger
- Vi lover aldrig "AI i alt" eller "alt vi leverer er AI-powered"

## Founder-citat (operations/vision.md)

> *"AI-native ≠ AI i alt. AI-native betyder at AI rører alt et sted i PROCESSEN — ikke at der er AI i alt vi LEVERER... AI i hvordan vi bygger — ikke nødvendigvis i hvad vi bygger."*

Plus `business-definition.md §Kerneværdier #4`: *"AI er værktøjet, ikke produktet. Vi sælger ikke 'AI-løsninger.' Vi sælger software der løser problemer."*

## Hvorfor dette skal låses

To copy-failure modes er ekstremt nemme at falde i uden denne regel:

1. **"Vi bygger med AI"** → lyder som gimmick, devalverer håndværket
2. **"Alt vi leverer er AI-powered"** → overpromises, tiltrækker "dårlig kunde"-profilen der bare vil have "noget med AI" (se `13-customer-profile.md`)

## Website-konsekvenser

### Services der kan have nul AI i det leverede produkt

- **Custom Software** — ofte "almindeligt" software bygget hurtigt via AI-værktøj
- **Apps** — fx Polemik var en React Native app uden AI i runtime
- **Automatisering** — kan være rule-based, uden ML
- **Dashboards & BI** — visualisering, ikke prediktion

Copy på disse service-sider må IKKE love AI i produktet. Må tale om AI-powered *development-speed* eller *pris* men ikke om *produktets features*.

### Services der HAR AI i produktet

- **AI Agenter** (primær)
- **AI Implementering** (sekundær)
- **AI Training & Workshops** (sekundær, konsulent-art)
- **Care** (agent-driven changes — se `21-care-tiers.md`)

Copy her må gerne fremhæve AI som produkt-feature.

### Meta-descriptions

- ✅ *"Danmarks AI-native softwarevirksomhed — software bygget hurtigt med AI."*
- ❌ *"AI-løsninger til danske virksomheder"*
- ❌ *"Hver app vi bygger har indbygget AI"*

### Hero-copy

- ✅ *"Vi bygger software der holder i produktion — på 3 uger, ikke 3 kvartaler"*
- ✅ *"Kvalitetssoftware — hurtigere, billigere, bedre — fordi vi bygger AI-native"*
- ❌ *"AI-powered software til alle behov"*
- ❌ *"Den AI-native vej til hver løsning"*

## Relateret til

- `08-positioning.md` — "Danmarks AI-native softwarevirksomhed" claimes; dette fil definerer hvad claimet BETYDER
- `09-services-taxonomy.md` — driver hvilke services der må beskrives som "AI-holdig"
- `14-anti-slop-external-silence.md` — samme mønster (intern sandhed ≠ ekstern pitch)
