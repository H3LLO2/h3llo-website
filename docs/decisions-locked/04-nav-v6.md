# Locked: Nav-bar — V6 · Transparent blur + scroll-condense

**Låst:** 2026-04-21
**Source:** `color-board.html` nav-variant V6 (HTML ~linje 4640-4713, CSS ~linje 2476-2625)
**Pattern:** Semi-transparent dark header over hero, `backdrop-filter: blur(18px)`. Kondenserer ved scroll: padding shrinks, wordmark krymper, phase-word fades, bg bliver mere opak. Dropdown overlays hero med sin egen blur.

## Karakter

- Dark-first (light mode findes som override men default er dark)
- Headeren **sidder over** hero-indholdet, fader det ikke nedad
- Scroll-state trigger: efter ~80-120px scroll anvendes `[data-scrolled="true"]` til at kondensere
- Dropdown-mega er absolut positioneret (overlays hero, skubber ikke indhold ned)

## HTML-skelet (simplified, fra color-board.html linje 4660-4712)

```html
<article class="nav-variant v6 dark" data-nv="v6" data-open="false" data-scrolled="false">
  <div class="nv-v6-stage">
    <!-- HEADER -->
    <div class="nv-v6-header">
      <div class="nv-left">
        <span class="nv-mark">H3LLO</span>
        <span class="nv-phase sep">Software</span>
      </div>
      <nav class="nv-center">
        <span class="nv-link has-menu">Services</span>
        <span class="nv-link">Cases</span>
        <span class="nv-link">Om</span>
      </nav>
      <div class="nv-right">
        <span class="nv-cta-ghost">Få en analyse</span>
        <span class="nv-cta">Book et møde</span>
      </div>
    </div>

    <!-- MEGA-MENU DROPDOWN (overlays hero) -->
    <div class="nv-v6-dropdown">
      <div class="nv-v6-mega">
        <div class="col">
          <div class="nv-mega-label">Primære</div>
          <a>Custom Software</a>
          <a>AI Agenter</a>
          <a>Apps</a>
          <a>Automatisering</a>
          <a>Care</a>
        </div>
        <div class="col">
          <div class="nv-mega-label">Sekundære</div>
          <a>Prototyping</a>
          <a>AI Implementering</a>
          <a>Factory</a>
          <a>Dashboards &amp; BI</a>
          <a>AI Training</a>
        </div>
        <div class="col">
          <div class="nv-mega-label">Brand</div>
          <div class="nv-v6-brand-card">
            <div class="nv-ph-eyebrow">H3LLO · Agentic AI</div>
            <div class="nv-ph-title">Software der arbejder for sig selv.</div>
            <div class="nv-ph-result">→ Se alle cases</div>
          </div>
        </div>
      </div>
    </div>

    <!-- HERO-INDHOLD (lever under headeren) -->
    <div class="nv-v6-body">
      <h3>Vi bygger <em>custom software</em> der holder i produktion — på 3 uger.</h3>
      <p>…</p>
    </div>
  </div>
</article>
```

## CSS (fra color-board.html linje 2502-2625)

### Stage + radial-glow baggrund
```css
.nv-v6-stage {
  position: relative;
  min-height: 420px;
  background:
    radial-gradient(ellipse at 70% 0%,
      color-mix(in oklab, var(--accent) 22%, transparent) 0%, transparent 55%),
    radial-gradient(ellipse at 10% 80%,
      rgba(90, 90, 180, 0.15) 0%, transparent 55%),
    #0a0a10;
}
```

### Header — rest state
```css
.nv-v6-header {
  position: absolute;
  top: 0; left: 0; right: 0;
  padding: 22px 32px;
  background: rgba(10, 10, 16, 0.55);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: padding 0.3s ease, background 0.3s ease;
  z-index: 3;
}

.nv-v6-header .nv-mark  { color: #fafafa; font-size: 19px; }
.nv-v6-header .nv-phase {
  color: rgba(250,250,250,0.55); font-size: 14px;
  opacity: 1; max-width: 200px;
  overflow: hidden; white-space: nowrap;
  transition: opacity 0.3s ease, max-width 0.3s ease;
}
.nv-v6-header .nv-link  { color: rgba(250,250,250,0.85); }
```

