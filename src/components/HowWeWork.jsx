import { PROCESS_STAGES } from '../data/siteContent';

export function HowWeWork() {
  return (
    <section className="section-lavender how-we-work" id="how-we-work">
      <div className="container">
        <p className="eyebrow how-we-work__eyebrow"> How we work</p>
        <h2 className="how-we-work__heading">
          From first call to first customers in five clear stages.
        </h2>

        <ol className="stages-grid">
          {PROCESS_STAGES.map((stage) => (
            <li key={stage.number} className="stage-card">
              <span className="stage-card__num">{stage.number}</span>
              <h3 className="stage-card__title">{stage.title}</h3>
              <p className="stage-card__desc">{stage.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
