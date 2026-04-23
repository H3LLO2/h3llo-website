# Technical Architecture & Infrastructure — Open Decisions

*Audit produced 2026-04-21 by tech-infra-audit agent. Read `../README.md` for folder context.*

**Scope:** Stack, routing, integrations, forms, analytics, SEO, hosting, CI/CD, env vars, publishing flow.
**Out of scope:** Copy, content strings, visual design, design tokens.

---

## Status overview (patched 2026-04-22)

Cross-reference mod `ACTIONPLAN.md` (som audit-agenten ikke havde set) + Lasse's conflict-resolutions 2026-04-22. **De fleste integrations-spørgsmål er faktisk låst.**

| # | Decision | Status | Resolution / anbefaling |
|---|---|---|---|
| 1 | Next.js 16 + App Router | ✅ RESOLVED | Stay Next 16; server-component-first (move Framer Motion til leaf clients) |
| 2 | i18n library | ✅ RESOLVED | `next-intl` v3 — 2026-04-23 |
| 3 | Content source (MDX) | ✅ RESOLVED | MDX-in-git låst i `§5.6`; Fumadocs MDX vs Contentlayer = engineering-call |
| 4 | Form backend | ✅ RESOLVED | Server Actions + Resend + Ops webhook (Resend + Ops allerede in-stack per `ACTIONPLAN 5.2.9`) |
| 5 | Cal.com embed | ✅ RESOLVED | Cal.com låst (`ACTIONPLAN 5.2.8`); inline vs modal er UX-call |
| 6 | Analytics | ✅ RESOLVED | **GA4 cookieless** per `locked-24` |
| 7 | Cookie banner | ✅ RESOLVED | Intet banner per `locked-24` |
| 8 | SEO metadata API | ✅ RESOLVED | Native App Router `generateMetadata()` — 2026-04-23 |
| 9 | Sitemap + robots | ✅ RESOLVED | Native `app/sitemap.ts` + `app/robots.ts` — 2026-04-23 |
| 10 | OG image generation | ✅ RESOLVED | Dynamisk `opengraph-image.tsx` via `next/og` — ét template til alle sider — 2026-04-23 |
| 11 | Favicon + app icons | ✅ RESOLVED | "H3" i Instrument Sans ExtraBold, hvid på #0a0a0a, Anthropic-æstetik. Statisk sæt genereret fra SVG — 2026-04-23 |
| 12 | Error monitoring | ✅ RESOLVED | Sentry via eksisterende konto (`ACTIONPLAN 5.2.7`) — 2026-04-23 |
| 13 | Hosting | ✅ RESOLVED | **Vercel** — Mac Mini er Ops-only — 2026-04-23 |
| 14 | CI/CD GitHub vs GitLab | ✅ RESOLVED | **GitHub** per `locked-25` |
| 15 | Env vars + secrets | ✅ RESOLVED | Vercel env vars per miljø + 1Password vault "H3LLO Website" — 2026-04-23 |
| 16 | Paperclip publishing flow | ✅ RESOLVED | PR-based flow låst; GitHub PRs per `locked-25` |
| 17 | Newsletter backend | ✅ RESOLVED | **Listmonk** låst (`ACTIONPLAN 8.2.1` BESLUTTET); Buttondown afvist |
| 18 | Privacy policy | ✅ RESOLVED | Datatilsynet template — skrives efter tech-stack lock — 2026-04-23 |
| 19 | Image pipeline | ✅ RESOLVED | `next/image` + Vercel loader — 2026-04-23 |
| 20 | Performance budget + CWV | ✅ RESOLVED | LCP <2s, INP <200ms, CLS <0.1. Drop Spline. Server-component-first — 2026-04-23 |
| 21 | care.h3llo.dk subdomain | ✅ RESOLVED | Fully separate frontend + auth per `§9` |
| 22 | Redirect table / URL strategi | ✅ RESOLVED | Engelske slugs på `/en/` (`/en/about`, `/en/contact` etc.) — 2026-04-23 |
| 23 | Feature flags / A/B | ✅ RESOLVED | Skip til launch. Tilføj Vercel Feature Flags når ads starter — 2026-04-23 |

