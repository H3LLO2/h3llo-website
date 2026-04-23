// Hero.jsx — positioning line + display headline + CTA row

const Hero = ({ onNav }) => (
  <section className="h3-hero" data-screen-label="Home · Hero">
    <div className="h3-container">
      <div className="h3-hero-eyebrow">POSITIONING LINE · H3LLO</div>
      <h1 className="h3-hero-headline">
        Vi bygger <em>custom software</em> der holder i produktion — på 3 uger.
      </h1>
      <p className="h3-hero-sub">
        Skræddersyede systemer, AI-agenter og apps for direktører i danske virksomheder på 30–200 ansatte. Leveret i dage, ikke måneder.
      </p>
      <div className="h3-hero-cta-row">
        <button className="h3-cta-primary" onClick={()=>onNav("/kontakt")}>Book et møde</button>
        <button className="h3-cta-ghost-lg" onClick={()=>onNav("/services")}>Se services →</button>
      </div>
    </div>
  </section>
);

window.Hero = Hero;
