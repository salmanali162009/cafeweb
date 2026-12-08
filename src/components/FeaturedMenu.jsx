import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_SHOWCASE } from '../data/menu';
import { MEDIA_ASSETS } from '../data/media';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { SplitReveal } from './SplitReveal';
import './FeaturedMenu.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function FeaturedMenu({ onSelectMenuCategory }) {
  const sectionRef = useRef(null);
  const { scrollTo, prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      const cards = sectionRef.current.querySelectorAll('.cy-feat-card');
      gsap.fromTo(
        cards,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cy-feat__grid',
            start: 'top 82%',
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  const handleInspectCategory = (categoryId) => {
    onSelectMenuCategory?.(categoryId);
    scrollTo('#menu', { offset: -74 });
  };

  return (
    <section
      id="featured"
      ref={sectionRef}
      className="cy-section cy-section--coal cy-feat"
      aria-labelledby="featured-heading"
    >
      <div className="cy-container">
        <div className="cy-feat__top">
          <div>
            <span className="cy-eyebrow">
              <span className="cy-eyebrow__line" aria-hidden="true" />
              03 — CURATED PLATES &amp; POURS
            </span>
            <SplitReveal
              id="featured-heading"
              as="h2"
              text="SIGNATURE CONCEPT HIGHLIGHTS."
              className="cy-display cy-display--section cy-feat__heading"
              italicLastWord
            />
          </div>

          <div className="cy-feat__meta">
            <span className="cy-tag">ILLUSTRATIVE CONCEPT PHOTOGRAPHY</span>
            <p className="cy-body">
              Visual studies pairing open-hearth comfort food and cold-poured espresso craft.
              Select any highlight to filter the digital demo menu below.
            </p>
          </div>
        </div>

        <div className="cy-feat__grid">
          {FEATURED_SHOWCASE.map((item, idx) => {
            const asset = MEDIA_ASSETS.featured[item.imageKey];
            return (
              <article
                key={item.id}
                className={`cy-feat-card ${idx % 2 === 1 ? 'cy-feat-card--offset' : ''}`}
              >
                <button
                  type="button"
                  className="cy-feat-card__trigger"
                  onClick={() => handleInspectCategory(item.menuCategory)}
                  aria-label={`View ${item.title} in ${item.category} menu`}
                >
                  <div className="cy-media-frame cy-feat-card__media">
                    <img
                      src={asset.src}
                      alt={asset.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="cy-feat-card__badge">
                      <span>{item.code}</span>
                      <ArrowUpRight size={15} className="cy-feat-card__arrow" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="cy-feat-card__body">
                    <span className="cy-feat-card__cat">{item.category}</span>
                    <h3 className="cy-feat-card__title">{item.title}</h3>
                    <p className="cy-body cy-feat-card__caption">{item.caption}</p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
