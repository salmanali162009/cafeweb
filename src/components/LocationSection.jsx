import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { BRAND_INFO } from '../data/brand';
import { MEDIA_ASSETS } from '../data/media';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { SplitReveal } from './SplitReveal';
import { ParallaxImage } from './ParallaxImage';
import './LocationSection.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function LocationSection() {
  const sectionRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      const items = sectionRef.current.querySelectorAll('.cy-loc__reveal');
      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  const { location } = BRAND_INFO;

  return (
    <section
      id="location"
      ref={sectionRef}
      className="cy-section cy-section--charcoal cy-loc"
      aria-labelledby="location-heading"
    >
      <div className="cy-container cy-loc__grid">
        {/* Left Details & Functional Actions */}
        <div className="cy-loc__details">
          <span className="cy-eyebrow cy-loc__reveal">
            <span className="cy-eyebrow__line" aria-hidden="true" />
            {location.index} — {location.eyebrow}
          </span>

          <SplitReveal
            id="location-heading"
            as="h2"
            text={location.headline}
            className="cy-display cy-display--section cy-loc__heading"
            italicLastWord
          />

          <div className="cy-loc__card cy-loc__reveal">
            <div className="cy-loc__row">
              <MapPin size={18} className="cy-loc__icon" aria-hidden="true" />
              <div>
                <p className="cy-loc__label">Venue Address</p>
                <p className="cy-loc__venue">{location.venueName}</p>
                {location.addressLines.map((line) => (
                  <p key={line} className="cy-loc__value">
                    {line}
                  </p>
                ))}
              </div>
            </div>

            <div className="cy-loc__row">
              <Phone size={18} className="cy-loc__icon" aria-hidden="true" />
              <div>
                <p className="cy-loc__label">Direct Telephone</p>
                <a href={location.phoneHref} className="cy-loc__value cy-loc__value--link">
                  {location.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="cy-loc__row">
              <Clock size={18} className="cy-loc__icon" aria-hidden="true" />
              <div>
                <p className="cy-loc__label">Opening Information</p>
                <p className="cy-loc__value">{location.hoursListed}</p>
                <p className="cy-loc__disclaimer">{location.hoursNote}</p>
              </div>
            </div>
          </div>

          <div className="cy-loc__actions cy-loc__reveal">
            <a
              href={location.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cy-btn cy-btn--copper"
            >
              <Navigation size={15} aria-hidden="true" />
              <span>Get Directions</span>
            </a>

            <a href={location.phoneHref} className="cy-btn cy-btn--outline">
              <Phone size={15} aria-hidden="true" />
              <span>Call Venue</span>
            </a>

            <a
              href={location.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cy-btn cy-btn--outline"
            >
              <InstagramIcon size={15} />
              <span>{location.instagramHandle}</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Architectural District Visual */}
        <div className="cy-loc__visual">
          <ParallaxImage
            src={MEDIA_ASSETS.locationVisual.src}
            alt={MEDIA_ASSETS.locationVisual.alt}
            aspectRatio="3 / 4"
            parallaxY={-20}
            caption={MEDIA_ASSETS.locationVisual.caption}
          />

          <a
            href={location.mapSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cy-loc__map-plate cy-loc__reveal"
            aria-label="Open COALYARD in Google Maps"
          >
            <div>
              <span className="cy-loc__map-tag">GOOGLE MAPS DESTINATION</span>
              <p className="cy-loc__map-address">
                Al - 73 37 St · Al Barsha Third · Dubai
              </p>
            </div>
            <ExternalLink size={16} className="cy-loc__map-arrow" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
