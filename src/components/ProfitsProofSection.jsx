import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PROFIT_CARDS } from '../data/profitProofs';

function ProfitCard({ card, index, onSelect, wasDraggedRef }) {
  return (
    <article
      className="card-3d profit-card profit-card-clickable"
      style={{ '--entry-delay': `${220 + Math.min(index, 6) * 150}ms` }}
      role="button"
      tabIndex={0}
      aria-label={`View ${card.firm} payout certificate for ${card.profit}`}
      onClick={() => {
        if (wasDraggedRef.current) return;
        onSelect(card);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(card);
        }
      }}
    >
      <div className="profit-card-head">
        <div>
          <h3 className="profit-pair">{card.firm}</h3>
          <p className="profit-session">{card.type}</p>
        </div>
        <span className="profit-badge">{card.badge}</span>
      </div>

      <div className="profit-cert-frame">
        <img
          src={card.image}
          alt={`${card.firm} ${card.type} certificate (${card.profit})`}
          className="profit-cert-img"
          loading="lazy"
          draggable={false}
        />
        <span className="profit-cert-zoom">Click to view</span>
      </div>

      <div className="profit-amount">{card.profit}</div>
    </article>
  );
}

export default function ProfitsProofSection() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [hasEntered, setHasEntered] = useState(false);
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const wasDraggedRef = useRef(false);

  const marqueeCards = [...PROFIT_CARDS, ...PROFIT_CARDS];
  const selectedCard = selectedIndex !== null ? PROFIT_CARDS[selectedIndex] : null;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setHasEntered(true);
      return undefined;
    }

    const el = sectionRef.current;
    if (!el || hasEntered) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEntered]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    let animId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 42;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        if (!isPausedRef.current && !isDraggingRef.current && selectedIndex === null) {
          viewport.scrollLeft += speedPxPerSec * dt;
        }
        if (viewport.scrollLeft >= halfWidth) {
          viewport.scrollLeft -= halfWidth;
        } else if (viewport.scrollLeft < 0) {
          viewport.scrollLeft += halfWidth;
        }
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('proof-modal-open');
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove('proof-modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex]);

  const handleSelectCard = (card) => {
    const idx = PROFIT_CARDS.findIndex((item) => item.id === card.id);
    if (idx !== -1) setSelectedIndex(idx);
  };

  const scrollByStep = (direction) => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const halfWidth = track.scrollWidth / 2;
    const step = 294;

    if (direction < 0 && viewport.scrollLeft < step && halfWidth > 0) {
      viewport.scrollLeft += halfWidth;
    } else if (direction > 0 && viewport.scrollLeft + step >= halfWidth && halfWidth > 0) {
      viewport.scrollLeft -= halfWidth;
    }

    viewport.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    isDraggingRef.current = true;
    wasDraggedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = viewport.scrollLeft;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) {
      wasDraggedRef.current = true;
    }
    const halfWidth = track.scrollWidth / 2;
    let nextScroll = dragStartScrollRef.current - dx;
    if (halfWidth > 0) {
      if (nextScroll < 0) {
        nextScroll += halfWidth;
        dragStartScrollRef.current += halfWidth;
      } else if (nextScroll >= halfWidth) {
        nextScroll -= halfWidth;
        dragStartScrollRef.current -= halfWidth;
      }
    }
    viewport.scrollLeft = nextScroll;
  };

  const endDrag = () => {
    isDraggingRef.current = false;
    setTimeout(() => {
      wasDraggedRef.current = false;
    }, 60);
  };

  return (
    <section
      ref={sectionRef}
      id="profits"
      className={`section ${hasEntered ? 'profits-entered' : 'profits-pending'}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <span className="section-kicker-dot" />
            Verified Track Record
          </span>
          <h2 className="section-title">Profits Proof</h2>
          <p className="section-subtitle">
            Verified proprietary firm payout certificates across funded trading accounts, driven by strict risk-per-trade discipline.
          </p>
        </div>
      </div>

      <div
        className="marquee-shell"
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
          endDrag();
        }}
        onFocus={() => {
          isPausedRef.current = true;
        }}
        onBlur={() => {
          isPausedRef.current = false;
        }}
      >
        <button
          type="button"
          className="marquee-nav-btn prev"
          aria-label="Scroll certificates left"
          onClick={() => scrollByStep(-1)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div
          ref={viewportRef}
          className="marquee-viewport"
          aria-label="Profit proof certificates"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div ref={trackRef} className="marquee-track">
            {marqueeCards.map((card, idx) => (
              <ProfitCard
                key={`${card.id}-${idx}`}
                card={card}
                index={idx}
                onSelect={handleSelectCard}
                wasDraggedRef={wasDraggedRef}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          className="marquee-nav-btn next"
          aria-label="Scroll certificates right"
          onClick={() => scrollByStep(1)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {selectedCard &&
        createPortal(
          <div
            className="proof-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCard.firm} payout certificate`}
            onClick={() => setSelectedIndex(null)}
          >
            <div className="proof-modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="proof-modal-header">
                <div>
                  <h3 className="proof-modal-title">{selectedCard.firm}</h3>
                  <p className="proof-modal-sub">
                    {selectedCard.type} • {selectedCard.date}
                  </p>
                </div>
                <div className="proof-modal-actions">
                  <span className="proof-modal-amount">{selectedCard.profit}</span>
                  <button
                    type="button"
                    className="proof-modal-close"
                    aria-label="Close certificate preview"
                    onClick={() => setSelectedIndex(null)}
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="proof-modal-image-wrap">
                <img
                  src={selectedCard.image}
                  alt={`${selectedCard.firm} ${selectedCard.type} certificate (${selectedCard.profit})`}
                  className="proof-modal-img"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
