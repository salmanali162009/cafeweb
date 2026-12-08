import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Info } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, MENU_NOTICE } from '../data/menu';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import { SplitReveal } from './SplitReveal';
import './DigitalMenu.css';

gsap.registerPlugin(ScrollTrigger);

export function DigitalMenu({ activeCategory, onCategoryChange }) {
  const listRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!listRef.current) return undefined;

    const cards = listRef.current.querySelectorAll('.cy-menu-row');
    let tween;

    if (!prefersReducedMotion && cards.length) {
      gsap.killTweensOf(cards);
      tween = gsap.fromTo(
        cards,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.035,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      );
    }

    // Recalculate downstream ScrollTrigger positions when menu height changes
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(id);
      tween?.kill();
    };
  }, [activeCategory, prefersReducedMotion]);

  return (
    <section
      id="menu"
      className="cy-section cy-section--charcoal cy-menu"
      aria-labelledby="menu-heading"
    >
      <div className="cy-container">
        <div className="cy-menu__header">
          <div>
            <span className="cy-eyebrow">
              <span className="cy-eyebrow__line" aria-hidden="true" />
              04 — DIGITAL MENU
            </span>
            <SplitReveal
              id="menu-heading"
              as="h2"
              text="THE CULINARY LEDGER."
              className="cy-display cy-display--section cy-menu__heading"
              italicLastWord
            />
          </div>

          <aside className="cy-menu__notice" aria-label="Demo menu notice">
            <div className="cy-menu__notice-head">
              <Info size={16} aria-hidden="true" />
              <span>{MENU_NOTICE.badge}</span>
            </div>
            <p className="cy-menu__notice-title">{MENU_NOTICE.title}</p>
            <p className="cy-menu__notice-text">{MENU_NOTICE.description}</p>
          </aside>
        </div>

        {/* Category Filter Navigation */}
        <div
          className="cy-menu__tabs"
          role="tablist"
          aria-label="Digital menu categories"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            const count =
              category.id === 'all'
                ? MENU_ITEMS.length
                : MENU_ITEMS.filter((m) => m.category === category.id).length;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`cy-menu__tab ${isActive ? 'cy-menu__tab--active' : ''}`}
                onClick={() => onCategoryChange(category.id)}
              >
                <span>{category.label}</span>
                <span className="cy-menu__tab-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Editorial Menu Ledger */}
        <div ref={listRef} className="cy-menu__grid" role="tabpanel">
          {filteredItems.map((item) => (
            <article key={item.id} className="cy-menu-row">
              <div className="cy-menu-row__top">
                <div className="cy-menu-row__title-group">
                  <span className="cy-menu-row__code">{item.code}</span>
                  <h3 className="cy-menu-row__title">{item.name}</h3>
                </div>
                <span className="cy-menu-row__price">{item.priceLabel}</span>
              </div>

              <p className="cy-body cy-menu-row__desc">{item.description}</p>

              <div className="cy-menu-row__meta">
                <span className="cy-menu-row__cat">{item.categoryLabel}</span>
                <div className="cy-menu-row__tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="cy-menu-row__tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
