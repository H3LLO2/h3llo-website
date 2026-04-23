# Component Inventory — h3llo.dk

Every component needed across all pages. Intentionally over-scoped — remove later rather than discover gaps mid-build.

Each component maps to one of the three website goals:
- **D** = Differentiation (vi er noget nyt — AI-native, hurtigere, bedre, billigere)
- **F** = Forståelse (forstå hvad vi gør og hvordan vi løser deres problemer)
- **L** = Lead generation (generer leads → omsætning)

---

## 1. GLOBAL / LAYOUT

### 1.1 RootLayout
Root layout wrapping all pages. Font loading (Instrument Sans self-hosted, JetBrains Mono), i18n provider, metadata defaults, Sentry init, GA4 script.

### 1.2 Header (Nav V6)
Sticky transparent blur header. Scroll-condense: padding 22→12px, wordmark shrinks 19→16px, phase-word fades out. `backdrop-filter: blur(18px)`. [D]

| Sub-component | Description |
|---|---|
| **Wordmark** | `H3LLO / {phase}` — 700 weight mark + muted separator + phase-word. Phase-word rotates on homepage scroll (Audit/Software/Agentic AI), hidden on interior pages. |
| **NavLink** | Individual nav item. 13px, fg-muted → fg on hover. Active state. |
| **NavCTA** | Primary CTA button in header. Black fill, 4px radius. "Book et møde". |
| **NavGhostCTA** | Secondary ghost CTA. Bottom-border style. "Få en analyse". |
| **MegaMenu** | Services dropdown overlay. Absolute positioned, blur bg, 3-column grid, border-radius 12px. |
| **MegaMenuColumn** | Column within mega menu. Mono label + link list. |
| **MegaMenuLink** | Individual service link. 14px, hover → accent color. |
| **SoonBadge** | "Coming soon" mono badge next to Factory link. |
| **BrandCard** | Iridescent conic-gradient card in mega-menu 3rd column. "Software der arbejder for sig selv." with arrow link. |
| **MobileMenuTrigger** | Hamburger icon button. Visible below 768px. |
| **MobileMenuSheet** | Slide-in drawer/sheet for mobile nav. Full service list with accordion for sub-items. |
| **MobileNavLink** | Nav link inside mobile sheet. |
| **MobileServiceAccordion** | Expandable primary/secondary service lists in mobile nav. |

### 1.3 Footer [L]
4-column grid: brand column + 3 link columns. Border-top, mono labels, bottom bar with copyright + legal links.

| Sub-component | Description |
|---|---|
| **FooterMark** | Wordmark in footer — `H3LLO / {phase}` + one-liner. |
| **FooterColumn** | Link column with mono label header. |
| **FooterLink** | Individual link, 13px, hover → fg. |
| **FooterBottom** | Copyright bar. Mono 11px. Flex space-between. |
| **FooterCTA** | Inline CTA — "Book et møde" or newsletter signup. |

### 1.4 ScrollProgressBar [D]
1px Tangerine bar at top of page. Width tracks scroll progress (0–100%). Homepage only.

### 1.5 PhaseIndicator (Side Rail) [D]
Fixed right rail showing `01 / 02 / 03`. Active phase gets Tangerine color + border. JetBrains Mono 10px. Homepage only.

### 1.6 SkipToContent
Accessibility skip-link. Hidden until focused. Tangerine focus ring.

### 1.7 SEOHead
Per-page `<title>`, `<meta description>`, Open Graph tags, Twitter Card tags. Uses `generateMetadata()` in Next.js.

### 1.8 PageTransitionWrapper
Optional route-change animation. Fade or slide. Uses `--dur-fast` (200ms).

### 1.9 BackToTop
Scroll-to-top button. Appears after 50vh scroll. Ghost style, monochrome.

---

## 2. SHARED UI PRIMITIVES

### 2.1 Layout

| Component | Description |
|---|---|
| **Container** | 3-tier max-width wrapper. `lg` (1280px, 48px pad), `md` (1024px, 48px pad), `sm` (672px, 24px pad). |
| **Section** | Full-bleed section with surface class. `surface-light` or `surface-dark`. Alternating. |
| **SectionHeader** | Eyebrow + heading + optional subtext pattern. Reusable across all page sections. |
| **Divider** | 1px `var(--border)` horizontal rule. Margin 32px default. |
| **Spacer** | Vertical space utility. Maps to `--space-*` tokens. |

