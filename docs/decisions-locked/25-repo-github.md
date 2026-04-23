# Locked: Website-repo på GitHub

**Låst:** 2026-04-22 (Lasse afgjort — Conflict D resolved)
**Source:** Lasse-beslutning + faktuel observation

## Beslutning

**Website-repo lever på GitHub.** (Lasse bekræfter: "jeg tror aldrig vi har brugt gitlab til det her".)

- Bruger Vercel's native GitHub-integration til preview deploys + production
- Minimal CI: lint + typecheck + build på PRs
- Paperclip Content Writer åbner PRs via GitHub App med scoped write access

## Overrider disse tidligere udsagn

- `ACTIONPLAN.md 5.1.6` lister GitLab som kode-hosting → **outdated** for website-repoet specifikt (Ops/Care/client-projekter kan stadig være på GitLab)
- `MASTER-INDEX.md` GitLab-reference → **outdated** for website-repoet

**Note:** Intern adskillelse er fin — Ops + Paperclip + client-repos på GitLab, website på GitHub. To platforms at vedligeholde, men konsistent med hvor koden faktisk allerede er.

## Branch-strategi

- `main` = production (auto-deploy til h3llo.dk via Vercel)
- Feature branches = `preview-*` auto-deploys på Vercel URLs
- Paperclip-branches = `paperclip/blog-YYYYMMDD-slug` eller `paperclip/case-[klient]`

## Relateret til

- `decisions-open/03-tech-infra.md #14` → RESOLVES (GitHub valgt)
- `decisions-open/03-tech-infra.md #16` → Paperclip publishing flow (GitHub App-based)
- `24-analytics-ga4-cookieless.md` — begge beslutninger afgjort samme dag
