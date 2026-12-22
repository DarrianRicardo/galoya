import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { HOME_STAY_SLIDES, IMAGES, type PageRoute } from '../data/galOyaData';
import { SecondaryButton, SlideText, StaggerHeading } from './MotionPrimitives';
import { wrapIndex } from '../utils/helpers';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HideawaysSection({ onNavigate }: { onNavigate: (route: PageRoute, section?: string) => void }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const reduced = useReducedMotion();
  const current = HOME_STAY_SLIDES[slideIdx];
  const total = HOME_STAY_SLIDES.length;

  const handlePrev = () => setSlideIdx((prev) => wrapIndex(prev - 1, total));
  const handleNext = () => setSlideIdx((prev) => wrapIndex(prev + 1, total));

  return (
    <section
      id="huts"
      aria-label="Paddy Hideaways"
      className="relative isolate overflow-hidden bg-[#172a24] px-6 py-16 text-white md:px-10 md:py-24"
    >
      {/* Background: deep green gradient, soft gold light, fine grain and a faint leaf engraving */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#21392f_0%,#182c25_45%,#12211c_100%)]" />
        <div className="absolute -left-[15%] -top-[25%] h-[70%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgba(240,199,120,0.13),transparent)]" />
        <div className="absolute -bottom-[30%] -right-[10%] h-[80%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgba(70,102,91,0.45),transparent)]" />
        <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay [background-image:url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E&quot;)]" />
        <img
          src={IMAGES.botanicalLeaf}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute -bottom-16 -right-20 w-[clamp(320px,42vw,680px)] select-none opacity-[0.09] mix-blend-screen"
        />
        <img
          src={IMAGES.botanicalLeaf}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute -left-24 -top-20 hidden w-[clamp(220px,24vw,380px)] -scale-x-100 rotate-[160deg] select-none opacity-[0.05] mix-blend-screen md:block"
        />
        {/* Thin gold hairlines framing the section */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c89d54]/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#c89d54]/40 to-transparent" />
      </div>

      <div className="mx-auto max-w-[1200px]">
        {/* Header */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[620px]">
            <p className="mb-5 flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-[#f0c778]">
              <span aria-hidden="true" className="h-px w-10 bg-current" />
              Accommodation
            </p>
            <StaggerHeading
              text="Paddy Hideaways"
              as="h2"
              className="mb-4 text-4xl font-medium leading-[1.08] text-white md:text-[56px]"
            />
            <SlideText>
              <p className="text-[15px] leading-[1.8] text-white/80 md:text-[17px]">
                Spacious tented huts beside the paddies, each with a proper bed, a private bathroom and a veranda
                looking over the fields.
              </p>
            </SlideText>
          </div>
          <div className="shrink-0 md:pb-2">
            <SecondaryButton label="View Accommodation" variant="white" onClick={() => onNavigate('/accommodation')} />
          </div>
        </div>

        {/* Slide: big photo + text */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 md:mt-12 lg:grid-cols-12 lg:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#182822] lg:col-span-7 lg:aspect-[16/10]">
            <AnimatePresence initial={false} mode="sync">
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.alt}
                loading="lazy"
                decoding="async"
                initial={reduced ? false : { opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#c89d54] tabular-nums">
              {String(slideIdx + 1).padStart(2, '0')}
              <span className="mx-2 text-white/30">/</span>
              {String(total).padStart(2, '0')}
            </p>

            <div className="relative mt-4 min-h-[175px] sm:min-h-[160px]" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <p className="text-[11px] uppercase tracking-[0.2em] text-white/55">{current.kicker}</p>
                  <h3 className="mt-3 font-heading text-3xl font-medium leading-[1.15] text-white md:text-[40px]">
                    {current.title}
                  </h3>
                  <p className="mt-5 max-w-[42ch] text-[15px] leading-[1.8] text-white/75">{current.description}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Arrows */}
            <div className="mt-6 flex items-center gap-4">
              {[
                { label: 'Previous photo', onClick: handlePrev, path: 'M8.33333 0L0 8.33333L8.33333 16.6667V0Z' },
                { label: 'Next photo', onClick: handleNext, path: 'M0 16.666L8.33333 8.33268L0 -0.00065L0 16.666Z' },
              ].map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  onClick={btn.onClick}
                  aria-label={btn.label}
                  className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-white/35 text-white transition-colors hover:bg-white hover:text-[#20372f] focus-visible:outline-2 focus-visible:outline-[#c89d54]"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 17" fill="none" className="h-4 w-2.5" aria-hidden="true">
                    <path d={btn.path} fill="currentColor" />
                  </svg>
                </button>
              ))}
            </div>

            {/* Thumbnails */}
            <ul className="mt-8 grid grid-cols-5 gap-2.5 md:mt-10 md:gap-3" aria-label="Choose a photo">
              {HOME_STAY_SLIDES.map((slide, idx) => {
                const active = idx === slideIdx;
                return (
                  <li key={slide.id}>
                    <button
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Show ${slide.kicker}`}
                      aria-current={active ? 'true' : undefined}
                      className={`group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c89d54] ${
                        active ? 'ring-2 ring-[#c89d54] ring-offset-2 ring-offset-[#20372f]' : ''
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-cover transition-all duration-500 ${
                          active ? 'opacity-100' : 'opacity-45 group-hover:opacity-80'
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