### 2.2 Typography

| Component | Description |
|---|---|
| **DisplayHeadline** | `clamp(48px, 7.5vw, 96px)`, weight 500, `-0.035em` tracking. `<em>` children render in Tangerine. |
| **Eyebrow** | JetBrains Mono, 12px, ALL-CAPS, 0.16em tracking. Optional `.accent` variant (Tangerine). |
| **BodyText** | 15px body with `fg-muted` color. `lg` variant at 17px. |
| **AccentWord** | Inline `<em>` or `<span>` that renders text in Tangerine. Only in display/h1-size context. |
| **MonoText** | JetBrains Mono inline span for numbers, codes, meta labels. |

### 2.3 Buttons & Links

| Component | Description |
|---|---|
| **Button** | Variants: `primary` (black fill), `accent` (Tangerine fill), `ghost` (bottom-border), `inverse` (white fill on dark). All 4px radius, 14px, weight 500. |
| **ArrowLink** | "Se mere →" pattern. Uses actual `→` character, not SVG. fg-dim color, hover → fg. |
| **GhostLink** | Text link with bottom-border. Muted rest, full fg hover. |
| **IconButton** | Icon-only button (hamburger, close, etc). currentColor, no accent. |
| **CTABlock** | Full-width CTA section with headline + primary button + optional ghost alternative. Used at bottom of pages. [L] |

### 2.4 Cards

| Component | Description |
|---|---|
| **Card** | Base card. 1px border, 4px radius, white/black fill, no shadow at rest. Hover: `translateY(-2px)` + `shadow-card`. |
| **CardTag** | Mono tag inside card header. Uppercase, accent or dim color. |
| **CardTitle** | 22px, weight 500, `-0.02em`. Optional `<em>` for accent word. |
| **CardBody** | 13–14px muted body text inside card. |
| **CardArrow** | "Læs case →" bottom element. 12px, dim color. |

### 2.5 Data Display

| Component | Description |
|---|---|
| **StatBlock** | Large number (32px, weight 500) + mono label below. [D] |
| **StatStrip** | Horizontal row of StatBlocks with border-top divider. Flex with 56px gap. [D] |
| **DataTable** | Simple key-value table for case overviews (Branche, Problem, Løsning, Resultat). |

### 2.6 Media

| Component | Description |
|---|---|
| **DuotoneThumbnail** | Image with Tangerine duotone filter (RDR-style). Used on case cards in grids. CSS filter: `grayscale(1)` + Tangerine overlay blend. |
| **MonoPortrait** | B&W portrait photo. `filter: grayscale(1)`. Used on team section. |
| **FullColorImage** | Unfiltered image. Used on case detail pages for screenshots. |
| **ClientLogo** | Grayscale logo. `filter: grayscale(1) brightness(0.8)`. Text fallback if SVG not yet supplied. |
| **ImageGallery** | Grid of screenshots with optional lightbox. For case detail pages. |
| **VideoEmbed** | Hero video embed (supercut of MVPs). Lazy-load, poster frame. |

### 2.7 Feedback & States

| Component | Description |
|---|---|
| **Skeleton** | Loading placeholder with pulse animation. Variants: `line` (12px), `line-sm` (10px, 60% width), `title` (28px, 70% width), `block` (180px full-width). |
| **SkeletonCard** | Full card-shaped skeleton. Compose from Skeleton primitives. |
| **RevealOnScroll** | IntersectionObserver wrapper. `opacity: 0 → 1`, `translateY(18px → 0)`, `--dur-slow` (600ms). Respects `prefers-reduced-motion`. |
| **Toast** | Success/error notification. Appears top-right. Auto-dismiss. For form submissions. |
| **EmptyState** | "Ingen resultater" placeholder for filtered views with no matches. |
| **ErrorBoundary** | Catch rendering errors. Show friendly message. Log to Sentry. |

### 2.8 Navigation Helpers

| Component | Description |
|---|---|
| **Breadcrumb** | Page trail. Mono style, dim color. `Home / Services / Custom Software`. |
| **CategoryFilter** | Horizontal tab/pill row for filtering (cases, blog). Underline-active style. |
| **Pagination** | Page navigation for blog list. Numbered or prev/next. |

---

## 3. FORM PRIMITIVES

All forms share this kit. Used on `/kontakt`, `/analyse`, `/quiz`, newsletter signup.

