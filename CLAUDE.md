# H3LLO Website — Claude Code Instructions

## What this is

Planning repo for **h3llo.dk** — the marketing website for H3LLO, a Danish AI-native software company. Contains all locked decisions, design system, and specs needed to build the site. No source code yet — this is the reference material.

## Website success criteria

Every design, copy, and component decision must serve at least one of these three goals:

1. **Differentiation**: Visitors must understand that H3LLO is something new and different from traditional software houses. We are faster, better, AND cheaper at the same time — because we are AI-native. Our custom-built AI makes this possible.
2. **Understanding**: They must understand what we can do for them and how we solve their specific problems.
3. **Lead generation**: The site must generate leads and ultimately increase H3LLO's revenue. Primary conversion: "Book et møde". Secondary: `/analyse` form.

If a component or section doesn't serve at least one of these, it doesn't belong.

## Tech stack (locked)

- Next.js 16 App Router + TypeScript
- Tailwind v4 + shadcn/ui
- next-intl v3 (Danish root `/`, English `/en/`)
- Vercel hosting
- GA4 cookieless mode (no cookie banner)
- Sentry error tracking
- Cal.com for booking embeds
- Resend for transactional email
- MDX for blog posts

## Design system rules (read `design-system/` for full tokens)

- **Monochrome**: black `#0A0A0A` + white `#FFFFFF` surfaces only. No mid-grays as backgrounds.
- **One accent**: Tangerine `#F97316`. Max 3 uses per screen: (1) phase-indicator/slash/progress, (2) focus ring, (3) hero emphasis `<em>` word.
- **CTA is NOT accent**: Primary CTA = black fill on light, white fill on dark. Never Tangerine at rest.
- **Fonts**: Instrument Sans (primary, self-hosted woff2) + JetBrains Mono (mono/eyebrows). No serif.
- **No emoji, no exclamation marks, no stock photos, no illustrations, no AI-hype graphics.**

## Copy rules

- Danish-first (`da-DK`). All UI strings through i18n from day 1.
- "Vi" (we) — always plural. "Du/dit" — always informal.
- Sentence case everywhere except mono eyebrows (ALL-CAPS with wide tracking).
- Numbers over adjectives: "9 dages levering" beats "hurtig levering".
- Customer language, not tech-stack: "lagerstyring" beats "event-sourced .NET 10".

## Key file locations

| What | Where |
|------|-------|
| Full website spec | `docs/WEBSITE-SPEC.md` |
| 27 locked decisions | `docs/decisions-locked/` |
| Open decisions | `docs/decisions-open/` |
| CSS tokens + type | `design-system/colors_and_type.css` |
| UI kit CSS | `design-system/ui_kits/website/kit.css` |
| Reference JSX components | `design-system/ui_kits/website/*.jsx` |
| Design preview cards | `design-system/preview/*.html` |
| Fonts (Instrument Sans) | `design-system/fonts/` |
| Component inventory | `COMPONENTS.md` |
| Color-board prototype | `reference/color-board.html` |

## Pages in scope for launch

`/` (home), `/services` + 10 service pages, `/cases` + case detail pages, `/om` (about), `/kontakt` (contact), `/analyse` (lead-gen form)

Post-launch: `/blog`, `/quiz`, `/mvps`, `/faq`

## NEVER

- Tangerine on body links, icons, stat numbers, borders, or as background wash
- Instrument Serif (dropped)
- Stock photos, illustrations, AI-hype graphics, robots, neon
- "Innovative løsninger", "cutting-edge", "game-changer", "skalerbar"
- Implied partnerships ("Partners: AO Johansen") — only factual framing
- Hardcoded Danish strings in JSX — always use i18n keys
