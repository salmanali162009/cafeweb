import { useCallback, useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Keyboard, Navigation, Pagination } from 'swiper/modules';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { MEDIA_ASSETS } from '../data/media';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { SplitReveal } from './SplitReveal';
import './Gallery.css';

export function Gallery() {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const { stop, start, prefersReducedMotion } = useSmoothScroll();

  const slides = MEDIA_ASSETS.gallery;
  const isLightboxOpen = lightboxIndex !== null;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const stepLightbox = useCallback(
    (delta) => {
      setLightboxIndex((prev) => {
        if (prev === null) return null;
        return (prev + delta + slides.length) % slides.length;
      });
    },
    [slides.length],
  );

  useEffect(() => {
    if (isLightboxOpen) {
      stop();
    } else {
      start();
    }
  }, [isLightboxOpen, stop, start]);

  useEffect(() => {
    if (!isLightboxOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLightboxOpen, closeLightbox, stepLightbox]);

  return (
    <section
      id="gallery"
      className="cy-section cy-section--coal cy-gallery"
      aria-labelledby="gallery-heading"
    >
      <div className="cy-container">
        <div className="cy-gallery__header">
          <div>
            <span className="cy-eyebrow">
              <span className="cy-eyebrow__line" aria-hidden="true" />
              05 — VISUAL ARCHIVE
            </span>
            <SplitReveal
              id="gallery-heading"
              as="h2"
              text="SPACE, LIGHT & DETAIL."
              className="cy-display cy-display--section cy-gallery__heading"
              italicLastWord
            />
          </div>

          <div className="cy-gallery__controls-wrap">
            <div className="cy-gallery__counter" aria-live="polite">
              <span className="cy-gallery__counter-current">
                0{activeIndex + 1}
              </span>
              <span className="cy-gallery__counter-sep">/</span>
              <span className="cy-gallery__counter-total">0{slides.length}</span>
            </div>

            <div className="cy-gallery__nav-buttons">
              <button
                ref={prevRef}
                type="button"
                className="cy-gallery__nav-btn"
                aria-label="Previous gallery image"
                onClick={() => swiperInstance?.slidePrev()}
              >
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <button
                ref={nextRef}
                type="button"
                className="cy-gallery__nav-btn"
                aria-label="Next gallery image"
                onClick={() => swiperInstance?.slideNext()}
              >
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <p className="cy-body cy-gallery__note">
          Illustrative architectural &amp; culinary studies curated for the COALYARD concept demo.
          Drag, use arrow keys, or select any frame for full-screen view.
        </p>
      </div>

      <div className="cy-gallery__slider-wrap">
        <Swiper
          modules={[Navigation, Pagination, Keyboard, A11y]}
          onSwiper={setSwiperInstance}
          onSlideChange={(s) => setActiveIndex(s.realIndex)}
          speed={prefersReducedMotion ? 0 : 700}
          spaceBetween={24}
          slidesPerView={1.15}
          centeredSlides={false}
          grabCursor
          keyboard={{ enabled: true }}
          pagination={{
            clickable: true,
            el: '.cy-gallery__dots',
          }}
          breakpoints={{
            640: { slidesPerView: 1.5, spaceBetween: 24 },
            960: { slidesPerView: 2.25, spaceBetween: 28 },
            1280: { slidesPerView: 2.55, spaceBetween: 32 },
          }}
          className="cy-gallery__swiper"
        >
          {slides.map((item, idx) => (
            <SwiperSlide key={item.id} className="cy-gallery__slide">
              <figure className="cy-gallery__figure">
                <button
                  type="button"
                  className="cy-media-frame cy-gallery__frame"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open full-screen view: ${item.title}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="cy-gallery__expand" aria-hidden="true">
                    <Expand size={15} />
                  </span>
                </button>
                <figcaption className="cy-gallery__caption">
                  <span className="cy-gallery__caption-index">0{idx + 1}</span>
                  <div>
                    <p className="cy-gallery__caption-title">{item.title}</p>
                    <p className="cy-gallery__caption-sub">{item.caption}</p>
                  </div>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="cy-container cy-gallery__footer-bar">
          <div className="cy-gallery__dots" />
        </div>
      </div>

      {/* Accessible Full-Screen Lightbox */}
      {isLightboxOpen && (
        <div
          className="cy-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Full-screen gallery preview: ${slides[lightboxIndex].title}`}
        >
          <div className="cy-lightbox__backdrop" onClick={closeLightbox} />

          <div className="cy-lightbox__content">
            <div className="cy-lightbox__top">
              <span className="cy-eyebrow">
                0{lightboxIndex + 1} / 0{slides.length} — {slides[lightboxIndex].title}
              </span>
              <button
                type="button"
                className="cy-lightbox__close"
                onClick={closeLightbox}
                aria-label="Close full-screen preview"
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <div className="cy-lightbox__stage">
              <button
                type="button"
                className="cy-lightbox__step cy-lightbox__step--prev"
                onClick={() => stepLightbox(-1)}
                aria-label="Previous image"
              >
                <ArrowLeft size={20} aria-hidden="true" />
              </button>

              <img
                src={slides[lightboxIndex].src}
                alt={slides[lightboxIndex].alt}
                className="cy-lightbox__img"
              />

              <button
                type="button"
                className="cy-lightbox__step cy-lightbox__step--next"
                onClick={() => stepLightbox(1)}
                aria-label="Next image"
              >
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </div>

            <p className="cy-lightbox__caption">{slides[lightboxIndex].caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