**Alle items låst 2026-04-23.** ✅

---

### 1. Next.js version & App Router confirmation
**Status:** DECIDED (de facto, but needs spec-update)
**Context:** Repo is on **Next.js 16.1.6 + React 19.2.3 + App Router + RSC** (`src/app/`), TypeScript strict, Tailwind v4 via `@tailwindcss/postcss`, shadcn/ui "new-york" with neutral base. Spec §10 lists framework as "Allerede startet (check repo)" — confirm.
**The question:** Is Next 16 the target for launch, or should we pin to Next 15 LTS given 16 is very fresh (late 2025)? The `"use client"` on the entire homepage is a red flag for SEO/performance.
**Recommendation:** AGENT-RECOMMENDS **stay on Next 16 App Router**, but enforce **server-component-first** architecture — move Framer Motion to small leaf client components only, not whole-page `"use client"`. This is the single biggest perf/SEO lever available.
**Blocks:** SEO strategy, Core Web Vitals budget, ISR/SSG decisions for blog.

---

### 2. i18n approach for `/` (Danish) vs `/en/` (English)
**Status:** UNDECIDED (structure not implemented, spec §4 mandates subpath)
**Context:** Spec §4 requires Danish on root, English on `/en/`, and **all strings through i18n from day one (no hardcoded JSX Danish)**. Current repo violates this — every page has raw Danish strings in JSX, `<html lang="da">` is hardcoded in `layout.tsx`, no `[locale]` segment, no dictionary.
**The question:** Manual `app/[locale]/` with JSON dictionaries, `next-intl`, `next-i18next`, or Paraglide?
**Recommendation:** AGENT-RECOMMENDS **`next-intl` v3+ with App Router `[locale]` segment**. It's the canonical App Router i18n library (server-component-native, typed message keys, built-in middleware for subpath routing, SEO-clean hreflang). `next-i18next` is Pages Router-legacy. Manual dictionaries work but reinvents plural/date/locale primitives. Paraglide is nice but less mature for complex sites.
**Blocks:** Everything — URL structure, copy extraction, hreflang tags, sitemap, SEO. Refactoring this later is a 2-3 day rewrite. Lock this FIRST.

---

### 3. Content source for blog, cases, MVPs
**Status:** PARTIALLY DECIDED (spec §5.6 + §14 say MDX in git, Paperclip PR → Lasse merges)
**Context:** Blog decided as MDX in git. Cases currently live in `src/data/cases.ts` (TS array). MVPs (40-50 entries per §5.7) undefined. No MDX tooling installed (`@next/mdx`, `contentlayer`, `fumadocs-mdx` — none present in `package.json`).
**The question:** Raw `@next/mdx`, **Contentlayer2** (fork, actively maintained), **Fumadocs MDX** (best DX for typed frontmatter + i18n), or **Velite**? Also: should cases migrate from `cases.ts` → MDX for consistency with blog, or stay as typed data?
**Recommendation:** AGENT-RECOMMENDS **Fumadocs MDX** (`fumadocs-mdx` + `fumadocs-core`) — it's Contentlayer's spiritual successor, has first-class i18n support matching the `/en/` requirement, typed frontmatter via Zod, and fast builds. Keep **cases as typed data in `src/data/cases.ts`** (≤20 items, structured, used in multiple views); use **MDX for blog and MVPs** (long-form, author-friendly for Paperclip PRs).
**Blocks:** Blog launch, Paperclip Content Writer integration, case-study-auto-generation flow.

---

