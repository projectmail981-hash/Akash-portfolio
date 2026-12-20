import { useCallback, useEffect, useRef, useState } from 'react';

export default function FloatingScrollControls({ portfolioVisible, onScrollToTop }) {
  const [showTop, setShowTop] = useState(false);
  const [autoScrolling, setAutoScrolling] = useState(false);
  const userStoppedRef = useRef(false);
  const rafRef = useRef(0);
  const lastTimeRef = useRef(0);

  // Stop auto-scrolling immediately whenever navbar or CTA navigation dispatches stop event
  useEffect(() => {
    window.__stopPortfolioAutoScroll = false;

    const handleExternalStop = () => {
      userStoppedRef.current = true;
      window.__stopPortfolioAutoScroll = true;
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      setAutoScrolling(false);
    };

    window.addEventListener('portfolio:stop-autoscroll', handleExternalStop);
    return () => {
      window.removeEventListener('portfolio:stop-autoscroll', handleExternalStop);
    };
  }, []);

  // Show small transparent rounded up-arrow once scrolled past the hero top
  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 180);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Automatically start smooth scrolling 3.5 seconds after the portfolio becomes visible
  useEffect(() => {
    if (!portfolioVisible || userStoppedRef.current) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const cancelAutoStart = (e) => {
      if (e.target && e.target.closest && e.target.closest('.floating-nav-controls')) {
        return;
      }
      userStoppedRef.current = true;
      window.__stopPortfolioAutoScroll = true;
      clearTimeout(timer);
    };

    const timer = setTimeout(() => {
      if (!userStoppedRef.current && !window.__stopPortfolioAutoScroll) {
        setAutoScrolling(true);
      }
    }, 3500);

    window.addEventListener('wheel', cancelAutoStart, { passive: true });
    window.addEventListener('touchstart', cancelAutoStart, { passive: true });
    window.addEventListener('pointerdown', cancelAutoStart, { passive: true });
    window.addEventListener('keydown', cancelAutoStart);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('wheel', cancelAutoStart);
      window.removeEventListener('touchstart', cancelAutoStart);
      window.removeEventListener('pointerdown', cancelAutoStart);
      window.removeEventListener('keydown', cancelAutoStart);
    };
  }, [portfolioVisible]);

  // Smooth auto-scroller requestAnimationFrame loop
  useEffect(() => {
    if (!autoScrolling || !portfolioVisible) {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      return undefined;
    }

    lastTimeRef.current = 0;
    const speedPxPerSec = 85;

    const step = (now) => {
      if (userStoppedRef.current || window.__stopPortfolioAutoScroll) {
        rafRef.current = 0;
        return;
      }
      if (!lastTimeRef.current) {
        lastTimeRef.current = now;
      }
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

      if (maxScroll > 0) {
        if (window.scrollY >= maxScroll - 2) {
          setAutoScrolling(false);
          return;
        }
        window.scrollBy({
          top: speedPxPerSec * dt,
          behavior: 'instant',
        });
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [autoScrolling, portfolioVisible]);

  // Immediately pause auto-scroller when the user interacts manually
  useEffect(() => {
    if (!autoScrolling) return undefined;

    const pauseOnUserInput = (e) => {
      if (e.target && e.target.closest && e.target.closest('.floating-nav-controls')) {
        return;
      }
      userStoppedRef.current = true;
      window.__stopPortfolioAutoScroll = true;
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      setAutoScrolling(false);
    };

    window.addEventListener('wheel', pauseOnUserInput, { passive: true });
    window.addEventListener('touchstart', pauseOnUserInput, { passive: true });
    window.addEventListener('pointerdown', pauseOnUserInput, { passive: true });
    window.addEventListener('keydown', pauseOnUserInput);

    return () => {
      window.removeEventListener('wheel', pauseOnUserInput);
      window.removeEventListener('touchstart', pauseOnUserInput);
      window.removeEventListener('pointerdown', pauseOnUserInput);
      window.removeEventListener('keydown', pauseOnUserInput);
    };
  }, [autoScrolling]);

  const handleGoTop = useCallback(() => {
    userStoppedRef.current = true;
    window.__stopPortfolioAutoScroll = true;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    setAutoScrolling(false);
    if (onScrollToTop) {
      onScrollToTop();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [onScrollToTop]);

  if (!portfolioVisible) return null;

  return (
    <div className="floating-nav-controls" aria-label="Scroll to top control">
      <button
        type="button"
        className={`scroll-top-btn${showTop ? ' is-visible' : ''}`}
        onClick={handleGoTop}
        aria-label="Scroll back to top"
        title="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5" />
          <path d="M5 12l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}
