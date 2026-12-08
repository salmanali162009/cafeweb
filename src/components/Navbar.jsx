import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND_INFO, NAV_LINKS } from '../data/brand';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import './Navbar.css';

gsap.registerPlugin(ScrollTrigger);

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo, stop, start, prefersReducedMotion } = useSmoothScroll();
  const drawerRef = useRef(null);
  const linksRef = useRef([]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      stop();
    } else {
      start();
    }
  }, [mobileOpen, stop, start]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (!drawerRef.current) return;
    if (prefersReducedMotion) return;

    if (mobileOpen) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          drawerRef.current,
          { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.9 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
          },
        );
        gsap.fromTo(
          linksRef.current.filter(Boolean),
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.06,
            delay: 0.15,
            ease: 'power3.out',
          },
        );
      }, drawerRef);
      return () => ctx.revert();
    }
    return undefined;
  }, [mobileOpen, prefersReducedMotion]);

  const handleNavClick = (event, href) => {
    event.preventDefault();
    if (mobileOpen) {
      setMobileOpen(false);
    }
    scrollTo(href, { offset: href === '#hero' ? 0 : -74 });
  };

  return (
    <>
      <header className={`cy-nav ${isScrolled ? 'cy-nav--scrolled' : ''}`}>
        <div className="cy-container cy-nav__inner">
          {/* Brand Wordmark */}
          <a
            href="#hero"
            className="cy-nav__brand"
            aria-label="COALYARD — Return to top"
            onClick={(e) => handleNavClick(e, '#hero')}
          >
            <svg
              className="cy-nav__mark"
              width="28"
              height="28"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="4"
                y="4"
                width="56"
                height="56"
                stroke="#B77A4A"
                strokeWidth="2"
              />
              <path
                d="M41.5 21.5C39.2 18.7 35.8 17 32 17C24.8 17 19 23.7 19 32C19 40.3 24.8 47 32 47C35.9 47 39.4 45.1 41.7 42.1"
                stroke="#F3EFE7"
                strokeWidth="3.5"
                strokeLinecap="square"
              />
              <rect x="38" y="30.5" width="9" height="3" fill="#B77A4A" />
            </svg>
            <span className="cy-nav__wordmark-group">
              <span className="cy-nav__wordmark">{BRAND_INFO.name}</span>
              <span className="cy-nav__submark">AL BARSHA · DUBAI</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="cy-nav__links" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="cy-nav__link"
                onClick={(e) => handleNavClick(e, item.href)}
              >
                <span className="cy-nav__link-text">{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="cy-nav__actions">
            <a
              href="#menu"
              className="cy-btn cy-btn--ghost cy-nav__cta"
              onClick={(e) => handleNavClick(e, '#menu')}
            >
              <span>Explore Menu</span>
              <ArrowUpRight size={15} className="cy-btn__icon cy-btn__icon--right" aria-hidden="true" />
            </a>

            <button
              type="button"
              className="cy-nav__toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer */}
      <div
        id="mobile-navigation-drawer"
        ref={drawerRef}
        className={`cy-drawer ${mobileOpen ? 'cy-drawer--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className="cy-container cy-drawer__inner">
          <div className="cy-drawer__top">
            <span className="cy-eyebrow">
              <span className="cy-eyebrow__line" aria-hidden="true" />
              NAVIGATION
            </span>
            <button
              type="button"
              className="cy-drawer__close"
              aria-label="Close mobile menu"
              onClick={() => setMobileOpen(false)}
            >
              <X size={24} aria-hidden="true" />
            </button>
          </div>

          <nav className="cy-drawer__nav" aria-label="Mobile navigation">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.id}
                ref={(el) => {
                  linksRef.current[idx] = el;
                }}
                href={item.href}
                className="cy-drawer__link"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                <span className="cy-drawer__index">0{idx + 1}</span>
                <span className="cy-drawer__label">{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="cy-drawer__footer">
            <a
              href="#menu"
              className="cy-btn cy-btn--copper"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={(e) => handleNavClick(e, '#menu')}
            >
              <span>Explore Menu</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <div className="cy-drawer__meta">
              <p>{BRAND_INFO.location.fullAddress}</p>
              <a href={BRAND_INFO.location.phoneHref} tabIndex={mobileOpen ? 0 : -1}>
                {BRAND_INFO.location.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
