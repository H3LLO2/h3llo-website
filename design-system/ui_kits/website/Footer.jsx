// Footer.jsx — minimal, typography-only

const Footer = ({ onNav }) => (
  <footer className="h3-footer" data-screen-label="Footer">
    <div className="h3-container h3-footer-grid">
      <div>
        <div className="h3-footer-mark">H3LLO <span className="h3-sep">/</span> <span className="h3-phase">Software</span></div>
        <p className="h3-footer-line">Danmarks AI-native softwarehus. Custom software, AI agenter, apps.</p>
      </div>
      <div>
        <div className="h3-footer-label">Services</div>
        {["Custom Software","AI Agenter","Apps","Automatisering","Care"].map(s => (
          <a key={s} onClick={()=>onNav("/services")}>{s}</a>
        ))}
      </div>
      <div>
        <div className="h3-footer-label">Firma</div>
        <a onClick={()=>onNav("/cases/drs-buffer")}>Cases</a>
        <a onClick={()=>onNav("/om")}>Om</a>
        <a onClick={()=>onNav("/kontakt")}>Kontakt</a>
      </div>
      <div>
        <div className="h3-footer-label">Kontakt</div>
        <a href="mailto:lasse@h3llo.dk">lasse@h3llo.dk</a>
        <a>København, DK</a>
      </div>
    </div>
    <div className="h3-footer-bottom h3-container">
      <span>© 2026 H3LLO ApS</span>
      <span>CVR · 00000000</span>
    </div>
  </footer>
);

window.Footer = Footer;
