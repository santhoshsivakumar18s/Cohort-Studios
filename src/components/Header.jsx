import { NAV_LINKS } from '../data/siteContent';
import { BrandWordmark } from './BrandWordmark';

export function Header() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className="site-header">
        <div className="container site-header__inner">
          <a href="#top" aria-label="Cohort Studios home">
            <BrandWordmark />
          </a>

          <nav className="site-nav" aria-label="Primary">
            <ul className="site-nav__list">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a className="site-nav__link" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a className="btn btn--lime" href="#contact">
            Contact us
          </a>
        </div>
      </header>
    </>
  );
}
