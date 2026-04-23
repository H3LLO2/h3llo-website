# Content & Copy — Open Decisions

*Audit produced 2026-04-21 by content-audit agent. Read `../README.md` for folder context.*

**Scope:** Content and copy decisions only — hero copy, service descriptions, case copy, about-us, CTAs, meta/OG text, GDPR, newsletter, quiz-format, MVPs-struktur, i18n-strategy, tone-of-voice.
**Out of scope:** Visual design, typography choices, color, layout, technical stack.

Ordered by urgency: forside-blockers first, then launch-blockers, then post-launch.

---

## Status overview (patched 2026-04-22)

Cross-reference mod business-definition-docs + Lasse's conflict-resolutions. **Skip ✅ (allerede låst).** ❓ items kræver input i senere session.

| # | Decision | Status | Resolution / anbefaling |
|---|---|---|---|
| 1 | Hero headline | ✅ RESOLVED | Brug `WEBSITE-SPEC §6`-sentence som H1 |
| 2 | Subheadline + CTA | ✅ RESOLVED | Pull subhead fra `synthesis/business-definition.md §Værditilbud`; "Book et møde" kanon |
| 3 | Social proof rendering | ✅ RESOLVED | Brug `ACTIONPLAN 1.6.3` founder-ranking; logos per `locked-26-logo-rendering-policy.md` |
| 4 | Service descriptions | ✅ RESOLVED | Skjul pris ved launch per `locked-20-pricing-transparency.md`; Factory = "Coming Soon" |
| 5 | Case-study template | ✅ RESOLVED | "Historien" er obligatorisk i alle cases — 2026-04-23 |
| 6 | Jonas partnership | ✅ RESOLVED | Solo Lasse ved launch per `locked-18` + `locked-27` |
| 7 | Lasse's bio | ✅ RESOLVED | Drop "Top 1%" (banned i `locked-07`); audit-kandidat-bio accepteret |
| 8 | Forventningssætning | ✅ RESOLVED | `WEBSITE-SPEC §5.5` ER den kanoniske sætning — paste verbatim |
| 9 | /analyse form-felter | ✅ RESOLVED | 7 felter fra §8 låst i `locked-23-analyse-form-email.md` |
| 10 | GDPR/cookie banner copy | ✅ RESOLVED | GA4 cookieless → intet banner per `locked-24-analytics-ga4-cookieless.md` |
| 11 | Meta/OG per page | ❓ OPEN | Skal skrives — 7 title+description pairs. Dedikeret skrive-session. |
| 12 | i18n key naming | ✅ RESOLVED | Nested: `page.block.key` + `common.*` namespace — 2026-04-23 |
| 13 | English translation strategi | ✅ RESOLVED | Lasse spot-checker Paperclip-drafts (ikke alle) — Paperclip har tillid til rutineoversættelser — 2026-04-23 |
| 14 | Footer content | ✅ RESOLVED | Layout + LinkedIn-only + impressum i `locked-27-contact-facts.md` |
| 15 | 404/error tone | ✅ RESOLVED | "Siden findes ikke. Men vi bygger den gerne." + Book et møde CTA — 2026-04-23 |
| 16 | Nyhedsbrev tool + copy | ✅ RESOLVED | Listmonk låst (`ACTIONPLAN 8.2.1` BESLUTTET); copy deferred til post-launch |
| 17 | Tone-of-voice guardrails | ✅ RESOLVED | `locked-07` + `locked-15` ER det konsoliderede doc — wire som Paperclip SOUL |
| 18 | MVPs-side park | ✅ RESOLVED | Parking låst i `locked-11-mvps-parked.md` |
| 19 | Quiz-side | ✅ RESOLVED | **Med til launch.** `/quiz` slug reserveret. 15 spørgsmål — Lasse leverer indhold — 2026-04-23 |
| 20 | Blog pillars/kategorier | ✅ RESOLVED | 4 læser-kategorier: Cases · Holdninger · AI i dansk erhvervsliv · Teknik — 2026-04-23 |

**Åbent efter 2026-04-23:** #11 (Meta/OG copy — dedikeret skrive-session). Alt andet låst. ✅

---

