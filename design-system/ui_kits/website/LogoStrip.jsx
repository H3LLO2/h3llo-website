// LogoStrip.jsx — client-logo reference row, factual framing per 26-logo-rendering-policy.md

const LogoStrip = () => (
  <section className="h3-logostrip" data-screen-label="Logo strip">
    <div className="h3-container">
      <p className="h3-logo-intro">Produkter vi bygger bliver brugt af teams hos</p>
      <div className="h3-logos">
        <span className="h3-client-logo">AO&nbsp;Johansen</span>
        <span className="h3-client-logo">Jyllands-Posten</span>
        <span className="h3-client-logo">Danrobotics</span>
      </div>
    </div>
  </section>
);

window.LogoStrip = LogoStrip;
