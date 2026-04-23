// CaseCard.jsx — monochrome case card

const CaseCard = ({ tag, title, body, onClick }) => (
  <article className="h3-case-card" onClick={onClick} tabIndex={0}>
    <div>
      <div className="h3-case-tag">{tag}</div>
      <h3 className="h3-case-title">{title}</h3>
      <p className="h3-case-body">{body}</p>
    </div>
    <div className="h3-case-arrow">Læs case →</div>
  </article>
);

window.CaseCard = CaseCard;
