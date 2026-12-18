import { useCallback, useEffect, useRef, useState } from 'react';
import ParticleCanvas from './components/ParticleCanvas';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProfitsProofSection from './components/ProfitsProofSection';
import CertificationsSection from './components/CertificationsSection';
import GoalsSection from './components/GoalsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const PAGES = [
  { id: 'home', label: 'Home' },
  { id: 'profits', label: 'Profits Proof' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'goals', label: 'Goals' },
  { id: 'contact', label: 'Contact' },
];

const TRANSITION_MS = 760;

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(null);
  const [direction, setDirection] = useState('next');
  const lockRef = useRef(false);
  const timerRef = useRef(null);
  const touchStartYRef = useRef(null);

  const goToIndex = useCallback((targetIdx, forcedDir) => {
    if (lockRef.current) return;
    setActiveIndex((current) => {
      const normalized = ((targetIdx % PAGES.length) + PAGES.length) % PAGES.length;
      if (normalized === current) return current;

      const dir = forcedDir || (normalized > current ? 'next' : 'prev');
      lockRef.current = true;
      setDirection(dir);
      setPrevIndex(current);

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setPrevIndex(null);
        lockRef.current = false;
      }, TRANSITION_MS);

      return normalized;
    });
  }, []);

  const navigateTo = useCallback(
    (pageId) => {
      const idx = PAGES.findIndex((p) => p.id === pageId);
      if (idx !== -1) {
        goToIndex(idx);
      }
    },
    [goToIndex]
  );

  const stepPage = useCallback(
    (delta) => {
      if (lockRef.current) return;
      const dir = delta > 0 ? 'next' : 'prev';
      setActiveIndex((current) => {
        const next = ((current + delta) % PAGES.length + PAGES.length) % PAGES.length;
        lockRef.current = true;
        setDirection(dir);
        setPrevIndex(current);

        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          setPrevIndex(null);
          lockRef.current = false;
        }, TRANSITION_MS);

        return next;
      });
    },
    []
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    const handleWheel = (e) => {
      if (document.body.classList.contains('proof-modal-open')) return;
      if (Math.abs(e.deltaY) < 14) return;

      const activePageInner = document.querySelector('.deck-page.is-active .deck-page-inner');
      if (activePageInner) {
        const { scrollTop, scrollHeight, clientHeight } = activePageInner;
        const canScrollInternally = scrollHeight > clientHeight + 4;
        if (canScrollInternally) {
          const atTop = scrollTop <= 2;
          const atBottom = scrollTop + clientHeight >= scrollHeight - 2;
          if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) {
            return;
          }
        }
      }

      e.preventDefault();
      stepPage(e.deltaY > 0 ? 1 : -1);
    };

    const handleKeyDown = (e) => {
      if (document.body.classList.contains('proof-modal-open')) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        stepPage(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        stepPage(-1);
      }
    };

    const handleTouchStart = (e) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchEnd = (e) => {
      if (document.body.classList.contains('proof-modal-open')) return;
      if (touchStartYRef.current === null) return;
      const endY = e.changedTouches[0]?.clientY;
      if (typeof endY !== 'number') return;
      const diff = touchStartYRef.current - endY;
      touchStartYRef.current = null;
      if (Math.abs(diff) < 42) return;
      stepPage(diff > 0 ? 1 : -1);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [stepPage]);

  const getPageClass = (idx) => {
    if (idx === activeIndex) {
      return prevIndex !== null
        ? `deck-page is-active deck-enter-${direction}`
        : 'deck-page is-active';
    }
    if (idx === prevIndex) {
      return `deck-page is-exiting deck-exit-${direction}`;
    }
    return 'deck-page is-hidden';
  };

  const renderPageContent = (id) => {
    switch (id) {
      case 'home':
        return <HeroSection onNavigate={navigateTo} />;
      case 'profits':
        return <ProfitsProofSection />;
      case 'certifications':
        return <CertificationsSection />;
      case 'goals':
        return <GoalsSection isActive={PAGES[activeIndex].id === 'goals'} />;
      case 'contact':
        return (
          <>
            <ContactSection />
            <Footer />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-shell">
      <ParticleCanvas />
      <Navbar activeId={PAGES[activeIndex].id} onNavigate={navigateTo} />

      <main className="deck-viewport" aria-live="polite">
        {PAGES.map((page, idx) => (
          <div
            key={page.id}
            className={getPageClass(idx)}
            aria-hidden={idx !== activeIndex}
          >
            <div className="deck-page-inner">{renderPageContent(page.id)}</div>
          </div>
        ))}
      </main>
    </div>
  );
}
