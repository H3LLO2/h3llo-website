// PhaseMarker.jsx — large Tangerine phase-label divider

const PhaseMarker = ({ index, total = 3, label, body }) => (
  <section className="h3-phase-marker" data-phase={label}>
    <div className="h3-container">
      <div className="h3-phase-num">FASE {String(index).padStart(2,"0")} / {String(total).padStart(2,"0")}</div>
      <div className="h3-phase-label">{label}</div>
      {body && <p className="h3-phase-body">{body}</p>}
    </div>
  </section>
);

window.PhaseMarker = PhaseMarker;
