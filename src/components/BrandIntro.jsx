import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { BRAND_INFO } from '../data/brand';
import { MEDIA_ASSETS } from '../data/media';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { SplitReveal } from './SplitReveal';
import { ParallaxImage } from './ParallaxImage';
import './BrandIntro.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function BrandIntro() {
  const sectionRef = useRef(null);
  const secondaryCardRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      const textEls = sectionRef.current.querySelectorAll('.cy-intro__stagger');
      gsap.fromTo(
        textEls,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        },
      );

      if (secondaryCardRef.current) {
        gsap.fromTo(
          secondaryCardRef.current,
          { y: 40 },
          {
            y: -36,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          },
        );
      }
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="cy-section cy-section--coal cy-intro"
      aria-labelledby="about-heading"
    >
      <div className="cy-container cy-intro__grid">
        {/* Left Editorial Column */}
        <div className="cy-intro__copy-col">
          <span className="cy-eyebrow cy-intro__stagger">
            <span className="cy-eyebrow__line" aria-hidden="true" />
            {BRAND_INFO.intro.index} — {BRAND_INFO.intro.eyebrow}
          </span>

          <SplitReveal
            id="about-heading"
            as="h2"
            text={BRAND_INFO.intro.headline}
            className="cy-display cy-display--section cy-intro__heading"
            italicLastWord
          />

          <p className="cy-lead cy-intro__lead cy-intro__stagger">
            {BRAND_INFO.intro.lead}
          </p>

          <p className="cy-body cy-intro__body cy-intro__stagger">
            {BRAND_INFO.intro.body}
          </p>

          <div className="cy-intro__pillars cy-intro__stagger">
            {BRAND_INFO.intro.pillars.map((pillar) => (
              <div key={pillar.code} className="cy-intro__pillar">
                <span className="cy-intro__pillar-code">{pillar.code}</span>
                <h3 className="cy-intro__pillar-title">{pillar.title}</h3>
                <p className="cy-body">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Asymmetric Image Composition */}
        <div className="cy-intro__visual-col">
          <div className="cy-intro__primary-media">
            <ParallaxImage
              src={MEDIA_ASSETS.introPrimary.src}
              alt={MEDIA_ASSETS.introPrimary.alt}
              aspectRatio="3 / 4"
              parallaxY={-26}
              caption={MEDIA_ASSETS.introPrimary.caption}
            />
          </div>

          <div ref={secondaryCardRef} className="cy-intro__secondary-media">
            <ParallaxImage
              src={MEDIA_ASSETS.introSecondary.src}
              alt={MEDIA_ASSETS.introSecondary.alt}
              aspectRatio="4 / 5"
              parallaxY={18}
              revealDirection="left"
              caption={MEDIA_ASSETS.introSecondary.caption}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
