import { CONTACT_DETAILS, SERVICES } from '../data/siteContent';
import { BrandWordmark } from './BrandWordmark';

export function Footer({ onSelectService }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div>
            <a href="#top" aria-label="Cohort Studios home">
              <BrandWordmark />
            </a>
            <p className="site-footer__brand-desc">
              Websites, apps and marketing that help businesses get found and get
              chosen.
            </p>
          </div>

          <div>
            <h2 className="site-footer__col-title">Services</h2>
            <ul className="site-footer__list">
              {SERVICES.map((service) => (
                <li key={service.number}>
                  <button
                    type="button"
                    className="site-footer__link"
                    onClick={() => onSelectService(service.enquiryOption)}
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="site-footer__col-title">Get in touch</h2>
            <ul className="site-footer__list">
              {CONTACT_DETAILS.map((item) => (
                <li key={item.label}>
                  <a className="site-footer__link" href={item.href}>
                    {item.label}: {item.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="site-footer__divider" />

        <div className="site-footer__bottom">
          <span>© 2026 Cohort Studios</span>
          <span>Web, product &amp; growth studio</span>
        </div>
      </div>
    </footer>
  );
}