| Component | Description |
|---|---|
| **FormField** | Wrapper: label (mono 10px, uppercase) + input + error message. Stacked layout. |
| **TextInput** | Single-line text/email/url field. 14px, 1px border, 4px radius. Focus: Tangerine outline (global focus-visible). |
| **TextArea** | Multiline textarea. Same styling as TextInput. `resize: none`, min-height 70px. |
| **Select** | Dropdown/select. Custom-styled to match input borders. For "Antal ansatte" ranges. |
| **Checkbox** | Custom checkbox. 16px box, 1.5px border, checked = black fill + white checkmark. |
| **RadioGroup** | Group of radio buttons with shared name. |
| **RadioButton** | Individual radio option. Custom-styled circle. |
| **ToggleGroup** | Yes / No / Måske toggle buttons (for Excel-question on /analyse). |
| **FormError** | Inline validation error. Red/danger text below field. |
| **FormSection** | Visual grouping of related fields. Optional divider between sections. |
| **GDPRConsent** | Checkbox + consent text + link to privacy policy. Required on all lead forms. |
| **SubmitButton** | Form submit CTA. Primary button style + loading spinner state. |
| **FormSuccess** | Success state after submission. Checkmark + confirmation text. |

---

## 4. HOME PAGE (`/`) [D][F][L]

### 4.1 HeroSection
Full-width hero. Radial Tangerine glow background (10% opacity, ellipse at 80% 0%). Padding 120px top, 90px bottom.

| Sub-component | Description |
|---|---|
| **HeroEyebrow** | Positioning line. Mono 11px, Tangerine, uppercase. E.g. `DANMARKS AI-NATIVE SOFTWAREVIRKSOMHED`. |
| **HeroHeadline** | Display headline. `clamp(42px, 6vw, 72px)`. Max 18ch. `<em>` for one accent word. E.g. "Vi bygger *custom software* der holder i produktion — på 3 uger." |
| **HeroSubtext** | 17px body-lg, fg-muted, max 48ch. |
| **HeroCTARow** | Flex row: primary button ("Book et møde") + ghost link ("Se services →" or "Få en analyse →"). |
| **HeroVideo** | Optional: supercut video of MVPs. Autoplay muted, lazy-load. Below or alongside headline. |

### 4.2 SocialProofSection [D]
Stats strip + client names/logos. Alternating surface (light or dark).

| Sub-component | Description |
|---|---|
| **ProofStatStrip** | Key numbers: "1.000.000+ DKK sparret", "9 dages levering", "59% billigere". |
| **ProofClientRow** | Client name references or logo strip. "AO Johansen · Jyllands-Posten · Danrobotics". |

### 4.3 PositioningSection [D]
"Vi konsulterer ikke. Vi implementerer." Comparison block.

| Sub-component | Description |
|---|---|
| **PositioningHeadline** | Bold statement headline. |
| **ComparisonBlock** | Optional: Traditional vs H3LLO side-by-side. Time, cost, approach columns. |

### 4.4 PhaseMarker [D][F]
Typographic divider between phases. Border-top, bg-alt.

| Sub-component | Description |
|---|---|
| **PhaseNum** | "FASE 01 / 03" — mono 12px, uppercase, 0.2em tracking, dim color. |
| **PhaseLabel** | Phase name in Tangerine. `clamp(48px, 6vw, 80px)`, weight 500, `-0.04em` tracking. |
| **PhaseBody** | Optional description paragraph. 17px, muted, max 40ch. |

### 4.5 AuditPhaseContent [F]
Content block for the Audit phase. What we do in phase 1: understand the problem, map processes, identify opportunities.

| Sub-component | Description |
|---|---|
| **AuditIntro** | Heading + body explaining the audit approach. |
| **AuditStatStrip** | Stats specific to audit (e.g. "10 min til en fungerende prototype"). |
| **AuditCaseReference** | Relevant case link (DanSafety / process mapping). |

### 4.6 SoftwarePhaseContent [F]
Content block for the Software phase. Building the actual product. Speed + quality.

| Sub-component | Description |
|---|---|
| **SoftwareIntro** | Heading + body. |
| **SoftwareCaseGrid** | 2-col grid of relevant case cards (DRS Buffer, JP Vagtplan). |
| **SoftwareStatStrip** | Build speed stats. |