### 1. Hero headline — pick one language register
**Status:** UNDECIDED
**Context:** Three competing formulations live in the docs. (a) Positioning line "Danmarks AI-native softwarevirksomhed" (business-definition.md). (b) Customer-language table row "Vi bygger den software din virksomhed har brug for — hurtigt og til en pris du har råd til" (WEBSITE-SPEC §6). (c) Punchy pitch "Du fortæller mig dit problem. Jeg viser dig en fungerende prototype på 10 minutter" (elevator-pitches.md). Spec §5.1 explicitly says headline must be "in the customer's language" — which rules out (a) as the headline proper.
**The question:** Which one sentence runs as H1 on `/`? And does the "Danmarks AI-native..." line appear as eyebrow, subhead, or not at all on forsiden?
**Blocks:** Forside cannot ship. Also blocks meta-title, OG-image text, hero i18n keys.

---

### 2. Hero subheadline + primary CTA microcopy lock
**Status:** DECIDED-BUT-NOT-FORMALIZED
**Context:** Spec §5.1 specifies subhead intent ("du kan nu få software der passer præcis til din virksomhed") and CTA "Book et møde." But there is no final string. Nav also carries "Book et møde" as universal primary — needs to match exactly.
**The question:** Write the exact subhead sentence and lock "Book et møde" as the canonical CTA string (not "Book møde", not "Kontakt os", not "Book demo").
**Recommendation (AGENT-RECOMMENDS):** Subhead: *"Skræddersyet software leveret på dage — ikke måneder. Vi kommer ud og viser en prototype inden I forpligter jer."* CTA: `Book et møde` everywhere.
**Blocks:** Forside, /contact, footer, all CTA sections.

---

### 3. Social proof rendering on forside — logos, quotes, or numbers?
**Status:** UNDECIDED
**Context:** Spec §5.1 calls numbers "rangeret #1" but also lists logos (AO Johansen, JP) and ambiguously suggests "logos/navne." No testimonials exist (quotes are in "Nice to have" §15). Docs have no confirmation that AO Johansen / JP have approved logo use.
**The question:** Three sub-decisions: (a) Do we have written permission to display AO Johansen + Jyllands-Posten logos? (b) Render as logo-grid, typographic "As used by" wordmarks, or pure numbers-only? (c) Which 3 numbers lead? Candidates: "1.000.000+ DKK sparet/år", "9 dages leveringstid", "59% billigere end bureau", "45% bedre end spec", "17 produkter på 4 måneder."
**Recommendation (AGENT-RECOMMENDS):** Until logo rights are confirmed, lead with typographic customer names (no logo files) + three numbers: *1.000.000+ DKK sparet · 9 dages levering · 59% billigere end bureau*. Resolve logo permission as a parallel task.
**Blocks:** Forside hero-adjacent section. Also affects /cases header and /analyse social proof.

---

### 4. Service descriptions — 5 primary + 5 secondary copy
**Status:** UNDECIDED (stubs exist, not final)
**Context:** business-definition.md §Servicekategorier has one-paragraph stubs for all 10. Spec §5.2 requires: 2-3 sætninger + "hvad kunden får" + leveringstid/prisramme + case-link per service. Pricing-per-service is explicitly NOT for launch (§12), so leveringstid/prisramme fields may have to be dropped from launch or stated as ranges.
**The question:** Write final copy for all 10 services. Decide: do we show prisramme at launch (conflicts with §12) or hide that field until 5-10 projects calibrate pricing?
**Recommendation (AGENT-RECOMMENDS):** Ship launch with: beskrivelse + "hvad kunden får" + leveringstid-eksempel (from case) + case-link. Omit price entirely until §12 green-light. Mark Factory explicitly "Coming Soon."
**Blocks:** /services page, service dropdown hover-cards in nav, forside service-overblik section.

---

### 5. Case-study structure template
**Status:** DECIDED-BUT-NOT-FORMALIZED
**Context:** case-studies.md uses a loose pattern: Overblik table → Udfordring → Løsning → Resultat → Historien. DRS Buffer has "Historien", DanSafety doesn't. JP has prisramme, others don't. Needs standardization before building 3-4 launch cases.
**The question:** Is every case required to have all 5 sections? What's mandatory vs optional? Does every case need a hero-number (leveringstid + pris + result)?
**Recommendation (AGENT-RECOMMENDS):** Mandatory: Overblik-tabel (klient, branche, leveringstid, pris-eller-"under forhandling", status), Udfordring (1 para), Løsning (1 para, plain language, ikke tech-stack), Resultat (bullet list, tal-first). Optional: Historien. No tech-stack mentions in body (tone rule from §5.3).
**Blocks:** /cases page + each case detail.

---

