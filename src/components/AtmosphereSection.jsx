import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { BRAND_INFO } from '../data/brand';
import { MEDIA_ASSETS } from '../data/media';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { SplitReveal } from './SplitReveal';
import './AtmosphereSection.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function AtmosphereSection() {
  const sectionRef = useRef(null);
  const pinWrapRef = useRef(null);
  const mediaImgRef = useRef(null);
  const lastChapterRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current || !pinWrapRef.current) {
        return undefined;
      }

      const mm = gsap.matchMedia();

      mm.add('(min-width: 960px)', () => {
        const chaptersCount = BRAND_INFO.atmosphere.chapters.length;

        const st = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=160%',
          pin: pinWrapRef.current,
          pinSpacing: true,
          scrub: 0.6,
          onUpdate: (self) => {
            const idx = Math.min(
              chaptersCount - 1,
              Math.floor(self.progress * chaptersCount),
            );
            if (lastChapterRef.current !== idx) {
              lastChapterRef.current = idx;
              setActiveChapter(idx);
            }
          },
        });

        gsap.fromTo(
          mediaImgRef.current,
          { scale: 1.12 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: '+=160%',
              scrub: true,
            },
          },
        );

        return () => {
          st.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  const showVideo =
    !prefersReducedMotion &&
    !videoFailed &&
    Boolean(MEDIA_ASSETS.atmosphereVideo.src);

  return (
    <section
      id="atmosphere"
      ref={sectionRef}
      className="cy-section--deep cy-atmo"
      aria-labelledby="atmosphere-heading"
    >
      <div ref={pinWrapRef} className="cy-atmo__pin-stage">
        <div className="cy-container cy-atmo__inner">
          {/* Header */}
          <div className="cy-atmo__header">
            <span className="cy-eyebrow">
              <span className="cy-eyebrow__line" aria-hidden="true" />
              {BRAND_INFO.atmosphere.index} — {BRAND_INFO.atmosphere.eyebrow}
            </span>
            <SplitReveal
              id="atmosphere-heading"
              as="h2"
              text={BRAND_INFO.atmosphere.headline}
              className="cy-display cy-display--section cy-atmo__heading"
              italicLastWord
            />
          </div>

          <div className="cy-atmo__grid">
            {/* Cinematic Media Stage */}
            <div className="cy-media-frame cy-atmo__media">
              <img
                ref={mediaImgRef}
                src={MEDIA_ASSETS.atmospherePoster.src}
                alt={MEDIA_ASSETS.atmospherePoster.alt}
                className={`cy-atmo__poster ${
                  showVideo && videoReady ? 'cy-atmo__poster--hidden' : ''
                }`}
                loading="lazy"
                decoding="async"
              />

              {showVideo && (
                <video
                  className={`cy-atmo__video ${
                    videoReady ? 'cy-atmo__video--visible' : ''
                  }`}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={MEDIA_ASSETS.atmospherePoster.src}
                  onCanPlay={() => setVideoReady(true)}
                  onLoadedData={() => setVideoReady(true)}
                  onPlaying={() => setVideoReady(true)}
                  onError={() => setVideoFailed(true)}
                >
                  <source src={MEDIA_ASSETS.atmosphereVideo.src} type="video/mp4" />
                </video>
              )}

              <div className="cy-atmo__media-overlay" aria-hidden="true" />
              <span className="cy-atmo__media-tag">
                {MEDIA_ASSETS.atmospherePoster.caption}
              </span>
            </div>

            {/* Synchronized Chapters */}
            <div className="cy-atmo__chapters">
              {BRAND_INFO.atmosphere.chapters.map((chapter, idx) => {
                const isActive = idx === activeChapter;
                return (
                  <button
                    key={chapter.code}
                    type="button"
                    className={`cy-atmo__chapter ${
                      isActive ? 'cy-atmo__chapter--active' : ''
                    }`}
                    onClick={() => setActiveChapter(idx)}
                  >
                    <span className="cy-atmo__chapter-code">{chapter.code}</span>
                    <h3 className="cy-atmo__chapter-title">{chapter.title}</h3>
                    <p className="cy-body cy-atmo__chapter-desc">
                      {chapter.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
