import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Editorial image container with clip-path wipe reveal and subtle
 * scroll-linked parallax / scale movement.
 */
export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspectRatio = '4 / 5',
  parallaxY = -28,
  revealDirection = 'up',
  priority = false,
  caption,
}) {
  const wrapperRef = useRef(null);
  const imgRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion || !wrapperRef.current || !imgRef.current) return;

      const clipStart =
        revealDirection === 'left'
          ? 'inset(0% 100% 0% 0%)'
          : revealDirection === 'right'
            ? 'inset(0% 0% 0% 100%)'
            : 'inset(14% 0% 0% 0%)';

      gsap.fromTo(
        wrapperRef.current,
        { clipPath: clipStart, opacity: 0.7 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top 84%',
            once: true,
          },
        },
      );

      gsap.fromTo(
        imgRef.current,
        { scale: 1.14, y: -parallaxY * 0.5 },
        {
          scale: 1.02,
          y: parallaxY * 0.5,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        },
      );
    },
    { scope: wrapperRef, dependencies: [prefersReducedMotion, parallaxY, revealDirection] },
  );

  return (
    <figure className={`cy-parallax-figure ${className}`} style={{ margin: 0 }}>
      <div
        ref={wrapperRef}
        className="cy-media-frame"
        style={{ aspectRatio }}
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          className={imgClassName}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
      {caption && (
        <figcaption
          style={{
            marginTop: '0.65rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            letterSpacing: '0.08em',
            color: 'var(--muted-grey)',
          }}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