### 6. Jonas — partnership confirmed or not on launch site?
**Status:** UNDECIDED
**Context:** business-definition.md flags Jonas "under afklaring." Spec §5.4 says bio "hvis partnerskap bekræftes." No last name recorded (MASTER-INDEX gap #8). If not confirmed by launch, /about is solo Lasse.
**The question:** Is Jonas in the /about page at launch? If yes, we need: bekræftelse, efternavn, foto, 1-2 sætningers bio.
**Recommendation (AGENT-RECOMMENDS):** Default to solo Lasse bio on /about at launch with a vague "vi er et lille team"-linje in virksomhedsbeskrivelsen. Add Jonas in a post-launch deploy when juridisk commitment lands. Avoids rewriting if partnership doesn't materialize.
**Blocks:** /about, footer impressum, possibly nav phase-word ("vi" vs "jeg" tone throughout site).

---

### 7. Lasse's bio — 1-2 sentences, final
**Status:** UNDECIDED
**Context:** Spec §5.4 says 1-2 sætninger, "IKKE karrierevej." business-definition.md has a longer version ("Front-of-house. Salg, kundekontakt... Top 1% AI-bruger i Danmark. Journalist TV 2, marketing CyberSec..."). Needs trimming. "Top 1% AI-bruger" is unverifiable and violates tone-rule "aldrig oversælge."
**The question:** What's the 1-2 sentence version? Do we claim "Top 1%" or drop it?
**Recommendation (AGENT-RECOMMENDS):** *"Lasse bygger software med AI fra ende til anden — fra første prototype til production-ready levering. Baggrund i journalistik og marketing, i dag på fuld tid med AI-native udvikling."* Drop "Top 1%" — unverifiable, violates tone rules.
**Blocks:** /about, LinkedIn OG og meta, footer.

---

### 8. Forventningssætning — one canonical version
**Status:** DECIDED-BUT-NOT-FORMALIZED
**Context:** Three near-duplicates: forside bund-CTA (§5.1), /kontakt (§5.5), /analyse (§8). Currently worded slightly differently each place. Needs one master sentence reused via shared i18n key.
**The question:** Lock the canonical sentence and the key that holds it.
**Recommendation (AGENT-RECOMMENDS):** Master: *"Vi kommer ud til jer, forstår jeres udfordring, og viser en fungerende prototype — uforpligtende."* Key: `common.expectation_statement`. Reused everywhere.
**Blocks:** Forside, /contact, /analyse, footer.

---

### 9. Form labels, placeholders, and validation copy — /analyse lead magnet
**Status:** UNDECIDED
**Context:** Spec §5 lists 7 fields; lead-magnet-concept.md lists a slightly different 5-field version ("Har I fået bygget software før?" extra, "Hvad ville I ønske..." present). Mismatch. No placeholder text, no error/success copy, no GDPR consent text drafted.
**The question:** (a) Which field list is authoritative — 7 from spec or 5 from lead-magnet-concept? (b) Write all labels, placeholders, required/optional markings, error states, success state ("Tak — du hører fra os inden 24 timer"), and GDPR checkbox copy.
**Recommendation (AGENT-RECOMMENDS):** Use the spec §5 7-field list (spec is the newer, master doc per MASTER-INDEX). Draft labels + GDPR consent as part of this task.
**Blocks:** /analyse landing page ship.

---

### 10. GDPR/privacy copy + cookie banner text
**Status:** UNDECIDED
**Context:** §15 launch-checklist requires cookie-banner (or GA4 cookieless) + implies privacy policy exists. No privacy-policy copy, no cookie-banner strings, no impressum in any doc. Danish law requires CVR + kontaktinfo; GDPR requires privacy page for any form capturing personal data (/analyse, /contact, nyhedsbrev).
**The question:** (a) GA4 cookieless mode or full cookie banner? (b) Privacy policy copy — generated or hand-written? (c) Impressum content: CVR-nummer, adresse, kontakt.
**Recommendation (AGENT-RECOMMENDS):** GA4 cookieless → no banner needed, reduces friction. Generate privacy policy from a Danish template (f.eks. Datatilsynet's vejledning), customize for H3LLO's 3 data touchpoints (kontaktformular, /analyse, nyhedsbrev). Impressum as simple footer block.
**Blocks:** Launch (legal). Every form-page.

---

### 11. Meta titles, descriptions, OG images per page
**Status:** UNDECIDED
**Context:** §15 checklist lists "Meta tags / OG tags for social sharing" as must-have but zero strings drafted. Affects SEO, LinkedIn preview (crucial for Lasse's LinkedIn distribution per §14), Google snippets.
**The question:** Write title-tag + meta-description + OG-title + OG-description for: /, /services, /cases, /cases/[slug] pattern, /about, /contact, /analyse, /blog (future). Decide OG image strategy — typographic card per page, or one universal.
**Recommendation (AGENT-RECOMMENDS):** One universal OG template (H3LLO wordmark + page-specific phrase in A1 Bold on black). Draft 7 title+description pairs in one pass — estimate 1-2 hours.
**Blocks:** Launch (§15 checklist), LinkedIn distribution impact.

---

### 12. i18n key naming convention
**Status:** UNDECIDED
**Context:** §4 mandates "alle strings skal fra dag ét gå gennem i18n-pattern." Zero decision on key naming: flat (`hero_headline`), nested (`home.hero.headline`), namespaced by page, by component, by feature. This decision affects every string-touching file from line 1.
**The question:** Lock the scheme before any copy lands in code.
**Recommendation (AGENT-RECOMMENDS):** Nested by page with shared `common.*` namespace for reused strings (CTAs, expectation_statement, footer, nav). Example: `home.hero.headline`, `services.custom_software.title`, `common.cta.book_meeting`. Keeps translator workflow clean.
**Blocks:** Every JSX file. Start-of-build decision.

---

### 13. English translation strategy — scope, order, owner
**Status:** UNDECIDED
**Context:** §4 says "engelsk kan tilføjes efter launch, men strukturen skal være klar fra start." §15 lists English under "Should have." No decision on who translates, in what order, or whether AI-translated first-pass is acceptable.
**The question:** (a) Who writes EN copy — Lasse, Paperclip, Claude, human translator? (b) Order: all pages at once post-launch, or /+/contact first, then rest? (c) Quality bar — "native-sounding" or "clearly functional"? (d) Does EN get its own meta/OG set?
**Recommendation (AGENT-RECOMMENDS):** Paperclip first-pass translation of forside + /contact + /about within 2 weeks post-launch, Lasse reviews. Rest follows rolling. EN gets same meta structure under /en/. Accept "native-sounding but not literary" — this is B2B software sales copy.
**Blocks:** Not launch. Blocks /en/ completeness and international SEO.

---

### 14. Footer content inventory
**Status:** UNDECIDED
**Context:** No doc mentions footer structure. Launch checklist implies footer exists (contact info per §5.5 "synligt," cookie banner affects footer, impressum legal req.)
**The question:** What lives in footer? Candidates: wordmark, kontakt (tlf/email), CVR/adresse, privacy/cookies links, social (LinkedIn? X?), nav-gentagelse, nyhedsbrev-signup, sekundær CTA.
**Recommendation (AGENT-RECOMMENDS):** Three-column footer: (1) H3LLO wordmark + tagline + CVR-linje + adresse, (2) nav-links (Services, Cases, Om, Kontakt, Blog, Analyse), (3) kontakt (tlf, email, LinkedIn) + "Book et møde" CTA. Privacy + Cookies as subtle bottom line.
**Blocks:** Every page (footer is global).

---

### 15. 404 and error page tone
**Status:** UNDECIDED
**Context:** Not mentioned in any doc. Default Next.js 404 would violate brand.
**The question:** What does /404 say? What about /500?
**Recommendation (AGENT-RECOMMENDS):** 404: *"Siden findes ikke. Men vi bygger den gerne. [Book et møde]"* Single line, in brand voice, turns an error into a CTA. 500: *"Noget gik galt. Vi kigger på det. [Book et møde i mellemtiden]"*.
**Blocks:** Not launch-critical but any broken link without these is off-brand.

---

### 16. Nyhedsbrev signup copy + double opt-in flow
**Status:** UNDECIDED
**Context:** §15 lists "Nyhedsbrev sign-up (Listmonk)" under "Should have." MASTER-INDEX gap #7 notes newsletter tool not chosen. No copy for signup, welcome email, or what the newsletter contains.
**The question:** (a) What's the signup pitch (why subscribe)? (b) Frequency promise? (c) Welcome-email copy? (d) GDPR-compliant double opt-in string?
**Recommendation (AGENT-RECOMMENDS):** Defer to post-launch. Not on critical path. When tackled: pitch = *"Cases, holdninger, og hvad vi lærer om at bygge software med AI. Ca. 1x/md."*
**Blocks:** Footer nyhedsbrev component (can stub with "Kommer snart" at launch).

---

### 17. Tone-of-voice guardrails document
**Status:** DECIDED-BUT-NOT-FORMALIZED
**Context:** business-definition.md §Brand Voice has Do's and Don'ts. WEBSITE-SPEC §3 has "ALDRIG"-liste. They overlap but aren't unified. No prompt-ready tone doc for Paperclip to generate case studies (§14) or blog posts consistently.
**The question:** Consolidate into one tone-guardrails.md that Paperclip + Lasse + any future content writer references?
**Recommendation (AGENT-RECOMMENDS):** Merge §Brand Voice + §3 ALDRIG + §7 formuleringer into single `voice-guardrails.md` with: 5 do's, 5 don'ts, 5 banned phrases ("innovative løsninger," "digital transformation," "leverage," "synergi," "disruption"), 5 signature phrases. Attach as Paperclip SOUL context.
**Blocks:** Consistency of generated blog/case copy (§14), not launch directly.

---

### 18. MVPs page — defer decision
**Status:** UNDECIDED (explicitly parked in spec §5.7)
**Context:** Spec §5.7 says "Lasse bygger og definerer siden selv" post-launch. 40-50 MVPs, structure TBD.
**The question:** Confirm MVPs is post-launch. Confirm URL slug (`/mvps`, `/eksempler`, `/inspiration`?) so nav and internal linking can plan around it.
**Recommendation (AGENT-RECOMMENDS):** Confirm post-launch. Reserve `/mvps` as URL now (cleanest, English-friendly, matches i18n pattern since there's no good DA equivalent). Nav doesn't need entry yet.
**Blocks:** Nothing at launch. Nav/info-architecture planning.

---

### 19. Quiz page — defer decision
**Status:** UNDECIDED (explicitly parked in spec §5.8)
**Context:** §5.8 "placeholder. Lasse sender eksempel." 15 structured questions, format TBD.
**The question:** Confirm quiz is post-launch. Confirm URL slug and whether it shares social-proof / expectation-statement with /analyse.
**Recommendation (AGENT-RECOMMENDS):** Confirm post-launch. Reserve `/quiz` slug. When built, share the `common.expectation_statement` key so voice stays consistent with /analyse.
**Blocks:** Nothing at launch.

---

### 20. Blog pillars + categories
**Status:** UNDECIDED
**Context:** §14 names 5 "marketing rigs" (Company Brand, Custom Software, AI Agents, Apps, Care) — these are distribution channels, not blog categories. §5.6 says "thought leadership: AI i dansk erhvervsliv, cases, holdninger." No category taxonomy for /blog.
**The question:** What categories does /blog have? Do the 5 rigs map 1:1 to blog categories, or is there a separate taxonomy (e.g., "Cases," "Holdninger," "Teknik," "AI i DK")?
**Recommendation (AGENT-RECOMMENDS):** Four categories: Cases, Holdninger, AI i dansk erhvervsliv, Teknik. Maps loosely to rigs but is reader-facing. Not launch-critical (blog can ship empty per §15), but decide before first post.
**Blocks:** Blog URL-struktur (`/blog/[category]/[slug]`), not launch.

---

## Meta-observations

The docs are voice-confident but detail-thin. Positioning, mission, and tone are repeated across 3+ files in consistent language — Lasse knows what H3LLO sounds like. But copy-concrete artifacts (actual headlines, form labels, meta strings, footer text, 404s, GDPR boilerplate, email templates beyond /analyse) are almost entirely missing. The pattern is: strategic layer over-specified, tactical layer TBD.

Three tonal inconsistencies surface. First, English-Danish mix: `elevator-pitches.md` reads crisp Danish, but `business-definition.md` drops in "first-mover vindue" and other anglicisms while §Brand Voice says "dansk med naturlige engelske fagtermer" — need a concrete list of which EN terms are OK (software, dashboard, app, AI, case) versus which sound consultant-y (leverage, stakeholder, scope, deliverable). Second, "vi" vs "jeg": elevator-pitches.md §2 min uses "jeg" heavily while rest of site uses "vi" — depends on Jonas decision (#6). Third, AO Johansen is sometimes "klient" and sometimes Danrobotics-via-AO — the case-study hierarchy isn't clean for the website (who gets the logo credit?).

Missing docs: no voice-guardrails.md, no meta/seo-strings.md, no legal/privacy-template.md, no email-templates folder (only /analyse email is drafted). MASTER-INDEX gap #9 — "founders korrektioner til synthesis docs" was never received — means even the master docs haven't been Lasse-approved. Recommend a single 1-hour review pass from Lasse on synthesis/ before any copy is locked.
