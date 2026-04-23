// ServiceGrid.jsx — primary + secondary services per 09-services-taxonomy.md

const PRIMARY = [
  { name: "Custom Software", body: "Skræddersyede systemer bygget præcis til kundens behov. Lagerstyring, vagtplanlægning, dokumenthåndtering. Leveret i dage." },
  { name: "AI Agenter", body: "Autonome AI-systemer der arbejder i virksomheden. Ikke chatbots — agenter der udfører opgaver." },
  { name: "Apps", body: "iOS, Android, cross-platform. Fra idé til App Store. Poleret UI/UX, produktionsklar kvalitet." },
  { name: "Automatisering", body: "Erstat manuelle processer der koster tid hver dag. Vi finder flaskehalse og bygger systemer der fjerner dem." },
  { name: "Care", body: "Løbende drift, overvågning, opdateringer, videreudvikling. 2-tier abonnement (Pro / Scale)." },
];
const SECONDARY = [
  { name: "Prototyping", body: "Fra idé til klikbar prototype på 10 min." },
  { name: "AI Implementering", body: "Integrér eksisterende AI-modeller i workflows." },
  { name: "Factory", body: "Standardiserede byggeblokke til gentagne scenarier.", soon: true },
  { name: "Dashboards & BI", body: "Tal + visualisering du kan handle på." },
  { name: "AI Training & Workshops", body: "Lær dit team at bruge AI-værktøjer effektivt." },
];

const ServiceGrid = () => (
  <section className="h3-services" data-screen-label="Services">
    <div className="h3-container">
      <div className="h3-eyebrow">SERVICES · 5 PRIMÆRE · 5 SEKUNDÆRE</div>
      <h2 className="h3-section-h2">Ti services. Alt bygget af os.</h2>

      <div className="h3-service-label">Primære</div>
      <div className="h3-service-grid">
        {PRIMARY.map((s,i) => (
          <div key={s.name} className="h3-service-card">
            <div className="h3-service-num">{String(i+1).padStart(2,"0")}</div>
            <h3 className="h3-service-name">{s.name}</h3>
            <p className="h3-service-body">{s.body}</p>
          </div>
        ))}
      </div>

      <div className="h3-service-label" style={{marginTop: 64}}>Sekundære</div>
      <div className="h3-service-grid secondary">
        {SECONDARY.map((s,i) => (
          <div key={s.name} className="h3-service-card">
            <div className="h3-service-num">{String(i+6).padStart(2,"0")}</div>
            <h3 className="h3-service-name">
              {s.name}
              {s.soon && <span className="h3-soon-badge">Coming soon</span>}
            </h3>
            <p className="h3-service-body">{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

window.ServiceGrid = ServiceGrid;
