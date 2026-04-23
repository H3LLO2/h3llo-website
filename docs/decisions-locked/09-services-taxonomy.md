# Locked: Services Taxonomy

**Låst:** 2026-04-15 (business-definition.md) + 2026-04-17 (WEBSITE-SPEC §5.2)
**Source:** `synthesis/business-definition.md §Servicekategorier`, `WEBSITE-SPEC.md §5.2`

Ti services total, opdelt i 5 primære + 5 sekundære. Rækkefølgen er låst — den drives både nav-mega-menu, services-siden og footer-links.

## Primære (hjemmeside-fokus, mest plads)

| # | Service | Kort beskrivelse |
|---|---|---|
| 1 | **Custom Software** | Skræddersyede systemer bygget præcis til kundens behov. Lagerstyring, vagtplanlægning, dokumenthåndtering osv. Leveret i dage, ikke måneder. |
| 2 | **AI Agenter** | Autonome AI-systemer der arbejder i virksomheden. Ikke chatbots — agenter der udfører opgaver: content, dokumentbehandling, beslutningsstøtte. |
| 3 | **Apps** | iOS, Android, cross-platform. Fra idé til App Store. Poleret UI/UX, produktionsklar kvalitet. |
| 4 | **Automatisering** | Erstat manuelle processer der koster tid hver dag. Vi identificerer flaskehalse og bygger systemer der fjerner dem. |
| 5 | **Care** | Løbende drift, overvågning, opdateringer, videreudvikling. 2-tier abonnement (Pro / Scale). |

→ Nav-mega-menu (se `04-nav-v6.md`) viser disse 5 i venstre eller primær kolonne.

## Sekundære (kortere plads)

| # | Service | Status |
|---|---|---|
| 6 | **Prototyping** | Fra idé til klikbar prototype på 10 min. Dette er også Lasses salgsværktøj — ikke kun en service. |
| 7 | **AI Implementering** | Integrér eksisterende AI-modeller/API'er i kundens workflow. |
| 8 | **Factory** | **Coming Soon.** Standardiserede byggeblokke til gentagne kunde-scenarier. Mærkes eksplicit "Coming Soon" på siden indtil lanceret. |
| 9 | **Dashboards & BI** | Tal + visualisering kunden kan handle på. |
| 10 | **AI Training & Workshops** | Lær kundens team at bruge AI-værktøjer effektivt. |

→ Nav-mega-menu viser disse 5 i sekundær kolonne.

## Per-service template (fra WEBSITE-SPEC §5.2)

Hver service-side skal have:

- Kort beskrivelse (2-3 sætninger)
- "Hvad kunden får" (bulletliste)
- Leveringstid-eksempel (fra case, fx "9 dage · DRS Buffer")
- Link til relevant case-study

→ **Pris-ramme omittes ved launch** (WEBSITE-SPEC §12 siger ingen priser før 5-10 projekter har kalibreret model). Se `decisions-open/01-content-copy.md` #4.

## Tone på service-siderne

- **Tal frem for features.** "9 dages levering" > "rapid development cycle"
- **Kundens sprog, ikke tech-stack.** "Vi bygger lagerstyring" > "Event-sourced .NET 10"
- **Link til case = bevis.** Hver primær service skal have mindst én case-reference.

## Hvad der ikke er låst endnu

- Endelig copy for hver service (se `decisions-open/01-content-copy.md` #4)
- Icon-behandling for services i nav-mega (se `decisions-open/02-design-system.md` #13 — Lucide anbefales)
- Rækkefølge inden for nav — er den nuværende orden også den mest converterende? Uafgjort

## Kilde

- `synthesis/business-definition.md` §Servicekategorier
- `WEBSITE-SPEC.md` §5.2 (Services/Ydelser)
- `operations/build-vs-buy/pricing-tool.md` (pris-ramme-rationale)