### 4.7 AgenticPhaseContent [F]
Content block for the Agentic AI phase. The AI works for itself. Care + autonomous systems.

| Sub-component | Description |
|---|---|
| **AgenticIntro** | Heading + body. |
| **AgenticCaseReference** | AI agent cases. |
| **AgenticVision** | Forward-looking statement about AI-native operations. |

### 4.8 ServicesPreview [F][L]
Grid preview of the 5 primary services with links to `/services`.

| Sub-component | Description |
|---|---|
| **ServicePreviewCard** | Compact service card: number, name, 1-liner, arrow link. |
| **ServicePreviewGrid** | 3-col (or 5-col) grid of preview cards. |

### 4.9 CaseCardGrid [D][F]
2-column grid showing top case cards on the homepage.

### 4.10 LogoStrip [D]
Client logo row. Mono filter, centered, flex-wrap. "Produkter vi bygger bliver brugt af teams hos ..." intro line.

### 4.11 BottomCTASection [L]
Final CTA block. Dark or light surface. Strong headline + primary button + expectation text ("Vi kommer ud til jer og viser en prototype — uforpligtende").

---

## 5. SERVICES PAGE (`/services`) [F][L]

### 5.1 ServicesPageHero
Page hero. Display headline for services. Eyebrow + heading.

### 5.2 PrimaryServiceSection
Section for the 5 primary services.

| Sub-component | Description |
|---|---|
| **ServiceSectionLabel** | Mono label: "PRIMÆRE SERVICES". Border-bottom. |
| **PrimaryServiceGrid** | 3-column grid with 1px gap borders. Min-height 180px per cell. |

### 5.3 SecondaryServiceSection
Section for the 5 secondary services.

| Sub-component | Description |
|---|---|
| **SecondaryServiceGrid** | 5-column grid (collapses to 2-col on mobile). |

### 5.4 ServiceCard [F]
Individual service in the grid.

| Sub-component | Description |
|---|---|
| **ServiceNum** | "01" — mono accent numbering. |
| **ServiceName** | 20px, weight 500. |
| **ServiceBody** | 13px muted description. |
| **ServiceSoonBadge** | "COMING SOON" badge for Factory. |

### 5.5 ServicesBottomCTA [L]
CTA section below services. "Har du en udfordring? Book et møde."

---

## 6. SERVICE DETAIL (`/services/[slug]`) [F][L]

### 6.1 ServiceDetailHero
Service-specific hero. Name as display headline + short description.

### 6.2 ServiceDescription
2–3 paragraph description of the service. Body-lg, container-sm.

### 6.3 WhatYouGet
Bullet list of deliverables. Clean, minimal list styling.

### 6.4 DeliveryExample [D]
Case-backed proof of delivery speed. "DRS Buffer: 9 dage · 130k DKK · i produktion". StatBlock format.

### 6.5 RelatedCaseCard [D]
Full case card linking to the relevant case study. 

### 6.6 ServiceDetailCTA [L]
Bottom CTA. "Lad os tale om [service-name]. Book et møde."

---

## 7. CASES PAGE (`/cases`) [D][F]

### 7.1 CasesPageHero
Display headline. "Hårde tal fra rigtige virksomheder."

### 7.2 FeaturedCaseGrid
Top 4 cases in large 2-col card layout.

### 7.3 CaseCard [D][F]
Individual case card in grid.

| Sub-component | Description |
|---|---|
| **CaseCardThumbnail** | DuotoneThumbnail of the project. |
| **CaseCardTag** | Category tag. Mono, accent. "CASE · 9 DAGE". |
| **CaseCardTitle** | 22px. "DRS Buffer *for AO Johansen*". `<em>` = accent. |
| **CaseCardBody** | 14px muted. 1-liner about the outcome. |
| **CaseCardStats** | Inline stat: "130k DKK · 9 dage". |
| **CaseCardArrow** | "Læs case →". |

### 7.4 PortfolioSection
Categorized portfolio below featured cases.

| Sub-component | Description |
|---|---|
| **PortfolioCategoryHeader** | Category name. "Enterprise & Industri" / "Apps" / "Værktøjer & Automatisering". |
| **PortfolioGrid** | Denser grid (3-col) with smaller cards. |
| **PortfolioCard** | Compact: thumbnail + title + 1-liner. |

### 7.5 CasesCategoryFilter
Tab/pill filter to switch between "Alle", "Enterprise", "Apps", "Automatisering".

