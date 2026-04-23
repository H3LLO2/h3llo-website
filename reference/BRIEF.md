# H3LLO Design System Brief

H3LLO (h3llo.dk) is a Danish AI-native software company. One person: Lasse Koertsen. We build custom software, AI agents, and apps for business leaders (CEOs/directors) at 30-200 person Danish companies in non-tech sectors (logistics, production, media, service).

## What this folder contains

- `color-board.html` — our design exploration scratchpad. Open it in a browser. It contains ALL variants we tested (26 accent colors, 10 wordmark treatments, 8 header mocks, 7 nav variants, 6 scroll demos). The CHOSEN ones are documented in the .md files below.
- `01-accent-tangerine.md` — Accent color: Tangerine #F97316. Includes tint ramp, contrast values, usage rules, CSS tokens.
- `02-wordmark-slash.md` — Wordmark: `H3LLO / Software` with slash separator. CSS for light/dark. Phase-word rotation behavior.
- `03-header-a1-bold.md` — Header typography: bold wordmark + muted phase-word inline. Size tokens for rest and condensed states.
- `04-nav-v6.md` — Nav bar: semi-transparent dark, backdrop-blur, scroll-condense. Full CSS for header, dropdown mega-menu, brand-card. HTML skeleton.
- `05-scroll-pattern.md` — Homepage scroll: 3 phases (Audit/Software/Agentic AI), phase-markers in accent, side-indicator, progress bar, reveal-on-scroll animation.
- `06-aesthetic-monochrome.md` — Master aesthetic: monochrome (black/white), typography-driven, minimal. Reference brands: OpenAI, Anthropic, Vercel. Brand-feel priority: Professional > Future-oriented > Ambitious > Accessible. NEVER list included.
- `09-services-taxonomy.md` — 5 primary + 5 secondary services. Drives mega-menu structure.
- `26-logo-rendering-policy.md` — Client logos (AO Johansen, Jyllands-Posten) rendered monochrome, subtle, factual framing.
- `fonts/` — Instrument Sans woff2 files (400, 500, 600, 700 normal + 400, 700 italic).

## Tech stack (for context)

Next.js 16 App Router, Tailwind v4, shadcn/ui, TypeScript, Vercel hosting.

## Core design rules (summary)

- **Colors:** Black #000 / White #FFF base. Single accent: Tangerine #F97316. No secondary colors. No gradients except the nav brand-card's iridescent conic-gradient.
- **Typography:** Instrument Sans. Bold 700 for display/headlines, 400 for body. Fluid sizes via clamp(). Typography IS the hero element — no hero images/illustrations.
- **Surfaces:** Dark (#0a0a0a) and light (#ffffff) sections alternate. No gray mid-tones as section backgrounds.
- **Imagery:** B&W team photos only. Desaturated case screenshots. No stock photos, no illustrations, no AI-hype graphics.
- **Nav:** Dark semi-transparent header with backdrop-blur(18px). Condenses on scroll. Mega-menu overlays content.
- **CTA:** Primary "Book et mede" = Tangerine pill with dark text. Secondary "Fa en analyse" = ghost/text link.
- **Motion:** Reveal-on-scroll (opacity 0 + translateY 18px -> visible). Scroll-condense on header (320ms ease). Phase-word crossfade (300ms).
- **Wordmark:** Pure typographic — `H3LLO / [phase]`. No logo mark/icon exists. The slash and phase-word are part of the identity.

## Pages to design for

Home (forside), Services, Cases, Case detail, About (Om), Contact (Kontakt), /analyse (lead-gen form), Blog (post-launch), /quiz (post-launch).

## What NOT to design

- No cookie banners (GA4 cookieless mode)
- No chatbot widgets
- No pricing page at launch
- No MVPs page at launch
