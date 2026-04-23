# Locked: Care tiers — 2-tier Pro/Scale

**Låst:** 2026-04-22 (Lasse afgjort) + `MASTER-INDEX.md` + `care-additions-from-spec.md`
**Source:** Lasse-beslutning (conflict C resolved) + nyere docs som master

## Beslutning

- **2 tiers:** Pro + Scale
- **Pro:** 2.499 DKK/md
- **Scale:** 4.999 DKK/md
- **Care obligatorisk første 3 måneder** efter levering (se `21-commercial-terms.md`)
- **Rabat-struktur** (fra `care-additions-from-spec.md #8`):
  - 15% på årlig forudbetaling
  - 10% per yderligere Care-abonnement (samme kunde)
  - 1 måned gratis Care når nyt projekt bestilles

## Overrider disse tidligere udsagn

`h3llo-ops-final-spec.md` step 2 har en 3-tier model (Basic 2.500 / Standard 3.500 / Premium 5.000). **Outdated.** Skal opdateres til at matche Pro/Scale-modellen.

## Hvad der IKKE er låst

- **Præcis feature-liste per tier** (`MASTER-INDEX.md` gap #5: *"hvad der er inkluderet i hver"*) — stadig åbent, blokerer final /care-side-copy
- Om ekstra Enterprise/Custom tier skal eksistere (ikke til launch)
- Om 3-mdr obligatorisk Care tæller som "Pro" eller sin egen obligatoriske kategori

## Care killer-feature (offentligt-kommunikerbar)

Fra `care-additions-from-spec.md`: **agent-driven changes med AGENTS.md scope.**

Kunder kan bede Care-agenten lave små tilpasninger i systemet i produktion — ikke bare overvåge. Dette er en **differentiator ingen konkurrent har**.

Kan nævnes på Care service-side som differentiator. Formulering (udkast):

> *"Care er ikke bare overvågning. Vores AI-agent kan lave små tilpasninger i dit system — tilføje en rapport, justere en regel, rette en bug — uden at du skal vente på et nyt projekt."*

Afventer tier-detail-lock før siden kan skrives endeligt.

## care.h3llo.dk portal

Separat frontend per `WEBSITE-SPEC §9` og `ACTIONPLAN 7.3`. Hovedsiden skal:

- Have **"Care Login"-link** i footeren (ikke header — lavere frekvens)
- Ikke embedde portalen
- Ikke dele session/cookies

Se `decisions-open/03-tech-infra.md #21` — fuldt separate.

## Website-konsekvenser

- **Care service-side** (del af 5 primære services per `09-services-taxonomy.md`):
  - Viser 2 tier-priser: Pro 2.499 / Scale 4.999
  - Killer-feature skal være hero-element
  - Rabat-struktur nævnes på /faq eller som sidebar
  - 3-mdr mandatory forklares proaktivt
- **Footer:** "Care Login"-link til care.h3llo.dk
- **/analyse rapport-email:** må mention Care som løbende del af samarbejdet

## Evidens

- `MASTER-INDEX.md`: *"Care: 2.499-4.999 DKK/md (2 tiers: Pro + Scale)"*
- `care-additions-from-spec.md`: full tier-definition + rabat-struktur
- `h3llo-ops-final-spec.md` step 2: 3-tier alt (flagged konflikt)
- `WEBSITE-SPEC §9`: care.h3llo.dk separat frontend

## Relateret til

- `21-commercial-terms.md` — 3-mdr obligatorisk Care
- `decisions-open/03-tech-infra.md #21` — care-subdomain relation
