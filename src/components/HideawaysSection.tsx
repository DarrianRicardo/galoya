import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HIDEAWAY_HUTS, IMAGES } from '../data/galOyaData';
import {
  ParallaxImage,
  SecondaryButton,
  SlideText,
  StaggerHeading,
} from './MotionPrimitives';
import { wrapIndex } from '../utils/bookingLogic';

interface HideawaysSectionProps {
  onReserveHut: (hutId: string) => void;
}

export function HideawaysSection({ onReserveHut }: HideawaysSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const currentHut = HIDEAWAY_HUTS[slideIdx];

  const handlePrev = () => {
    setSlideIdx((prev) => wrapIndex(prev - 1, HIDEAWAY_HUTS.length));
  };

  const handleNext = () => {
    setSlideIdx((prev) => wrapIndex(prev + 1, HIDEAWAY_HUTS.length));
  };

  return (
    <section id="huts"
      aria-label="Paddy Hideaways"
      className="forest-contour-bg text-white py-24 md:py-36 px-6 md:px-10"
    >
      <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_2.8fr] gap-10 lg:gap-14 items-start">
        <div className="hidden lg:block w-full aspect-[3/4.6] overflow-hidden">
          <ParallaxImage
            src={IMAGES.hutInterior}
            alt="View of green paddy terraces from inside a Gal Oya wattle-and-daub veranda"
            className="w-full h-full"
          />
        </div>

        <div className="flex flex-col justify-between w-full min-w-0">
          <div className="max-w-[560px]">
            <StaggerHeading
              text="Paddy Hideaways"
              as="h2"
              className="text-4xl md:text-[58px] font-medium leading-[1.12] text-white mb-5"
            />
            <SlideText>
              <p className="text-[15px] md:text-base leading-[1.6] text-white/85 mb-6">
                Every journey deserves an unhurried sanctuary. Crafted by local masons and carpenters, each hut feels like your private homestead beside the fields.
              </p>
            </SlideText>
            <SecondaryButton
              label="Next Hut"
              variant="white"
              onClick={handleNext}
            />
          </div>

          <div className="w-full h-px bg-white/30 my-10" />

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentHut.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-[1fr_1.15fr] gap-8 md:gap-12 items-center"
              >
                <div className="flex flex-col items-start gap-4">
                  <span className="text-sm tracking-[0.14em] text-[#c89d54] tabular-nums">
                    {currentHut.indexLabel}
                  </span>
                  <h3 className="font-heading text-3xl md:text-[38px] font-medium leading-[1.2] text-white">
                    {currentHut.title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-white/80">
                    {currentHut.description}
                  </p>
                  <div className="text-xs text-white/65 tracking-wide tabular-nums">
                    <span>{currentHut.areaSqFt} sq ft</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>Up to {currentHut.maxGuests} guests</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>From ${currentHut.nightlyRateUsd}/night</span>
                  </div>
                  <div className="pt-2 flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => onReserveHut(currentHut.id)}
                      className="text-xs uppercase tracking-[0.12em] text-[#c89d54] hover:text-white transition-colors cursor-pointer py-2"
                    >
                      Reserve Hut →
                    </button>
                  </div>
                </div>

                <div className="w-full aspect-[4/3] overflow-hidden">
                  <motion.img loading="lazy" decoding="async"
                    key={currentHut.image}
                    src={currentHut.image}
                    alt={currentHut.alt}
                    referrerPolicy="no-referrer"
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-4 mt-8">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous paddy hut"
                className="w-12 h-12 rounded-full border border-white/40 text-white hover:bg-white hover:text-[#20372f] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#c89d54]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 17" fill="none" className="w-2.5 h-4">
                  <path d="M8.33333 0L0 8.33333L8.33333 16.6667V0Z" fill="currentColor" />
                </svg>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next paddy hut"
                className="w-12 h-12 rounded-full border border-white/40 text-white hover:bg-white hover:text-[#20372f] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#c89d54]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 17" fill="none" className="w-2.5 h-4">
                  <path d="M0 16.666L8.33333 8.33268L0 -0.00065L0 16.666Z" fill="currentColor" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
