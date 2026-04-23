# Locked: Proof Ranking — Hvilke tal leder forsiden

**Låst:** `ACTIONPLAN.md 1.6.3` BESLUTTET + `transcript/block-13-checkpoint.md`
**Source:** Founder-direkte ranking

## Rækkefølge (founder-valideret)

Forsidens social-proof element leder med kundenavne, ikke volume-stats. Rækkefølgen er:

1. **AO Johansen + Jyllands-Posten som kunder** — stærkeste
2. **Prototype på 10 minutter** — differentiator (sales-mekanik)
3. **55-130k DKK vs 500k+ alternativ** — pris-proof
4. **9 dages leveringstid** — hastigheds-proof (enterprise-software!)
5. **17 produkter på 4 måneder** — volume-proof (*eksplicit demoted* fra tidligere tankegang hvor dette var #1)

## Evidens

- `ACTIONPLAN.md 1.6.3` BESLUTTET: *"Bevispunkter rangeret: 1) AO Johansen/JP som kunder, 2) Prototype på 10 min, 3) 55-130k vs 500k+, 4) 9 dages leveringstid, 5) 17 produkter."*
- `observations.md`: *"Social proof (kendte kundenavne) vinder."*
- `transcript/block-13-checkpoint.md`: *"hjemmesiden skal lede med cases og logos, ikke med tal om leveringshastighed."*

## Specifikt for forsidens hero-social-proof-sektion

Tre-stats-row under eller ved siden af hero skal indeholde:

- Stat A: *"1.000.000+ DKK sparret"* (DanSafety, årligt)
- Stat B: *"9 dages leveringstid"* (DRS Buffer)
- Stat C: *"59% billigere end bureau"* (Ved Kanalen, fra case-studies.md)

Kundenavne (AO Johansen, JP) rendes som typografisk strip over eller efter tre-stats — ikke som logos før logo-tilladelse er bekræftet (se `10-cases-priority.md § Rettigheds-status`).

## Hvad der fravælges — og hvorfor

**"17 produkter på 4 måneder"** — bevidst demoted. Founder-vurdering: volume-claim lyder mindre impressive end enterprise-cases til den valgte kundeprofil (se `13-customer-profile.md`). En direktør i en 100-persons virksomhed bliver mere beroliget af "AO Johansen bruger det" end af "der er lavet 17 stk." Kan bruges senere (fx i /om eller i blog) men ikke på forsidens hero-social-proof.

**Dagligt antal brugere / uptime / andre SaaS-metrics** — ikke relevante for custom-software-positioning. Hører til Care-siden eller blog hvis overhovedet.

## Website-konsekvenser

- **Hero-stats rendering** styres af `decisions-open/02-design-system.md #12` (stat-block pattern — locked-06 restraint holder tallene sort/hvid, IKKE Tangerine)
- **Case-card rækkefølge på forsiden** bør følge samme logic: AO Johansen først, DanSafety (DKK/år), JP Vagtplan, Polemik sidst
- **Meta-description / OG:** bør inkludere mindst én af stats + mindst ét kundenavn når pladsen tillader

## Relateret til

- `10-cases-priority.md` — top 4 cases står bag disse tal
- `decisions-open/01-content-copy.md #3` → RESOLVES via dette fil
- `decisions-open/02-design-system.md #12` — stat-block-pattern
