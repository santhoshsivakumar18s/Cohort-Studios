import { HeroTechVisual } from './HeroTechVisual';

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="eyebrow hero__eyebrow"> Web, product &amp; growth studio</p>
          <h1 className="hero__title" id="main-heading" tabIndex={-1}>
            Websites and apps that turn attention into{' '}
            <span className="hero__title-accent">customers.</span>
          </h1>
          <p className="hero__subtitle">
            Cohort Studios designs, builds and markets landing pages, portfolios,
            online stores and web applications, so your business is easy to find,
            easy to trust and easy to buy from.
          </p>
          <div className="hero__actions">
            <a className="btn btn--lime btn--hero" href="#contact">
              Contact us
            </a>
            <a className="btn btn--outline-lavender btn--hero" href="#services">
              Explore services
            </a>
          </div>
        </div>

        <HeroTechVisual />
      </div>
    </section>
  );
}
