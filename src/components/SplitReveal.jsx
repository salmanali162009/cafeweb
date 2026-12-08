import { Fragment, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useSmoothScroll } from '../hooks/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Editorial masked word-by-word scroll reveal for large headings.
 * Respects reduced-motion accessibility preferences automatically.
 */
export function SplitReveal({
  id,
  text,
  as: Tag = 'h2',
  className = '',
  italicLastWord = false,
  delay = 0,
  triggerImmediate = false,
}) {
  const containerRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();
  const words = text.trim().split(/\s+/);

  useGSAP(
    () => {
      if (prefersReducedMotion || !containerRef.current) return;
      const targets = containerRef.current.querySelectorAll('.reveal-word');
      if (!targets.length) return;

      const animConfig = {
        yPercent: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.045,
        delay,
        ease: 'power3.out',
      };

      gsap.set(targets, { yPercent: 112, opacity: 0 });

      if (triggerImmediate) {
        gsap.to(targets, animConfig);
      } else {
        gsap.to(targets, {
          ...animConfig,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 86%',
            once: true,
          },
        });
      }
    },
    { scope: containerRef, dependencies: [prefersReducedMotion, text] },
  );

  return (
    <Tag id={id} ref={containerRef} className={className}>
      {words.map((word, index) => {
        const isLast = index === words.length - 1;
        return (
          <Fragment key={`${word}-${index}`}>
            <span className="reveal-word-wrap">
              <span
                className={`reveal-word ${
                  italicLastWord && isLast ? 'cy-serif-italic' : ''
                }`}
              >
                {word}
              </span>
            </span>
            {!isLast ? ' ' : ''}
          </Fragment>
        );
      })}
    </Tag>
  );
}
