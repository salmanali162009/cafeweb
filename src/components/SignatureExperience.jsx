import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { BRAND_INFO } from '../data/brand';
import { MEDIA_ASSETS } from '../data/media';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { SplitReveal } from './SplitReveal';
import { ParallaxImage } from './ParallaxImage';
import './SignatureExperience.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function SignatureExperience() {
  const sectionRef = useRef(null);
  const progressBarRef = useRef(null);
  const floatCardRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return;

      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              end: 'bottom 45%',
              scrub: true,
            },
          },
        );
      }

      if (floatCardRef.current) {
        gsap.fromTo(
          floatCardRef.current,
          { y: 32 },
          {
            y: -28,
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

      const cards = sectionRef.current.querySelectorAll('.cy-sig__highlight');
      gsap.fromTo(
        cards,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cy-sig__highlights',
            start: 'top 84%',
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="cy-section cy-section--charcoal cy-sig"
      aria-labelledby="experience-heading"
    >
      <div className="cy-container">
        <div className="cy-sig__header">
          <div>
            <span className="cy-eyebrow">
              <span className="cy-eyebrow__line" aria-hidden="true" />
              {BRAND_INFO.signature.index} — {BRAND_INFO.signature.eyebrow}
            </span>
            <SplitReveal
              id="experience-heading"
              as="h2"
              text={BRAND_INFO.signature.headline}
              className="cy-display cy-display--section cy-sig__title"
              italicLastWord
            />
          </div>
          <p className="cy-lead cy-sig__statement">{BRAND_INFO.signature.statement}</p>
        </div>

        {/* Scroll-linked copper hairline rule */}
        <div className="cy-sig__rule-track" aria-hidden="true">
          <div ref={progressBarRef} className="cy-sig__rule-fill" />
        </div>

        {/* Contrast Media Composition */}
        <div className="cy-sig__stage">
          <div className="cy-sig__wide-frame">
            <ParallaxImage
              src={MEDIA_ASSETS.signatureWide.src}
              alt={MEDIA_ASSETS.signatureWide.alt}
              aspectRatio="16 / 10"
              parallaxY={-32}
              caption={MEDIA_ASSETS.signatureWide.caption}
            />
          </div>

          <div ref={floatCardRef} className="cy-sig__aside-col">
            <ParallaxImage
              src={MEDIA_ASSETS.signatureAside.src}
              alt={MEDIA_ASSETS.signatureAside.alt}
              aspectRatio="3 / 4"
              parallaxY={24}
              revealDirection="right"
              caption={MEDIA_ASSETS.signatureAside.caption}
            />
          </div>
        </div>

        {/* Three Sensory Pillars */}
        <div className="cy-sig__highlights">
          {BRAND_INFO.signature.highlights.map((item, idx) => (
            <article key={item.label} className="cy-sig__highlight">
              <span className="cy-sig__highlight-num">0{idx + 1}</span>
              <h3 className="cy-sig__highlight-title">{item.label}</h3>
              <p className="cy-body">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