---

## 8. CASE DETAIL (`/cases/[slug]`) [D][F][L]

### 8.1 CaseDetailHero
Case name as display headline. Key stats prominently displayed.

| Sub-component | Description |
|---|---|
| **CaseHeroTitle** | Case name, display size. |
| **CaseHeroClient** | Client name + branche. Eyebrow style. |
| **CaseHeroStats** | StatStrip: DKK, days, percentage. Horizontal. |

### 8.2 CaseOverviewTable
Key-value table: Branche, Problem, Løsning, Resultat. Quick-scan summary at top.

### 8.3 CaseChallenge
"Udfordring" section. What the client struggled with. Container-sm prose.

### 8.4 CaseSolution [F]
"Løsning" section. What H3LLO built. In customer language, not tech-stack.

### 8.5 CaseResult [D]
"Resultat" section. Hard numbers. StatStrip + paragraph.

### 8.6 CaseStory
"Historien" section. Optional narrative/behind-the-scenes. Makes it personal.

### 8.7 CaseScreenshotGallery
Full-color screenshots of the delivered product. Grid layout with optional lightbox.

### 8.8 CaseTestimonial
Optional. Named quote from client contact. Only if we have a real person + real quote.

### 8.9 RelatedCases
"Se også" section. 2–3 related case cards. Based on shared category.

### 8.10 CaseDetailCTA [L]
"Har du en lignende udfordring?" + primary CTA.

---

## 9. ABOUT (`/om`) [D][F]

### 9.1 AboutPageHero
Page hero. "To mennesker med de bedste AI-værktøjer i verden."

### 9.2 TeamSection
Team member cards in grid.

| Sub-component | Description |
|---|---|
| **TeamMemberCard** | MonoPortrait + name + title + 2–3 sentence bio. |
| **TeamMemberName** | Name, weight 500. |
| **TeamMemberTitle** | Role. Mono, dim. |
| **TeamMemberBio** | Short paragraph. Muted body. |

### 9.3 CompanyStory
Brief narrative block. When founded, what we believe, where we're going. Container-sm, body-lg.

### 9.4 ValuesSection
Approach/philosophy. Not a values wall — actionable principles. "Vi konsulterer ikke. Vi implementerer."

### 9.5 AboutCTA [L]
Bottom CTA.

---

## 10. CONTACT (`/kontakt`) [L]

### 10.1 ContactPageHero
"Det koster ingenting at tale med os."

### 10.2 BookingEmbed [L]
Cal.com scheduling widget. Primary conversion path. Prominent placement.

### 10.3 ContactForm [L]
Secondary form: name, email, company, message. Simpler than /analyse.

### 10.4 ContactInfo
Phone, email, address (if office). Visible, not hidden in footer.

### 10.5 ExpectationText
"Vi kommer ud til jer, forstår jeres udfordring, og viser jer en fungerende prototype — uforpligtende."

---

## 11. ANALYSE (`/analyse`) [L]

### 11.1 AnalysePageHero
"Hvilken software mangler din virksomhed?" + subtext explaining what they'll get.

### 11.2 AnalyseForm [L]
7-field form + GDPR consent.

| Sub-component | Description |
|---|---|
| **CompanyNameField** | TextInput — virksomhedsnavn. |
| **WebsiteURLField** | TextInput (url) — website. |
| **ContactPersonField** | TextInput — kontaktperson. |
| **EmailField** | TextInput (email). |
| **TimeSinkField** | TextArea — "Hvad er jeres største daglige tidssluger?" |
| **EmployeeRangeSelect** | Select — "Hvor mange ansatte har I?" Ranges: 1-10, 11-30, 31-50, 51-100, 101-200, 200+. |
| **ExcelToggle** | ToggleGroup (ja/nej/måske) — "Bruger I Excel/manuelle processer til noget der burde være automatiseret?" |
| **GDPRConsentCheckbox** | GDPRConsent component. |

### 11.3 AnalyseSocialProof [D]
"Vi har bygget software for AO Johansen, Jyllands-Posten og 17+ andre virksomheder."

### 11.4 AnalyseExpectation
"Du modtager din analyse inden for 24 timer." Canonical text — do not change without updating email template.

### 11.5 AnalyseThankYouPage
Post-submission confirmation. Checkmark + "Din analyse er på vej" + what to expect + CTA to book meeting.

