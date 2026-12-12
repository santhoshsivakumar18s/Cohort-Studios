import { APPROACH_PILLARS } from '../data/siteContent';

export function Approach() {
  return (
    <section className="approach" id="approach">
      <div className="container">
        <p className="eyebrow approach__eyebrow"> Our approach</p>
        <h2 className="approach__heading">
          Good work starts with the right question.
        </h2>

        <ul className="pillars-grid">
          {APPROACH_PILLARS.map((pillar) => (
            <li key={pillar.title} className="pillar">
              <h3 className="pillar__title">{pillar.title}</h3>
              <p className="pillar__desc">{pillar.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
