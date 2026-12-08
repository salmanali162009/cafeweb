import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { MEDIA_ASSETS } from '../data/media';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { SplitReveal } from './SplitReveal';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Hero() {
  const heroRef = useRef(null);
  const mediaWrapRef = useRef(null);
  const contentRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const scrollCueRef = useRef(null);
  const videoRef = useRef(null);

  const [videoFailed, setVideoFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const { scrollTo, prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || prefersReducedMotion || !MEDIA_ASSETS.heroVideo.src) return;

    // Attempt muted inline playback cleanly; mark ready when playback resolves (handles cached loads)
    const playPromise = videoEl.play?.();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setVideoReady(true);
        })
        .catch(() => {
          setVideoReady(false);
        });
    }
  }, [prefersReducedMotion]);

  useGSAP(
    () => {
      if (prefersReducedMotion || !heroRef.current) return;

      // Subtle staggered entrance after headline words
      const tl = gsap.timeline({ delay: 0.25 });
      tl.fromTo(
        subRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' },
      )
        .fromTo(
          ctaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.55',
        )
        .fromTo(
          scrollCueRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
          '-=0.45',
        );

      // Gentle scrub parallax on background media while leaving hero
      gsap.to(mediaWrapRef.current, {
        yPercent: 16,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        y: -48,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    },
    { scope: heroRef, dependencies: [prefersReducedMotion] },
  );

  const showVideo =
    !prefersReducedMotion && !videoFailed && Boolean(MEDIA_ASSETS.heroVideo.src);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="cy-hero"
      aria-label="COALYARD introduction"
    >
      {/* Background Video + Poster Fallback Layer */}
      <div ref={mediaWrapRef} className="cy-hero__media" aria-hidden="true">
        <img
          src={MEDIA_ASSETS.heroPoster.src}
          alt=""
          className={`cy-hero__poster ${
            videoReady && showVideo ? 'cy-hero__poster--hidden' : ''
          }`}
          loading="eager"
          decoding="sync"
        />

        {showVideo && (
          <video
            ref={videoRef}
            className={`cy-hero__video ${
              videoReady ? 'cy-hero__video--visible' : ''
            }`}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={MEDIA_ASSETS.heroPoster.src}
            onCanPlay={() => setVideoReady(true)}
            onLoadedData={() => setVideoReady(true)}
            onPlaying={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
          >
            <source src={MEDIA_ASSETS.heroVideo.src} type="video/mp4" />
          </video>
        )}
      </div>

      {/* Architectural Dark Readability Scrims */}
      <div className="cy-hero__overlay" aria-hidden="true" />
      <div className="cy-hero__copper-glow" aria-hidden="true" />

      {/* Main Content */}
      <div ref={contentRef} className="cy-container cy-hero__content">
        <div className="cy-hero__top-meta">
          <span className="cy-eyebrow">
            <span className="cy-eyebrow__line" aria-hidden="true" />
            {BRAND_INFO.hero.eyebrow}
          </span>
          <span className="cy-tag">CONCEPT DEMO · VAYEN DIGITAL</span>
        </div>

        <SplitReveal
          as="h1"
          text={BRAND_INFO.hero.headline}
          className="cy-display cy-display--hero cy-hero__title"
          italicLastWord
          triggerImmediate
          delay={0.08}
        />

        <p ref={subRef} className="cy-lead cy-hero__subtitle">
          {BRAND_INFO.hero.subheadline}
        </p>

        <div ref={ctaRef} className="cy-hero__actions">
          <button
            type="button"
            className="cy-btn cy-btn--copper"
            onClick={() => scrollTo('#menu', { offset: -74 })}
          >
            <span>{BRAND_INFO.hero.primaryCta}</span>
            <ArrowRight size={16} className="cy-btn__icon cy-btn__icon--right" aria-hidden="true" />
          </button>

          <button
            type="button"
            className="cy-btn cy-btn--outline"
            onClick={() => scrollTo('#location', { offset: -74 })}
          >
            <MapPin size={15} aria-hidden="true" />
            <span>{BRAND_INFO.hero.secondaryCta}</span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator & Architectural Footer Bar */}
      <div ref={scrollCueRef} className="cy-container cy-hero__bottom">
        <button
          type="button"
          className="cy-hero__scroll-btn"
          onClick={() => scrollTo('#about', { offset: -74 })}
          aria-label="Scroll down to discover COALYARD"
        >
          <span className="cy-hero__scroll-track" aria-hidden="true">
            <span className="cy-hero__scroll-thumb" />
          </span>
          <span className="cy-hero__scroll-label">Scroll to Discover</span>
          <ArrowDown size={14} aria-hidden="true" />
        </button>

        <p className="cy-hero__media-caption">
          {MEDIA_ASSETS.heroPoster.disclosure}
        </p>
      </div>
    </section>
  );
}
