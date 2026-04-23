# Locked: Analytics — GA4 cookieless mode

**Låst:** 2026-04-22 (Lasse afgjort — Conflict A resolved)
**Source:** Lasse-beslutning; matcher WEBSITE-SPEC §10, §11, ACTIONPLAN 5.1.7, 8.1.3, MASTER-INDEX

## Beslutning

**GA4 fortsætter, konfigureret i cookieless mode.** Ingen cookie-banner.

- `operations/build-vs-buy/marketing.md`'s Plausible-anbefaling overruled
- GA4 er allerede opsat ("eksisterende" per ACTIONPLAN 5.1.7)
- Cookieless mode er eksplicit allowed af `WEBSITE-SPEC §15`: *"Cookie-banner (eller brug GA4 cookieless mode)"*
- Google Search Console (GSC) kører parallelt — non-negotiable

## Opdater følgende docs (ikke-kritisk, men ryd op når tid)

- `operations/build-vs-buy/marketing.md`: flag Plausible-anbefalingen som afvist, GA4 valgt
- Eventuelle andre referencer til Plausible kan fjernes

## Website-konsekvenser

- **Intet cookie-banner** ved launch — cleaner UX
- **Privacy-policy** skal dog stadig nævne GA4 i cookieless-config som data-processor
- **Consent Mode v2** implementation i Next.js — se `decisions-open/03-tech-infra.md #6` (teknisk detalje)
- **Vercel Speed Insights** bruges parallelt til Core Web Vitals (ikke analytics)
- **/analyse form-flow** påvirkes ikke — form lead går til Resend + Ops, separat fra GA4

## Schrems II risk-acknowledgement

Lasse har bekræftet at han accepterer den juridiske uryddighed af GA4-brug i EU (Schrems II + Danish DPA fines-risiko). Dette er en bevidst trade-off mod simpler implementation og genbrug af eksisterende setup.

→ Hvis DPA-regulering strammes yderligere, genåbn beslutningen og skift til Plausible.

## Relateret til

- `decisions-open/03-tech-infra.md #6` → RESOLVES
- `decisions-open/03-tech-infra.md #7` (cookie-banner) → RESOLVES (intet banner)
- `decisions-open/01-content-copy.md #10` (GDPR copy) → RESOLVES delvist (ingen banner-copy nødvendig, privacy-policy stadig kræver content)
