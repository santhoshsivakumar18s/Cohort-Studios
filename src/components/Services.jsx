import { SERVICES } from '../data/siteContent';

export function Services({ onSelectService }) {
  return (
    <section className="services" id="services">
      <div className="container">
        <p className="eyebrow services__eyebrow">What we fix</p>
        <h2 className="services__heading">
          Start with the problem.
          <br />
          We’ll handle the build.
        </h2>
        <p className="services__intro">
          Six services, each shaped around a challenge businesses bring us again
          and again. Find yours below.
        </p>

        <ul className="services__grid">
          {SERVICES.map((service) => (
            <li key={service.number} className="service-card">
              <span className="service-card__num">{service.number}</span>
              <h3 className="service-card__quote">{service.quote}</h3>
              <p className="service-card__label">{service.title}</p>
              <p className="service-card__desc">{service.description}</p>
              <button
                type="button"
                className="service-card__cta"
                onClick={() => onSelectService(service.enquiryOption)}
              >
                <span>See how we help</span>
                <span aria-hidden="true">→</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
