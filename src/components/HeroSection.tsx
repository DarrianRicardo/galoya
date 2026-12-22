import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { IMAGES, PageRoute, VIDEOS } from '../data/galOyaData';
import { PrimaryButton } from './MotionPrimitives';
import { Navbar } from './Navbar';
import { BotanicalBackground } from './BotanicalBackground';

interface HeroSectionProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, section?: string) => void;
  skipIntro?: boolean;
}

const LEFT_LETTERS = ['G', 'A', 'L'];
const RIGHT_LETTERS = ['O', 'Y', 'A'];
const EASE_TEXT: [number, number, number, number] = [0.22, 1, 0.36, 1];
// Gentle in-out curve for the full-screen expansion (no abrupt start).
const EASE_EXPAND: [number, number, number, number] = [0.65, 0, 0.25, 1];

export function HeroSection({
  currentRoute,
  onNavigate,
  skipIntro = false,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const instant = Boolean(skipIntro || prefersReduced);
  const sectionRef = useRef<HTMLElement>(null);
  const videoHostRef = useRef<HTMLDivElement>(null);
  const [saveData] = useState(
    () =>
      typeof navigator !== 'undefined' &&
      Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)
  );
  const [videoError, setVideoError] = useState(false);

  // Phases: 0 = letters rising, 1 = center box opening, 2 = full-bleed expanded, 3 = hero copy settled
  const [phase, setPhase] = useState<number>(instant ? 3 : 0);

  useEffect(() => {
    const hostEl = videoHostRef.current;
    const sectionEl = sectionRef.current;
    if (!hostEl || !sectionEl || prefersReduced || saveData) return;

    // index.html starts downloading the video before the JS bundle loads; adopt that element so
    // playback can begin as soon as React renders, instead of only then starting the download.
    // It stays on window so returning to the home page reuses what is already buffered.
    const win = window as Window & { __heroVideo?: HTMLVideoElement };
    let videoEl = win.__heroVideo;
    if (!videoEl || videoEl.error) {
      videoEl = document.createElement('video');
      videoEl.src = VIDEOS.heroAerial;
      videoEl.poster = VIDEOS.heroAerialPoster;
      videoEl.preload = 'auto';
      videoEl.loop = true;
      videoEl.autoplay = true;
      win.__heroVideo = videoEl;
    }
    videoEl.muted = true;
    videoEl.defaultMuted = true;
    videoEl.setAttribute('muted', '');
    videoEl.playsInline = true;
    videoEl.setAttribute('playsinline', '');
    videoEl.disablePictureInPicture = true;
    videoEl.dataset.testid = 'hero-bg-video';
    videoEl.setAttribute('aria-label', 'Aerial view of emerald rice paddies and forested valley hills in Gal Oya');
    videoEl.className = 'w-[100vw] h-[100dvh] max-w-none shrink-0 object-cover will-change-transform transform-gpu';
    hostEl.appendChild(videoEl);
    const video = videoEl;

    const onError = () => setVideoError(true);
    video.addEventListener('error', onError);

    // A refused or interrupted play() is not a broken video: keep the video and retry later,
    // instead of swapping it for a still image.
    const play = () => { video.play().catch(() => {}); };
    play();

    // Keep the loop going even if a browser stops at the end or pauses it in the background.
    const restart = () => { video.currentTime = 0; play(); };
    let inView = true;
    const resumeIfVisible = () => { if (!document.hidden && inView) play(); };
    video.addEventListener('ended', restart);
    document.addEventListener('visibilitychange', resumeIfVisible);

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) {
        video.pause();
      } else {
        play();
      }
    });
    observer.observe(sectionEl);
    return () => {
      observer.disconnect();
      video.pause();
      video.removeEventListener('error', onError);
      video.removeEventListener('ended', restart);
      document.removeEventListener('visibilitychange', resumeIfVisible);
      video.remove();
    };
  }, [prefersReduced, saveData]);

  // The GAL OYA intro works like a loading screen: hold the page still until the transition finishes.
  const introPlaying = !instant && phase < 3;
  useEffect(() => {
    if (!introPlaying) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    window.scrollTo(0, 0);
    const block = (event: Event) => event.preventDefault();
    const blockKeys = (event: KeyboardEvent) => {
      if ([' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) event.preventDefault();
    };
    window.addEventListener('wheel', block, { passive: false });
    window.addEventListener('touchmove', block, { passive: false });
    window.addEventListener('keydown', blockKeys);
    return () => {
      root.style.overflow = previousOverflow;
      window.removeEventListener('wheel', block);
      window.removeEventListener('touchmove', block);
      window.removeEventListener('keydown', blockKeys);
    };
  }, [introPlaying]);

  useEffect(() => {
    if (instant) {
      setPhase(3);
      return;
    }
    // Let GAL OYA finish rising and hold it on screen before the box opens.
    const HOLD_MS = 450;
    const t1 = window.setTimeout(() => setPhase(1), HOLD_MS);
    // Start the full-screen expansion once the first opening has settled, so the motion never stalls mid-way.
    const t2 = window.setTimeout(() => setPhase(2), HOLD_MS + 560);
    const t3 = window.setTimeout(() => setPhase(3), HOLD_MS + 1300);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [instant]);

  return (
    <section
      ref={sectionRef}
      aria-label="Gal Oya Paddy Huts Hero"
      className="relative w-full min-h-[100dvh] bg-[#faf9f5] text-white overflow-hidden flex flex-col justify-between"
    >
      {/* Navbar appears once the video has filled the screen (white text would vanish on the cream intro) */}
      <motion.div
        className="relative z-[45]"
        initial={instant ? false : { opacity: 0 }}
        animate={{ opacity: phase >= 3 ? 1 : 0 }}
        transition={{ duration: 0.6, ease: EASE_TEXT }}
        style={{ pointerEvents: phase >= 3 ? 'auto' : 'none' }}
      >
        <Navbar
          currentRoute={currentRoute}
          onNavigate={onNavigate}
          variant="overlay"
        />
      </motion.div>

      {/* Swaying botanical frame (same animation as the footer), behind the GAL OYA intro */}
      <BotanicalBackground placement="hero" />

      {/* Signature Expanding Center Hero Reveal */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
        aria-hidden="true"
      >
        <div className="relative font-heading uppercase text-[#20372f] flex items-center justify-center whitespace-nowrap leading-[0.75] text-[clamp(3.25rem,11.5vw,11.5rem)]">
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
            transition={
              phase >= 2
                ? { duration: 1.3, ease: EASE_EXPAND }
                : { duration: 0.6, ease: EASE_TEXT }
            }
          >
            {!videoError && !prefersReduced && !saveData ? (
              // The <video> is attached here by the effect above (see index.html).
              <div
                ref={videoHostRef}
                className="relative w-[100vw] h-[100dvh] max-w-none shrink-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${VIDEOS.heroAerialPoster})` }}
              />
            ) : (
              <img
                src={IMAGES.hutsLanternPathway}
                alt="Gal Oya Paddy Huts and lantern-lit paths among green rice fields at dusk"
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
              x: phase >= 1 ? '-0.16em' : '-0.12em',
              opacity: phase >= 2 ? 0 : 1,
            }}
            transition={{ duration: 1.1, ease: EASE_EXPAND }}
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
              x: phase >= 1 ? '0.16em' : '0.12em',
              opacity: phase >= 2 ? 0 : 1,
            }}
            transition={{ duration: 1.1, ease: EASE_EXPAND }}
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
              onClick={() => onNavigate('/accommodation')}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