---

## 12. BLOG (`/blog`) — post-launch [D][L]

### 12.1 BlogPageHero
"Indsigter" or "Blog". Category filter tabs.

### 12.2 BlogCategoryFilter
4 categories: Company/Brand, Custom Software, AI Agents, Apps. Tab pills.

### 12.3 BlogGrid
Card grid of posts. 2-col or 3-col.

### 12.4 BlogCard
Article card: category tag, title, excerpt, date, reading time, optional thumbnail.

### 12.5 BlogPagination
Page nav for longer lists.

### 12.6 BlogPostLayout
Full post page. Container-sm for prose.

| Sub-component | Description |
|---|---|
| **BlogPostHero** | Title (h1), date, category, reading time, author. |
| **BlogPostBody** | MDX content rendered. All standard prose elements + code blocks. |
| **BlogTOC** | Sidebar table of contents. Sticky, auto-generated from headings. |
| **BlogAuthor** | Author card at bottom. MonoPortrait + name + role. |
| **BlogShareLinks** | LinkedIn share button. Maybe Twitter/X. No Facebook. |
| **RelatedPosts** | "Læs også" — 2–3 related post cards. |

---

## 13. QUIZ (`/quiz`) — post-launch [L]

### 13.1 QuizPageHero
Intro page. What this quiz does, what they'll get.

### 13.2 QuizProgress
Step indicator. "Spørgsmål 4 / 15". Progress bar or dot indicator.

### 13.3 QuizQuestion
Individual question display. Question text + answer options.

### 13.4 QuizOptionCard
Selectable answer card. Click to select, visual feedback. Could be text or icon-labeled.

### 13.5 QuizNavigation
Back/Next buttons between questions.

### 13.6 QuizResultPage [L]
Result after completion. Personalized recommendation + CTA to book meeting or request analysis.

---

## 14. MVPs (`/mvps`) — post-launch [D][F]

### 14.1 MVPsPageHero
Browsable portfolio of 40–50 MVPs.

### 14.2 MVPFilterBar
Category/tag filter. Horizontal pills.

### 14.3 MVPGrid
Dense thumbnail grid. 3–4 columns.

### 14.4 MVPCard
Thumbnail + title + 1-liner + optional category tag. Click opens detail.

### 14.5 MVPDetailModal
Overlay or dedicated page with more info: screenshots, description, related case link.

---

## 15. FAQ (`/faq`) — post-launch [F]

### 15.1 FAQPageHero
Simple headline.

### 15.2 FAQSection
Category grouping of questions. E.g. "Om processen", "Om priser", "Om Care".

### 15.3 FAQItem
Expandable accordion. Question as trigger, answer as collapsible content. Smooth open/close animation.

---

## 16. LEGAL & UTILITY

### 16.1 PrivacyPolicyPage
Standard privacy policy. Required for GDPR consent links.

### 16.2 NotFoundPage (404)
Custom 404. On-brand. "Siden findes ikke." + link home.

### 16.3 ErrorPage (500)
Server error page. "Noget gik galt." + retry link.

### 16.4 SitemapXML
Auto-generated sitemap for SEO. All pages, cases, services, blog posts.

### 16.5 RobotsTxt
Standard robots.txt. Allow all, link to sitemap.

---

## 17. i18n INFRASTRUCTURE

### 17.1 LanguageSwitcher
DA/EN toggle. In footer or header. Ghost style.

### 17.2 LocaleProvider
next-intl wrapper. Loads correct message dictionary.

### 17.3 MessageDictionaries
One JSON per locale. Keys nested as `page.block.key`. E.g. `home.hero.headline`.

---

## COMPONENT COUNT SUMMARY

| Category | Count |
|---|---|
| Global / Layout | ~20 |
| Shared UI Primitives | ~35 |
| Form Primitives | ~13 |
| Home page | ~25 |
| Services pages | ~10 |
| Service detail | ~6 |
| Cases page | ~10 |
| Case detail | ~10 |
| About | ~5 |
| Contact | ~5 |
| Analyse | ~7 |
| Blog (post-launch) | ~10 |
| Quiz (post-launch) | ~6 |
| MVPs (post-launch) | ~5 |
| FAQ (post-launch) | ~3 |
| Legal & Utility | ~5 |
| i18n | ~3 |
| **Total** | **~178** |

Launch scope (excluding post-launch): ~146 components.
