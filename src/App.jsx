import { useCallback, useEffect, useState } from 'react';
import ParticleCanvas from './components/ParticleCanvas';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProfitsProofSection from './components/ProfitsProofSection';
import CertificationsSection from './components/CertificationsSection';
import GoalsSection from './components/GoalsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CinematicIntro from './components/CinematicIntro';
import FloatingScrollControls from './components/FloatingScrollControls';
import { shouldPlayIntro } from './components/introSession';

const SECTION_IDS = ['home', 'profits', 'certifications', 'goals', 'contact'];

export default function App() {
  const [activeId, setActiveId] = useState('home');
  const [introState, setIntroState] = useState(() => {
    const play = shouldPlayIntro();
    return { active: play, portfolioVisible: !play };
  });

  const handleRevealStart = useCallback(() => {
    setIntroState((prev) =>
      prev.portfolioVisible ? prev : { ...prev, portfolioVisible: true }
    );
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroState({ active: false, portfolioVisible: true });
  }, []);

  const navigateTo = useCallback((pageId) => {
    // Synchronously stop auto-scroll before initiating smooth navigation
    window.__stopPortfolioAutoScroll = true;
    window.dispatchEvent(new Event('portfolio:stop-autoscroll'));
    setActiveId(pageId);
    const el = document.getElementById(pageId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Reliable scroll-spy so the active navbar item always tracks both auto-scroll and manual scroll
  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (atBottom) {
        setActiveId('contact');
        return;
      }

      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  // Smooth scroll-reveal observer for Certifications, Goals, Contact & Profits sections
  useEffect(() => {
    if (!introState.portfolioVisible) return undefined;

    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    if (revealEls.length === 0) return undefined;

    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.08,
      }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, [introState.portfolioVisible]);

  const handleScrollToTop = useCallback(() => {
    navigateTo('home');
  }, [navigateTo]);

  return (
    <>
      <div
        className="app-shell"
        aria-hidden={!introState.portfolioVisible}
        inert={!introState.portfolioVisible ? true : undefined}
        style={
          introState.portfolioVisible
            ? undefined
            : { visibility: 'hidden' }
        }
      >
        <ParticleCanvas />
        <Navbar activeId={activeId} onNavigate={navigateTo} />

        <main className="main-flow">
          <HeroSection onNavigate={navigateTo} revealReady={introState.portfolioVisible} />
          <ProfitsProofSection />
          <CertificationsSection />
          <GoalsSection isActive={activeId === 'goals'} />
          <ContactSection />
          <Footer />
        </main>
      </div>

      <FloatingScrollControls
        portfolioVisible={introState.portfolioVisible}
        onScrollToTop={handleScrollToTop}
      />

      {introState.active && (
        <CinematicIntro
          onRevealStart={handleRevealStart}
          onComplete={handleIntroComplete}
        />
      )}
    </>
  );
}
