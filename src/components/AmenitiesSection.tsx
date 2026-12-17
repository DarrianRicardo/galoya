import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageRoute, VILLAGE_AMENITIES } from '../data/galOyaData';
import { PrimaryButton, SlideText, StaggerHeading } from './MotionPrimitives';

interface AmenitiesSectionProps {
  onNavigate: (route: PageRoute) => void;
}

export function AmenitiesSection({ onNavigate }: AmenitiesSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeAmenity = VILLAGE_AMENITIES[activeIdx];

  return (
    <section
      aria-label="Village Amenities"
      className="bg-[#faf9f5] py-24 md:py-36 px-6 md:px-10"
    >
      <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">
        <div className="relative w-full aspect-[4/5] lg:h-[760px] lg:aspect-auto overflow-hidden bg-[#20372f]">
          <AnimatePresence mode="sync">
            <motion.img loading="lazy" decoding="async"
              key={activeAmenity.id}
              src={activeAmenity.image}
              alt={activeAmenity.alt}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#182322]/90 via-[#182322]/45 to-transparent text-white">
            <p className="text-xs uppercase tracking-[0.14em] text-[#c89d54]">
              {activeAmenity.subtitle}
            </p>
            <p className="text-sm text-white/90 mt-1 max-w-md">
              {activeAmenity.description}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start">
          <SlideText>
            <p className="text-xs md:text-sm uppercase tracking-[0.16em] text-[#46665b] mb-3">
              Village Amenities
            </p>
          </SlideText>
          <StaggerHeading
            text="Rooted in heritage, shaped for quiet comfort"
            as="h2"
            className="text-3xl md:text-[50px] font-medium leading-[1.15] text-[#2e4343] mb-5"
          />
          <SlideText delay={0.1}>
            <p className="text-[15px] md:text-base leading-[1.6] text-[#2e4343]/80 mb-8 max-w-[46ch]">
              Inspired by traditional Sinhalese tank-village life, each corner honors natural clay, forest botanicals, and unhurried hospitality.
            </p>
          </SlideText>

          <div className="w-full flex flex-col">
            {VILLAGE_AMENITIES.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isActive}
                  className={`w-full py-5 border-b border-[#2e4343]/15 flex items-center gap-3 text-left font-heading text-2xl md:text-[28px] leading-[1.2] transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c89d54] ${
                    isActive
                      ? 'pl-5 text-[#20372f]'
                      : 'pl-0 text-[#2e4343]/75 hover:pl-5 hover:text-[#20372f]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-2.5 h-2.5 rounded-full shrink-0 transition-transform duration-300 ${
                      isActive ? 'bg-[#c89d54] scale-110' : 'bg-[#46665b]/60'
                    }`}
                  />
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-10">
            <PrimaryButton
              label="Explore Gal Oya Life"
              variant="outline-green"
              onClick={() => onNavigate('/seasonal-experiences')}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
