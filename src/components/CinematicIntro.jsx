import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { markIntroPlayed } from './introSession';
import './CinematicIntro.css';

export default function CinematicIntro({ onRevealStart, onComplete }) {
  const overlayRef = useRef(null);
  const backdropRef = useRef(null);
  const nameRef = useRef(null);
  const subtitleRef = useRef(null);

  const tlRef = useRef(null);
  const finishedRef = useRef(false);
  const revealedRef = useRef(false);

  const [isReleasing, setIsReleasing] = useState(false);

  const triggerReveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    setIsReleasing(true);
    if (onRevealStart) onRevealStart();
  }, [onRevealStart]);

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    markIntroPlayed();
    triggerReveal();
    if (onComplete) onComplete();
  }, [onComplete, triggerReveal]);

  const handleSkip = useCallback(() => {
    if (finishedRef.current) return;
    if (tlRef.current) {
      tlRef.current.kill();
      tlRef.current = null;
    }
    triggerReveal();
    gsap.timeline({ onComplete: finishIntro })
      .to([nameRef.current, subtitleRef.current], {
        opacity: 0,
        y: -10,
        duration: 0.25,
        ease: 'power2.in',
      }, 0)
      .to(backdropRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.out',
      }, 0.05);
  }, [finishIntro, triggerReveal]);

  // Lock page scrolling while intro overlay is mounted
  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  useLayoutEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const master = gsap.timeline({ onComplete: finishIntro });
      tlRef.current = master;

      if (prefersReducedMotion) {
        gsap.set(nameRef.current, { opacity: 0, y: 0 });
        gsap.set(subtitleRef.current, { opacity: 0, y: 0 });
        master
          .to(nameRef.current, { opacity: 1, duration: 0.45, ease: 'power2.out' }, 0)
          .to(subtitleRef.current, { opacity: 1, duration: 0.4, ease: 'power2.out' }, 0.2)
          .call(triggerReveal, null, 1.2)
          .to([nameRef.current, subtitleRef.current], { opacity: 0, duration: 0.4, ease: 'power2.inOut' }, 1.2)
          .to(backdropRef.current, { opacity: 0, duration: 0.5, ease: 'power2.inOut' }, 1.25);
        return;
      }

      // Clean 4.0s intro: pure black + name rises once + cyan FOREX TRADER appears + smooth auto-open
      gsap.set(nameRef.current, {
        y: () => window.innerHeight * 0.42,
        opacity: 0,
      });
      gsap.set(subtitleRef.current, {
        y: 22,
        opacity: 0,
      });
      gsap.set(backdropRef.current, { opacity: 1 });

      master
        // 0.05s – 1.2s: Name rises smoothly into center
        .to(nameRef.current, {
          y: 0,
          opacity: 1,
          duration: 1.15,
          ease: 'power3.out',
        }, 0.05)
        // 1.1s – 1.8s: Cyan FOREX TRADER subtitle fades in smoothly below
        .to(subtitleRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.68,
          ease: 'power2.out',
        }, 1.1)
        // 1.8s – 3.15s: Hold cleanly on pure black screen
        // 3.15s – 4.0s: Fade text & black backdrop out as portfolio sequence starts
        .call(triggerReveal, null, 3.15)
        .to([nameRef.current, subtitleRef.current], {
          opacity: 0,
          y: -14,
          duration: 0.6,
          ease: 'power2.inOut',
        }, 3.15)
        .to(backdropRef.current, {
          opacity: 0,
          duration: 0.78,
          ease: 'power2.inOut',
        }, 3.22)
        .set({}, {}, 4.0);
    }, overlayRef);

    return () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
      ctx.revert();
    };
  }, [finishIntro, triggerReveal]);

  return (
    <div
      ref={overlayRef}
      className={`ci-overlay${isReleasing ? ' is-releasing' : ''}`}
      role="presentation"
      aria-label="Opening animation introducing Akash Chinnadurai, Forex Trader"
    >
      <div ref={backdropRef} className="ci-backdrop" aria-hidden="true" />

      <div className="ci-title-stage">
        <h1 ref={nameRef} className="ci-name">
          AKASH CHINNADURAI
        </h1>
        <div ref={subtitleRef} className="ci-subtitle">
          FOREX TRADER
        </div>
      </div>

      {!isReleasing && (
        <button
          type="button"
          className="ci-skip-btn"
          onClick={handleSkip}
          aria-label="Skip opening animation"
        >
          <span>Skip Intro</span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 4l10 8-10 8V4z" />
            <line x1="19" y1="5" x2="19" y2="19" />
          </svg>
        </button>
      )}
    </div>
  );
}
