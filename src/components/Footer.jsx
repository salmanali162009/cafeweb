import { ArrowUp, MapPin, Phone } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { BRAND_INFO, NAV_LINKS } from '../data/brand';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import './Footer.css';

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    scrollTo(href, { offset: href === '#hero' ? 0 : -74 });
  };

  return (
    <footer className="cy-footer" aria-label="Site footer">
      <div className="cy-container">
        <div className="cy-footer__top">
          {/* Brand Column */}
          <div className="cy-footer__brand-col">
            <div className="cy-footer__logo-row">
              <svg
                width="30"
                height="30"
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
              >
                <rect x="4" y="4" width="56" height="56" stroke="#B77A4A" strokeWidth="2" />
                <path
                  d="M41.5 21.5C39.2 18.7 35.8 17 32 17C24.8 17 19 23.7 19 32C19 40.3 24.8 47 32 47C35.9 47 39.4 45.1 41.7 42.1"
                  stroke="#F3EFE7"
                  strokeWidth="3.5"
                  strokeLinecap="square"
                />
                <rect x="38" y="30.5" width="9" height="3" fill="#B77A4A" />
              </svg>
              <div>
                <p className="cy-footer__wordmark">{BRAND_INFO.name}</p>
                <p className="cy-footer__district">{BRAND_INFO.district}</p>
              </div>
            </div>

            <p className="cy-body cy-footer__statement">
              {BRAND_INFO.hero.subheadline}
            </p>

            <div className="cy-footer__disclosure">
              <span className="cy-tag">{BRAND_INFO.demoDisclosure.shortNotice}</span>
              <p>{BRAND_INFO.demoDisclosure.fullNotice}</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="cy-footer__col">
            <h3 className="cy-footer__heading">Explore</h3>
            <ul className="cy-footer__list">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="cy-footer__link"
                    onClick={(e) => handleLinkClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#atmosphere"
                  className="cy-footer__link"
                  onClick={(e) => handleLinkClick(e, '#atmosphere')}
                >
                  Atmosphere
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="cy-footer__col">
            <h3 className="cy-footer__heading">Location &amp; Contact</h3>
            <div className="cy-footer__contact-list">
              <div className="cy-footer__contact-item">
                <MapPin size={15} className="cy-footer__icon" aria-hidden="true" />
                <a
                  href={BRAND_INFO.location.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {BRAND_INFO.location.fullAddress}
                </a>
              </div>
              <div className="cy-footer__contact-item">
                <Phone size={15} className="cy-footer__icon" aria-hidden="true" />
                <a href={BRAND_INFO.location.phoneHref}>
                  {BRAND_INFO.location.phoneDisplay}
                </a>
              </div>
              <div className="cy-footer__contact-item">
                <InstagramIcon size={15} className="cy-footer__icon" />
                <a
                  href={BRAND_INFO.location.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {BRAND_INFO.location.instagramHandle}
                </a>
              </div>
              <p className="cy-footer__hours-note">
                {BRAND_INFO.location.hoursListed} ({BRAND_INFO.location.hoursNote})
              </p>
            </div>
          </div>
        </div>

        <div className="cy-footer__bottom">
          <p className="cy-footer__copy">
            &copy; {new Date().getFullYear()} {BRAND_INFO.demoDisclosure.agency}. Independent
            UI/UX Concept Demo referencing {BRAND_INFO.name} (Al Barsha, Dubai).
          </p>

          <button
            type="button"
            className="cy-btn cy-btn--ghost cy-footer__top-btn"
            onClick={() => scrollTo(0, { offset: 0, duration: 1.4 })}
            aria-label="Scroll back to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={15} className="cy-btn__icon cy-btn__icon--up" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