### 4. Form backend (contact + /analyse lead magnet)
**Status:** UNDECIDED (kontakt/page.tsx uses Formspree placeholder `xpwpgqjr` + mailto fallback; /analyse page doesn't exist yet)
**Context:** Spec §8 defines /analyse as a 5-7 field form that triggers Paperclip report generation. Contact form currently POSTs to Formspree free tier. Lead-magnet must write into Paperclip/Ops workflow.
**The question:** Keep Formspree, move to Resend + server actions, or route directly to Paperclip/Ops webhook?
**Recommendation:** AGENT-RECOMMENDS **Next.js Server Actions + Resend** for email notifications **+ webhook into H3LLO Ops** for pipeline intake. Formspree adds a third-party dependency, no control over data residency (GDPR concern), and no clean hook into Paperclip. A server action posting to `ops_db` (via Tailscale/HTTPS) + Resend "thanks" email is ~1 day of work and keeps data in-house. Add **honeypot field + Cloudflare Turnstile** for spam (not reCAPTCHA — Google cookies trigger consent).
**Blocks:** /analyse lead magnet launch, CRM pipeline sync, newsletter double-opt-in.

---

### 5. Cal.com embed approach
**Status:** UNDECIDED (no Cal.com integration exists yet — all "Book et møde" buttons link to `/kontakt`)
**Context:** Spec §5.5 says Cal.com is the primary booking mechanism. MASTER-INDEX confirms Cal.com as chosen tool (gratis tier). Currently zero Cal.com code.
**The question:** Inline iframe embed on `/kontakt`, floating widget site-wide, or link-out to `cal.com/h3llo`?
**Recommendation:** AGENT-RECOMMENDS **`@calcom/embed-react` inline embed on `/kontakt` + floating popup on `/analyse` thank-you page**. Inline converts 2-3x better than link-out. Floating widgets hurt LCP and annoy on mobile — avoid site-wide. Add a "Book direkte" button in the hero (primary CTA per spec §5.9) that opens the embed in a modal via Cal.com's `openModal()` API — keeps SPA feel, no page jump.
**Blocks:** Primary conversion flow (the website's entire purpose).

---

### 6. Analytics stack + cookie-consent consequences
**Status:** CONFLICTING (spec §10 says GA4; build-vs-buy/marketing.md recommends Plausible as GDPR-safer)
**Context:** Spec §10 and §11 both name GA4. `build-vs-buy/marketing.md` explicitly flags GA4 as "juridisk risikabelt i EU (Schrems II)" and recommends **Plausible** ($9/mo, EU-hosted, cookieless, no banner needed). Danish DPA has fined GA4 users.
**The question:** GA4 (with Consent Mode v2 + banner) OR Plausible (no banner, simpler, ~$9/mo) OR both?
**Recommendation:** AGENT-RECOMMENDS **Plausible only for launch**. Rationale: (1) no cookie banner = cleaner UX + better conversion, (2) EU data residency = zero GDPR risk, (3) $9/mo is rounding error, (4) spec's core checklist says "Cookie-banner (eller brug GA4 cookieless mode)" — Plausible makes this trivially "no banner." Add GA4 only if a specific Google Ads/Search campaign requires it. Use **Vercel Speed Insights** (free on Vercel) for Web Vitals. Google Search Console is non-negotiable regardless.
**Blocks:** Cookie banner decision, launch checklist §15, legal review.

---

### 7. Cookie/consent banner (or absence)
**Status:** UNDECIDED
**Context:** Depends entirely on #6. If Plausible-only + no Cal.com cookies + no GA4 → no banner needed. If GA4 → banner required.
**The question:** Cookiebot (~€9/mo, compliant, ugly), custom React banner, `react-cookie-consent`, or skip entirely?
**Recommendation:** AGENT-RECOMMENDS **skip the banner entirely** by choosing cookieless stack (Plausible + Cal.com's `cookieless` mode + no third-party fonts loaded from Google with cookies — `next/font/google` already self-hosts, good). If a banner becomes necessary later, use **Cookiebot** (auto-scans, Danish-compliant, cheapest professional option); never hand-roll GDPR consent.
**Blocks:** Legal compliance, launch checklist item "Cookie-banner."

---

### 8. SEO: metadata API vs next-seo + hreflang for bilingual site
**Status:** UNDECIDED (currently: single hardcoded `metadata` export in root `layout.tsx`, no per-page metadata, no hreflang, no canonical)
**Context:** Spec §11 flags SEO as "MEGA vigtigt." Next 16 App Router has a native Metadata API that makes `next-seo` obsolete for App Router projects. Hreflang `da-DK` ↔ `en` is mandatory for bilingual SEO.
**The question:** Use native `generateMetadata()` + `alternates.languages` or add `next-seo`?
**Recommendation:** AGENT-RECOMMENDS **native App Router Metadata API only** (`export async function generateMetadata()` per route, `alternates.canonical` and `alternates.languages` for hreflang pairs). `next-seo` was built for Pages Router and provides nothing the native API doesn't. Create one shared `buildMetadata(locale, path, overrides)` helper in `src/lib/seo.ts` so every page is ≤3 lines.
**Blocks:** Launch checklist "Meta tags / OG tags for social sharing," programmatic SEO work.

---

### 9. Sitemap + robots.txt generation
**Status:** UNDECIDED (no `sitemap.ts`, no `robots.ts` in repo)
**Context:** Required for Google Search Console (spec §11 mandates GSC). Must include both locale variants.
**The question:** Static file, `app/sitemap.ts`, or `next-sitemap` package?
**Recommendation:** AGENT-RECOMMENDS **native `app/sitemap.ts` + `app/robots.ts`** (Next 13+ conventions). Read blog/case/MVP slugs from Fumadocs/cases.ts, emit both `/slug` and `/en/slug` variants with `alternates.languages`. `next-sitemap` is Pages-Router-era, adds a postbuild step unnecessarily.
**Blocks:** GSC submission, SEO indexing.

---

### 10. OG image generation
**Status:** UNDECIDED
**Context:** Spec §15 launch checklist requires "Meta tags / OG tags for social sharing." Brand is typography-driven black/white — perfect fit for dynamic text-over-template OG images per page.
**The question:** Static `.png` per page, dynamic `opengraph-image.tsx` via `next/og` (ImageResponse), or third-party (Vercel OG, Bannerbear)?
**Recommendation:** AGENT-RECOMMENDS **dynamic `opengraph-image.tsx` using `next/og` (ImageResponse)** at the `[locale]` layout level, with per-page title/subtitle pulled from metadata. Matches the minimalist typography aesthetic, zero maintenance for new blog posts, free on Vercel. Build **one template** — not one per page type.
**Blocks:** LinkedIn/Twitter shareability, which matters for Lasse's thought-leadership distribution (§14).

---

### 11. Favicon + app icons
**Status:** UNDECIDED (repo has default Next.js `favicon.ico`, no manifest, no Apple icons)
**Context:** Launch-blocker per §15.
**The question:** Hand-made icon set or use `app/icon.tsx` dynamic generation?
**Recommendation:** AGENT-RECOMMENDS **static icon set generated once** (realfavicongenerator.net from a single SVG wordmark) committed as `app/icon.png`, `app/apple-icon.png`, `app/icon.svg`. Next 13+ auto-picks these up. Dynamic `icon.tsx` is overkill for a wordmark logo. Include `app/manifest.ts` for PWA-ready behavior (no install needed, just proper Android tab color).
**Blocks:** Launch polish; 30-minute task, don't overthink.

---

### 12. Error monitoring for the website
**Status:** PARTIALLY DECIDED (spec §10 doesn't name it; MASTER-INDEX lists Sentry + Better Stack for Care, but that's for client apps)
**Context:** Sentry is already chosen for the Care platform monitoring. Reusing Sentry for the marketing site is nearly free.
**The question:** Sentry, Vercel's built-in error tracking, or nothing for a marketing site?
**Recommendation:** AGENT-RECOMMENDS **Sentry** (via `@sentry/nextjs`) on the same account as Care. Free tier covers 5k errors/mo — marketing site will use <500. Source maps + Next.js instrumentation auto-captures RSC errors. Rationale: you already pay the setup cost for Care; marginal cost is zero. Add **Vercel Analytics** alongside for Web Vitals.
**Blocks:** Production-readiness; detect client-side JS errors post-launch.

---

### 13. Hosting — Vercel vs self-hosted on Mac Mini
**Status:** UNDECIDED (spec §10 literally says "TBD (Vercel? Self-hosted?)")
**Context:** MASTER-INDEX shows Mac Mini hosts Ops + Paperclip + PostgreSQL + Caddy reverse proxy + Tailscale. Mac Mini is a home/office box, not datacenter-class.
**The question:** Vercel (zero-ops, fast CDN, ISR, $0-20/mo), self-hosted on Mac Mini behind Caddy, or Hetzner VPS?
**Recommendation:** AGENT-RECOMMENDS **Vercel** — no question. (1) Marketing site must be faster than competitors for SEO; Vercel's edge beats Mac Mini home internet by 10x on TTFB for non-DK visitors. (2) Mac Mini going offline = website offline = embarrassing for a "software implementation" company. (3) ISR for blog MDX rebuilds is free on Vercel, painful to self-host. (4) Vercel preview deployments per PR are the perfect fit for the Paperclip-makes-PR → Lasse-merges workflow. (5) Hobby plan is free until traffic hits commercial limits; Pro is $20/user/mo. The Mac Mini argument for Ops (privacy, cost, always-on API) does NOT apply to a public marketing site.
**Blocks:** Deployment pipeline, preview deploy flow, DNS setup, performance budget.

---

### 14. CI/CD + preview deployments
**Status:** UNDECIDED (no `.github/`, no GitLab CI in repo; MASTER-INDEX says code lives in GitLab)
**Context:** Paperclip's Content Writer makes PRs; Lasse merges. The flow needs preview URLs per PR so Lasse can review copy/design before merging.
**The question:** GitHub + Vercel integration, GitLab + GitLab CI + Vercel, or GitLab + manual deploy?
**Recommendation:** AGENT-RECOMMENDS **migrate the website repo to GitHub** (keep client-project repos on GitLab) and use **Vercel's native GitHub integration** for preview deploys. GitLab → Vercel works but lacks the smoothness. Caveat: if keeping everything in GitLab is non-negotiable, use **Vercel's Git integration for GitLab** (supported) — functional but fewer features. Add minimal CI: `lint + typecheck + build` on PRs.
**Blocks:** Paperclip PR review flow, safe deployments.

---

### 15. Environment variables & secrets management
**Status:** UNDECIDED
**Context:** Will need: Resend API key, Cal.com API key (if using), Sentry DSN, Plausible site ID, Paperclip webhook URL+signing secret, Ops intake webhook URL.
**The question:** Vercel env vars only, `.env.local` + 1Password, or Infisical/Doppler?
**Recommendation:** AGENT-RECOMMENDS **Vercel Environment Variables** (per environment: dev/preview/prod) + `.env.local.example` committed to repo as documentation + actual secrets in **1Password vault** named "H3LLO Website." No Doppler/Infisical at this scale — one engineer, ~6 secrets. Never commit `.env.local`.
**Blocks:** Any integration that needs a key.

---

### 16. Content-publishing workflow (Paperclip → website)
**Status:** PARTIALLY DECIDED (spec §5.6 + §14: Paperclip makes PR → Lasse merges; concrete plumbing undefined)
**Context:** Paperclip Content Writer agent commits MDX as PR draft. Case Study Generator triggered on project completion.
**The question:** Does Paperclip push directly to the website repo, or does it go through a staging repo/CMS? How are images handled (Paperclip doesn't generate images)? How is the review UX (comment in PR vs. preview URL)?
**Recommendation:** AGENT-RECOMMENDS **direct PR to website repo via GitHub App with scoped write access** — Paperclip uses a deploy-key-style token, opens a branch `paperclip/blog-YYYYMMDD-slug`, pushes MDX + optional image placeholders, opens PR. Vercel preview auto-builds. Lasse reviews the preview URL (not raw MDX), approves, merges. Images: Paperclip does NOT generate them; MDX uses placeholder frontmatter `hero_image: "TBD"` and Lasse drops in a file when merging. Do not build a custom CMS — the repo IS the CMS.
**Blocks:** Blog launch, case-study auto-gen, marketing content pipeline (spec §14).

---

### 17. Newsletter backend
**Status:** CONFLICTING (MASTER-INDEX TODO #4 says "Vælg nyhedsbrev tool"; spec §15 mentions Listmonk; build-vs-buy/marketing.md recommends Buttondown)
**Context:** Two separate documents picked different tools. Listmonk is self-hosted/free/open-source (fits the Mac Mini stack ethos); Buttondown is SaaS $9/mo (simpler, markdown-native).
**The question:** Listmonk self-hosted or Buttondown SaaS?
**Recommendation:** AGENT-RECOMMENDS **Buttondown ($9/mo)** for launch. Rationale: (1) Listmonk self-hosted on Mac Mini means email deliverability depends on Mac Mini uptime + SMTP reputation management (SPF/DKIM/DMARC for lasse@h3llo.dk is already stressful; Buttondown handles it); (2) $9/mo is nothing; (3) markdown-native + API fits Paperclip Newsletter Compiler agent (already designed for Buttondown in marketing.md); (4) built-in double-opt-in for Danish § 10 compliance. Reconsider Listmonk at 2000+ subscribers or if costs balloon. **Update the spec to resolve the conflict with MASTER-INDEX.**
**Blocks:** Newsletter sign-up form (launch checklist §15 "Should have"), Paperclip Newsletter Compiler.

---

### 18. GDPR: privacy policy + terms pages
**Status:** PARTIALLY DECIDED (`/privatlivspolitik` and `/vilkaar` pages exist as stubs)
**Context:** Privatlivspolitik currently just says "we don't collect cookies" — will be inaccurate once forms/analytics are added. CVR 45421937 confirmed in `/kontakt`.
**The question:** Rewrite privacy policy for final stack, add Data Processor Agreements (DPAs) page for clients of the business (not website visitors)?
**Recommendation:** AGENT-RECOMMENDS **rewrite `/privatlivspolitik` ONCE after tech-stack decisions lock** (especially #4, #6, #7, #17). Include: data controller (H3LLO ApS, CVR 45421937), processors (Vercel, Resend, Sentry, Plausible, Buttondown, Cal.com), data retention, user rights (GDPR Art. 15-22), cookie list (or lack thereof). Use a Danish template (Iubenda, or Datatilsynet's own examples). Do NOT write from scratch.
**Blocks:** Legal launch-readiness, marketing email compliance.

---

### 19. Image pipeline
**Status:** UNDECIDED (spec is light on images — §3 says "no stock photos, no illustrations" — but case thumbnails, screenshots, OG images, MVP thumbnails still exist)
**Context:** Currently no `next/image` usage visible in homepage. `public/iridescent/` suggests some assets.
**The question:** `next/image` with default Vercel loader, or Cloudinary/Imgix?
**Recommendation:** AGENT-RECOMMENDS **`next/image` with default Vercel loader** on Vercel hosting. AVIF+WebP auto-generated, Vercel image optimization is included in Pro, free tier covers launch. Cloudinary is overkill at this scale. For MVP thumbnails (40-50 items per §5.7), commit optimized source JPEGs/WebPs to `public/mvps/` and let `next/image` serve responsive variants.
**Blocks:** Cases page completeness, MVP page build.

---

### 20. Performance budget + Core Web Vitals targets
**Status:** UNDECIDED (no budget set)
**Context:** Site currently ships Three.js + Spline + Framer Motion on every page. Spline alone is ~500kb. Homepage is a single `"use client"` blob.
**The question:** What's the CWV target, and does the 3D hero survive it?
**Recommendation:** AGENT-RECOMMENDS **LCP <2.0s, INP <200ms, CLS <0.1 on 4G mobile**. Consequence: **drop Spline** (`@splinetool/react-spline` + `three` = ~1MB+ gzipped; loaded on hero = LCP killer). The dotted-surface hero in repo uses `simplex-noise` + Canvas — keep that if performant, otherwise ship a static SVG hero. Lazy-load Framer Motion per component (not page-level). Move homepage to a server component with a small client island for the hero animation only. This single decision probably doubles SEO performance.
**Blocks:** SEO ranking, mobile conversion, Lighthouse scores.

---

### 21. care.h3llo.dk subdomain relation
**Status:** PARTIALLY DECIDED (spec §9: separate SvelteKit app, magic-link auth, reads from same API/DB as Ops)
**Context:** Not part of this repo. But it IS a tech decision that affects DNS, cookies, auth domain strategy.
**The question:** Does `care.h3llo.dk` share any session/cookie state with `h3llo.dk`? Does the marketing site need a "Care Login" button?
**Recommendation:** AGENT-RECOMMENDS **fully separate apps, fully separate auth, fully separate cookie domain** (care.h3llo.dk NOT `.h3llo.dk`). Marketing site has a simple top-right "Care Login" link in the footer pointing to care.h3llo.dk. No shared session. Magic link auth on Care side means no auth UI needed on marketing site. **DNS:** `care.h3llo.dk` CNAME to Mac Mini (via Cloudflare Tunnel) or wherever Care hosts. Marketing site stays on Vercel `h3llo.dk` + `www.h3llo.dk`.
**Blocks:** Nothing for marketing launch — but confirm Lasse is OK with fully-separated UX.

---

### 22. Redirect table & URL strategy
**Status:** UNDECIDED (no old site to migrate from? Confirm)
**Context:** Spec implies green-field. But current repo has `/privatlivspolitik`, `/vilkaar`, `/kontakt`, `/om` in Danish — and `/en/` versions must mirror with English slugs OR Danish slugs.
**The question:** Do English URLs localize slugs (`/en/about`, `/en/contact`, `/en/cases`) or keep Danish slugs (`/en/om`, `/en/kontakt`)? Any legacy URLs to 301?
**Recommendation:** AGENT-RECOMMENDS **localized English slugs** (`/en/about`, `/en/contact`, `/en/services`, `/en/cases`, `/en/privacy`, `/en/terms`). Both readability and SEO benefit — English Googlers search "contact" not "kontakt." `next-intl` supports per-route pathname translation out of the box. No legacy redirects assumed; confirm with Lasse whether the old h3llo.dk (if any) has indexed URLs that need 301s.
**Blocks:** URL stability, SEO structure, final content tree.

---

### 23. Feature flags / A/B testing
**Status:** AGENT-RECOMMENDS SKIP for launch
**Context:** Not mentioned in spec.
**The question:** Worth flagging for post-launch?
**Recommendation:** AGENT-RECOMMENDS **skip for launch.** With <100 leads/mo expected initially, there's no statistical power for A/B tests. When Lasse starts paying for ads, add **Vercel Feature Flags** (free, server-component-native) or **PostHog** (analytics + flags + session replay in one). Mentioning so it doesn't get retrofitted badly later.
**Blocks:** Nothing.

---

## Meta-observations

**Codebase risks.** The homepage is a single `"use client"` component wrapping 385 lines of JSX with Framer Motion, Three.js, and Spline. This is the least SEO-friendly shape a Next 16 App Router site can take — every useful optimization (RSC, streaming, Suspense islands) is forfeited. The `three`/`simplex-noise`/`@splinetool` combo is ~1.5MB of JS before any content loads; LCP on mobile will be painful. Fixing this is Day 1 work, not Week 4 polish.

**Spec/code mismatches.** Spec §4 mandates "all strings through i18n from day one, no hardcoded Danish in JSX." Every file in `src/app/` violates this. Spec §10 says GA4; `build-vs-buy/marketing.md` says Plausible. Spec §15 says Listmonk; `build-vs-buy/marketing.md` says Buttondown. Spec §10 defers hosting; no Vercel/Caddy decision exists. These are three **documentation conflicts** that block engineering; resolve them in writing before any code ships. The `src/config/site.ts` still contains default Next.js placeholder values ("My Site", "mysite.com") — dead config that should be deleted or wired up.

**Build-vs-buy collision with website.** Lasse picked Mac Mini + self-hosted for Ops, Paperclip, Caddy, Postgres. That ethos (self-host, save money, keep data close) is RIGHT for internal ops but WRONG for a public marketing site whose job is to look fast and be always-on. Resist the temptation to host h3llo.dk on the same Mac Mini "because we already have it." Every hour Lasse's home internet is flaky is an hour of lost leads. Vercel's hobby tier is free — use it.

**Paperclip publishing flow.** The "Paperclip opens PR → Lasse merges → Vercel auto-deploys preview → Lasse approves" loop is the site's content engine. This ONLY works cleanly if (a) the repo is on GitHub (Vercel's best integration), (b) MDX tooling is chosen and stable (#3), and (c) every merged PR triggers a production deploy in <60s. Any friction here kills the content cadence Lasse planned in §14. Decisions #3, #13, #14, #16 together lock this pipeline — they should be sequenced as the first sprint, before any design polish.
