import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { IMAGES, PageRoute, VIDEOS } from '../data/galOyaData';
import { PrimaryButton } from './MotionPrimitives';
import { Navbar } from './Navbar';

interface HeroSectionProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, section?: string) => void;
  onOpenReservation: () => void;
  skipIntro?: boolean;
}

const LEFT_LETTERS = ['G', 'A', 'L'];
const RIGHT_LETTERS = ['O', 'Y', 'A'];
const EASE_HERO: [number, number, number, number] = [0.76, 0, 0.24, 1];
const EASE_TEXT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection({
  currentRoute,
  onNavigate,
  onOpenReservation,
  skipIntro = false,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const instant = Boolean(skipIntro || prefersReduced);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);

  // Phases: 0 = letters rising, 1 = center box opening, 2 = full-bleed expanded, 3 = hero copy settled
  const [phase, setPhase] = useState<number>(instant ? 3 : 0);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if ((navigator as Navigator & {connection?: {saveData?: boolean}}).connection?.saveData) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        videoEl.pause();
      } else if (videoEl.getAttribute('src')) {
        videoEl.play().catch(() => setVideoError(true));
      } else if (phase === 3) {
        videoEl.src = VIDEOS.heroAerial;
        videoEl.play().catch(() => setVideoError(true));
      }
    });
    observer.observe(videoEl);
    return () => observer.disconnect();
  }, [prefersReduced, phase]);

  useEffect(() => {
    if (instant) {
      setPhase(3);
      return;
    }
    const t1 = window.setTimeout(() => setPhase(1), 280);
    const t2 = window.setTimeout(() => setPhase(2), 760);
    const t3 = window.setTimeout(() => setPhase(3), 1250);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [instant]);

  return (
    <section
      aria-label="Gal Oya Paddy Huts Hero"
      className="relative w-full min-h-[100dvh] forest-contour-bg text-white overflow-hidden flex flex-col justify-between"
    >
      <Navbar
        currentRoute={currentRoute}
        onNavigate={onNavigate}
        onOpenReservation={onOpenReservation}
        variant="overlay"
      />

      {/* Signature Expanding Center Hero Reveal */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
        aria-hidden="true"
      >
        <div className="relative font-heading uppercase text-white flex items-center justify-center whitespace-nowrap leading-[0.75] text-[clamp(3.25rem,11.5vw,11.5rem)]">
          {/* Center Growing Visual Box */}
          <motion.div
            className="relative flex items-center justify-center overflow-hidden bg-[#182322] shrink-0"
            initial={
              instant
                ? { width: '100vw', height: '100dvh' }
                : { width: '0em', height: '0.78em' }
            }
            animate={
              phase === 0
                ? { width: '0em', height: '0.78em' }
                : phase === 1
                ? { width: '1.18em', height: '0.78em' }
                : { width: '100vw', height: '100dvh' }
            }
            transition={{
              duration: phase >= 2 ? 1.15 : 0.95,
              ease: EASE_HERO,
            }}
          >
            {!videoError && !prefersReduced ? (
              <video
                ref={videoRef}
                data-testid="hero-bg-video"
                poster={IMAGES.heroPaddyHuts}
                
                muted
                loop
                playsInline
                preload="none"
                disablePictureInPicture
                onError={() => setVideoError(true)}
                aria-label="Aerial view of emerald rice paddies and forested valley hills in Gal Oya"
                className="w-[100vw] h-[100dvh] max-w-none shrink-0 object-cover will-change-transform transform-gpu"
              />
            ) : (
              <img
                src={IMAGES.heroPaddyHuts}
                alt="Traditional thatched Gal Oya Paddy Huts raised on stilts above golden-lit rice fields"
                referrerPolicy="no-referrer"
                className="w-[100vw] h-[100dvh] max-w-none shrink-0 object-cover"
              />
            )}
            <div className="absolute inset-x-0 top-0 h-52 bg-gradient-to-b from-[#182322]/90 via-[#182322]/40 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#182322]/90 via-[#182322]/30 to-transparent pointer-events-none" />
          </motion.div>

          {/* Left Wordmark Split: GAL */}
          <motion.div
            className="absolute right-full top-1/2 -translate-y-1/2 flex justify-end overflow-hidden pr-1 md:pr-2"
            animate={{
              x: phase >= 1 ? '-0.08em' : '0em',
              opacity: phase >= 2 ? 0 : 1,
            }}
            transition={{ duration: 0.9, ease: EASE_HERO }}
          >
            {LEFT_LETTERS.map((letter, idx) => (
              <span key={idx} className="inline-block overflow-hidden">
                <motion.span
                  className="inline-block will-change-transform"
                  initial={instant ? { y: '0%' } : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: 0.85,
                    delay: instant ? 0 : idx * 0.04,
                    ease: EASE_TEXT,
                  }}
                >
                  {letter}
                </motion.span>
              </span>
            ))}
          </motion.div>

          {/* Right Wordmark Split: OYA */}
          <motion.div
            className="absolute left-full top-1/2 -translate-y-1/2 flex justify-start overflow-hidden pl-1 md:pl-2"
            animate={{
              x: phase >= 1 ? '0.08em' : '0em',
              opacity: phase >= 2 ? 0 : 1,
            }}
            transition={{ duration: 0.9, ease: EASE_HERO }}
          >
            {RIGHT_LETTERS.map((letter, idx) => (
              <span key={idx} className="inline-block overflow-hidden">
                <motion.span
                  className="inline-block will-change-transform"
                  initial={instant ? { y: '0%' } : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: 0.85,
                    delay: instant ? 0 : (idx + 3) * 0.04,
                    ease: EASE_TEXT,
                  }}
                >
                  {letter}
                </motion.span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Hero Bottom Foreground Content */}
      <div className="relative z-20 w-full max-w-[1140px] mx-auto px-6 md:px-10 pb-16 md:pb-20 pt-36 mt-auto flex items-end justify-between gap-8">
        <div className="max-w-[590px] flex flex-col items-start gap-5 pr-8 sm:pr-0">
          <div className="overflow-hidden">
            <motion.h1
              className="font-heading font-semibold text-[clamp(2.65rem,5.4vw,5rem)] leading-[1.06] text-white [text-wrap:balance] will-change-transform"
              initial={instant ? { y: '0%' } : { y: '105%' }}
              animate={{ y: phase >= 3 ? '0%' : '105%' }}
              transition={{ duration: 0.95, ease: EASE_TEXT }}
            >
              A Living Paddy Sanctuary
            </motion.h1>
          </div>

          <div className="overflow-hidden">
            <motion.p
              className="text-[15px] md:text-base leading-[1.6] text-white/90 max-w-[54ch] will-change-transform"
              initial={instant ? { y: '0%', opacity: 1 } : { y: '32px', opacity: 0 }}
              animate={{
                y: phase >= 3 ? '0%' : '32px',
                opacity: phase >= 3 ? 1 : 0,
              }}
              transition={{ duration: 0.85, delay: 0.12, ease: EASE_TEXT }}
            >
              Hand-built of earth, timber, and woven palm thatch, Gal Oya Paddy Huts is an intimate Sri Lankan village retreat nestled amidst 45 acres of emerald rice terraces and wild lake borders.
            </motion.p>
          </div>

          <motion.div
            className="pt-2"
            initial={instant ? { y: '0%', opacity: 1 } : { y: '28px', opacity: 0 }}
            animate={{
              y: phase >= 3 ? '0%' : '28px',
              opacity: phase >= 3 ? 1 : 0,
            }}
            transition={{ duration: 0.85, delay: 0.24, ease: EASE_TEXT }}
          >
            <PrimaryButton
              label="Explore The Huts"
              variant="light"
              onClick={() => onNavigate('/', 'huts')}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
