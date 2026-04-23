// Header.jsx — H3LLO nav V6 (transparent dark + scroll-condense + mega-menu)
// Spec: design-system-handoff/04-nav-v6.md

const Header = ({ phase = "Software", onNav, route }) => {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`h3-nav ${scrolled ? "condensed" : ""} ${menuOpen ? "open" : ""}`}
      data-screen-label="Header"
    >
      <div className="h3-nav-inner">
        <a className="h3-nav-left" href="#/" onClick={(e)=>{e.preventDefault();onNav("/");}}>
          <span className="h3-mark">H3LLO</span>
          <span className="h3-sep">/</span>
          <span className="h3-phase">{phase}</span>
        </a>

        <nav className="h3-nav-center">
          <button
            className={`h3-link has-menu ${menuOpen ? "active" : ""}`}
            onMouseEnter={() => setMenuOpen(true)}
            onClick={() => onNav("/services")}
          >
            Services
          </button>
          <button className="h3-link" onClick={() => onNav("/cases/drs-buffer")}>Cases</button>
          <button className="h3-link" onClick={() => onNav("/om")}>Om</button>
        </nav>

        <div className="h3-nav-right">
          <button className="h3-cta-ghost" onClick={() => onNav("/kontakt")}>Få en analyse</button>
          <button className="h3-cta" onClick={() => onNav("/kontakt")}>Book et møde</button>
        </div>
      </div>

      {menuOpen && (
        <div className="h3-mega" onMouseLeave={() => setMenuOpen(false)}>
          <div className="h3-mega-grid">
            <div className="h3-mega-col">
              <div className="h3-mega-label">Primære</div>
              {["Custom Software","AI Agenter","Apps","Automatisering","Care"].map(s => (
                <a key={s} onClick={()=>{setMenuOpen(false);onNav("/services");}}>{s}</a>
              ))}
            </div>
            <div className="h3-mega-col">
              <div className="h3-mega-label">Sekundære</div>
              {["Prototyping","AI Implementering","Factory","Dashboards & BI","AI Training"].map(s => (
                <a key={s} onClick={()=>{setMenuOpen(false);onNav("/services");}}>
                  {s}{s==="Factory" && <span className="h3-soon"> · Coming soon</span>}
                </a>
              ))}
            </div>
            <div className="h3-mega-col">
              <div className="h3-mega-label">Brand</div>
              <div className="h3-mega-brandcard">
                <div className="h3-eyebrow">H3LLO · Agentic AI</div>
                <div className="h3-brandcard-title">Software der arbejder for sig selv.</div>
                <div className="h3-brandcard-arrow">→ Se alle cases</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

window.Header = Header;
