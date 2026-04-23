# Locked: Aesthetic — Monochrome, typografi-drevet, minimal

**Låst:** 2026-04-17 (bekræftet i `transcript/block-13-checkpoint.md`)
**Source:** `WEBSITE-SPEC.md §3`, `synthesis/business-definition.md §Brand`, `transcript/block-08.md`

## Retning

Sort/hvid-baseret, typografi-drevet, minimal. Reference-brands: **OpenAI · Anthropic · Vercel**. Indholdet og tallene taler — ikke grafikken. Stor, bold typografi. Dark og hvide sektioner veksler.

Tangerine `#F97316` er accent-laget OVERFOR grund-æstetiken — ikke erstatning for den. Sort/hvid er grundfladen; Tangerine er markering. (Se `01-accent-tangerine.md`.)

## ALDRIG

- Stock photos
- Illustrationer (tegnet grafik, ikoner som dekoration)
- AI-hype-grafik: robotbilleder, glødende neon, "digital brain"-visuals
- Billigt / discount-feeling
- Startup / neon / "disrupt"-sprog
- Nørdet / "kun for tech-folk"
- Generiske AI-farver (purple/cyan gradient, space-grey, matrix-green)

## Brand-følelse (checkpoint-bekræftet)

Fire ord, prioriteret som filter før enhver design- eller copy-beslutning:

1. **Professionelt** — tech-leader look, ikke startup, ikke agency
2. **Fremtidsorienteret** — vi ved hvor markedet bevæger sig
3. **Ambitiøst** — vi siger "Danmarks AI-native", ikke "en af mange"
4. **Tilgængeligt** — en direktør i en 50-persons virksomhed skal føle dette er for dem, ikke kun for CTO'er

De to sidste (ambitiøst + tilgængeligt) er modstridere — det er den spænding der skal løses i hver beslutning. For meget "tilgængeligt" bliver billigt. For meget "ambitiøst" bliver utilnærmeligt.

## Konkrete regler afledt af retningen

- **Dark/light-sektioner veksler** — aldrig fuld light eller fuld dark site-wide. Rytmen skaber visuel energi uden at kræve illustrationer.
- **Tal > adjektiver** — "1.000.000+ DKK sparret" slår altid "innovative løsninger." Hero-social-proof er hårde tal, ikke hero-image.
- **Typografi er hero-komponenten** — clamp() fluid display-sizes (se design-system audit #6). Ingen hero-illustrationer.
- **Team-fotos må bruges** (Lasse + evt. Jonas) — men B&W, flat baggrund, matchet crop. Se design-system audit #14.
- **Case-screenshots må bruges** — desaturated / duotone i svartvit. Undtagelse: App Store-screenshots på Polemik-case kan holde original farve som signal om "shipped product."

## Hvad der ikke er låst endnu (se decisions-open/)

- Nøjagtige spacing/radii/shadow tokens → `decisions-open/02-design-system.md` #1, #3, #4
- Motion timing (hvor hurtigt sker "scroll-condense"?) → #5
- Typografi-skala beyond display/h1 → #6
- Accent-usage rules (hvor må Tangerine vise sig?) → #8
- Grain-overlay keep/kill → #20

## Kilde

- `WEBSITE-SPEC.md` §3 (Æstetik & designretning)
- `synthesis/business-definition.md` §Brand-principper
- `transcript/block-08.md` (visuel analyse-samtale)
- `transcript/block-13-checkpoint.md` (brand-følelse bekræftet — faktisk placering af checkpoint-svar)
