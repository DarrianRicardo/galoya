import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { PageRoute, SEASONAL_EXPERIENCES } from '../data/galOyaData';
import { SecondaryButton, SlideText, StaggerHeading } from './MotionPrimitives';
import { ExperienceCard } from './ExperienceCard';
import { wrapIndex } from '../utils/helpers';

interface ExperiencesSectionProps {
  onNavigate: (route: PageRoute) => void;
}

export function ExperiencesSection({ onNavigate }: ExperiencesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollToSlide = (nextIdx: number) => {
    const wrapped = wrapIndex(nextIdx, SEASONAL_EXPERIENCES.length);
    setActiveIndex(wrapped);
    if (trackRef.current) {
      const cardEl = trackRef.current.children[wrapped] as HTMLElement | undefined;
      if (cardEl) {
        trackRef.current.scrollTo({
          left: cardEl.offsetLeft,
          behavior: 'smooth',
        });
      }
    }
  };

  return (
    <section
      aria-label="Seasonal Experiences"
      className="py-24 md:py-36 px-6 md:px-10 bg-[#faf9f5] overflow-hidden"
    >
      <div className="max-w-[1140px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 md:mb-16">
          <div className="max-w-[520px]">
            <StaggerHeading
              text="Seasonal Experiences"
              as="h2"
              className="text-4xl md:text-[56px] font-medium leading-[1.1] text-[#2e4343]"
            />
          </div>
          <div className="max-w-[460px] flex flex-col items-start gap-5">
            <SlideText>
              <p className="text-[15px] md:text-base leading-[1.6] text-[#2e4343]/85">
                Paddle across misted reservoirs at sunrise, walk ancient paddy bunds with village farmers, or dine by brass lantern light beneath the Nilgala ridge.
              </p>
            </SlideText>
            <SlideText delay={0.14}>
              <SecondaryButton
                label="Explore our experiences"
                variant="dark"
                onClick={() => onNavigate('/seasonal-experiences')}
              />
            </SlideText>
          </div>
        </div>

        {/* Counter + Triangular Navigation Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-xs tracking-[0.2em] uppercase text-[#46665b] tabular-nums">
            <span className="font-semibold text-[#20372f]">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>
            <span className="mx-2 text-[#2e4343]/35">/</span>
            <span>{String(SEASONAL_EXPERIENCES.length).padStart(2, '0')}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              aria-label="Previous seasonal experience"
              className="w-12 h-12 rounded-full bg-[#e8eaea] text-[#20372f] hover:bg-[#2e4343] hover:text-white transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c89d54]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 17" fill="none" className="w-2.5 h-4">
                <path d="M8.33333 0L0 8.33333L8.33333 16.6667V0Z" fill="currentColor" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              aria-label="Next seasonal experience"
              className="w-12 h-12 rounded-full bg-[#e8eaea] text-[#20372f] hover:bg-[#2e4343] hover:text-white transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c89d54]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 17" fill="none" className="w-2.5 h-4">
                <path d="M0 16.666L8.33333 8.33268L0 -0.00065L0 16.666Z" fill="currentColor" />
              </svg>
            </button>
          </div>
        </div>

        {/* Horizontal 3-up / Snap Carousel Track */}
        <motion.div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SEASONAL_EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="w-[82vw] sm:w-[46vw] lg:w-[364px] shrink-0 snap-start"
            >
              <ExperienceCard
                title={exp.title}
                kicker={exp.category}
                description={exp.description}
                image={exp.image}
                imagePosition={exp.imagePosition}
                alt={exp.alt}
                ctaLabel="Explore"
                onExplore={() => onNavigate(exp.route)}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
