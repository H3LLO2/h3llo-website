# H3LLO Website

Planning and design system repo for **h3llo.dk** — the marketing website for H3LLO, Denmark's AI-native software company.

## Status

Pre-build. All decisions locked, design system verified. Ready for wireframing and implementation.

## Repo structure

```
CLAUDE.md                    # Instructions for Claude Code
COMPONENTS.md                # Exhaustive component inventory (every section of every page)
docs/
  WEBSITE-SPEC.md            # Full website specification
  decisions-locked/          # 27 locked design + business decisions
  decisions-open/            # Remaining open items (mostly resolved)
design-system/
  README.md                  # Design system documentation
  SKILL.md                   # Agent skill entrypoint
  colors_and_type.css        # CSS tokens, type scale, animations
  fonts/                     # Instrument Sans woff2 (self-hosted)
  preview/                   # 21 HTML preview cards (color, type, components)
  ui_kits/website/           # Reference JSX + CSS for marketing site
  chats/                     # Claude Design conversation transcript
  assets/                    # Legacy logo PNG + design screenshot
reference/
  BRIEF.md                   # Master design brief
  color-board.html           # 5,700-line interactive prototype/scratchpad
  designvalg-final.png       # Visual summary of design direction
```

## Tech stack

Next.js 16 App Router · TypeScript · Tailwind v4 · shadcn/ui · next-intl v3 · Vercel · GA4 · Sentry · Cal.com · Resend

## Pages (launch)

| Route | Purpose |
|-------|---------|
| `/` | Home — 3-phase scroll (Audit → Software → Agentic AI), hero, social proof, CTA |
| `/services` | Services overview — 5 primary + 5 secondary |
| `/services/[slug]` | Individual service pages (×10) |
| `/cases` | Case portfolio — top 4 featured + categorized grid |
| `/cases/[slug]` | Case detail — stats, challenge, solution, result |
| `/om` | About — team, company story |
| `/kontakt` | Contact — Cal.com booking + form |
| `/analyse` | Lead-gen analysis form (7 fields → Paperclip report) |

Post-launch: `/blog`, `/quiz`, `/mvps`, `/faq`