### Header — condensed (when scrolled)
```css
.nav-variant.v6[data-scrolled="true"] .nv-v6-header {
  padding: 12px 32px;
  background: rgba(10, 10, 16, 0.85);
}
.nav-variant.v6[data-scrolled="true"] .nv-v6-header .nv-mark  { font-size: 16px; }
.nav-variant.v6[data-scrolled="true"] .nv-v6-header .nv-phase { opacity: 0; max-width: 0; margin: 0; }
```

### Dropdown — absolute, under header, overlays hero
```css
.nv-v6-dropdown {
  display: none;
  position: absolute;
  top: 68px;
  left: 32px; right: 32px;
  background: rgba(14, 14, 22, 0.85);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 12px;
  padding: 28px;
  z-index: 4;
  color: #fafafa;
}
.nav-variant.v6[data-open="true"] .nv-v6-dropdown { display: block; }

.nv-v6-mega {
  display: grid;
  grid-template-columns: 1fr 1fr 1.1fr;
  gap: 28px;
}
```

### Brand-card (iridescent highlight i 3. kolonne)
```css
.nv-v6-brand-card {
  position: relative;
  border-radius: 0.5rem;
  min-height: 190px;
  padding: 18px;
  overflow: hidden;
  background: conic-gradient(from 220deg at 30% 30%,
    color-mix(in oklab, var(--accent) 90%, #ff00aa) 0deg,
    color-mix(in oklab, var(--accent) 50%, #6f00ff) 90deg,
    color-mix(in oklab, #00d4ff 70%, var(--accent)) 200deg,
    color-mix(in oklab, var(--accent) 80%, #ff4400) 360deg);
}
```

## JavaScript — scroll-state toggle

Headeren reagerer på scroll. I color-board er det en manuel toggle (`data-scrolled="true"`), men i produktion:

```ts
// Simplified — put inside a client component wrapping the header
useEffect(() => {
  const onScroll = () => {
    document.querySelector('.nav-variant.v6')
      ?.setAttribute('data-scrolled', window.scrollY > 80 ? 'true' : 'false');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  return () => window.removeEventListener('scroll', onScroll);
}, []);
```

Dropdown-toggle via `data-open="true"` — styres af Services-link click/hover + focus management.

## Light-mode override (hvis besluttet)

`.nav-variant.v6:not(.dark)` — full CSS i `color-board.html` linje 2660-2690. Kort: hvid bg, semi-transparent white blur, accent radial-glow reduceret til 14%, dark text.

## Kilde

- HTML (inkl. controls til picker — fjernes i produktion): `color-board.html` linje 4640-4713
- CSS dark: ~linje 2476-2625
- CSS light override: ~linje 2658-2690
- Live: https://h3llo-v2.vercel.app/color-board.html#nav-variants

## Hvad blev fravalgt

V1 (Classic + Case hero-cards), V2 (Full-width case grid), V3 (Asymmetric product-preview), V4 (Editorial magazine), V5 (Floating pill), V7 (Centered-nav + icon-mega). V6 vandt fordi den (a) integrerer seamlessly med scroll-demo pattern (se `05-scroll-pattern.md`), (b) bruger transparent-blur der signalerer "tech-leader" uden at kræve et logo-mark, (c) har den mest sofistikerede motion-karakter via scroll-condense.

## Next-steps før implementation

- Konkrete timing-tokens (se design-system audit #5): condense-animation = `--dur-base 320ms --ease-in-out`
- Slash-color decision (accent vs muted) — se `02-wordmark-slash.md`
- Mobile hamburger-behavior (design-system audit #10) — V6 dropdown er designet til desktop, mobile skal collapse til sheet/drawer
- Phase-ord rotation timing på forsiden (se `05-scroll-pattern.md`)
- Focus-management på dropdown (tab-trap, ESC-close, click-outside)
