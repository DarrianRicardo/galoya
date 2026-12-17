import { BotanicalBackground } from './BotanicalBackground';
import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { IMAGES, PageRoute } from '../data/galOyaData';
import { SecondaryButton, SlideText, StaggerHeading } from './MotionPrimitives';

interface AboutGallerySectionProps {
  onNavigate: (route: PageRoute) => void;
  onOpenLightbox: (item: { src: string; alt: string }) => void;
}

const LEFT_PHOTOS = [
  { src: IMAGES.riverSafari, alt: 'Outrigger boat crossing Gal Oya lake with wild elephants' },
  { src: IMAGES.villageHearth, alt: 'Clay-pot feast served on fresh lotus leaves' },
  { src: IMAGES.hutInterior, alt: 'Teakwood veranda overlooking green paddy fields' },
  { src: IMAGES.herbalAyurveda, alt: 'Stone herbal bath beneath Kumbuk forest canopy' },
  { src: IMAGES.harvestGathering, alt: 'Lantern-lit dinner on earthen paddy bund' },
  { src: IMAGES.heroPaddyHuts, alt: 'Thatched mud huts in golden sunrise terraces' },
  { src: IMAGES.hutInterior, alt: 'Handloom cotton bedding and brass oil lamp' },
  { src: IMAGES.villageHearth, alt: 'Warm evening glow inside the kamatha pavilion' },
];

const RIGHT_PHOTOS = [
  { src: IMAGES.villageHearth, alt: 'Kamatha village dining under woven palm eaves' },
  { src: IMAGES.hutInterior, alt: 'Woven bamboo blinds and cane veranda chairs' },
  { src: IMAGES.heroPaddyHuts, alt: 'Aerial view of Gal Oya paddy huts at dawn' },
  { src: IMAGES.harvestGathering, alt: 'Twilight lantern gathering by the rice fields' },
  { src: IMAGES.riverSafari, alt: 'Misty morning boat ride on Senanayake Samudraya' },
  { src: IMAGES.herbalAyurveda, alt: 'Ayurveda meditation deck by the forest brook' },
  { src: IMAGES.villageHearth, alt: 'Handloom table setting with brass lamps' },
  { src: IMAGES.riverSafari, alt: 'Wild Asian elephants along the reservoir shore' },
];

function GalleryThumb({
  src,
  alt,
  className,
  onClick,
}: {
  src: string;
  alt: string;
  className: string;
  onClick: () => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View photo: ${alt}`}
      className={`group relative overflow-hidden bg-[#20372f] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c89d54] ${className}`}
    >
      {!failed ? (
        <img loading="lazy" decoding="async"
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-[#20372f] to-[#46665b]" />
      )}
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[#20372f]/0 group-hover:bg-[#20372f]/20 transition-colors"
      />
    </button>
  );
}

export function AboutGallerySection({
  onNavigate,
  onOpenLightbox,
}: AboutGallerySectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.35,
    restDelta: 0.001,
  });

  const columnDownY = useTransform(smoothProgress, [0, 1], [-64, 64]);
  const columnUpY = useTransform(smoothProgress, [0, 1], [64, -64]);

  const leftColA = LEFT_PHOTOS.filter((_, idx) => idx % 2 === 0);
  const leftColB = LEFT_PHOTOS.filter((_, idx) => idx % 2 === 1);
  const rightColA = RIGHT_PHOTOS.filter((_, idx) => idx % 2 === 0);
  const rightColB = RIGHT_PHOTOS.filter((_, idx) => idx % 2 === 1);

  return (
    <section
      ref={sectionRef}
      aria-label="Village Sanctuary Story"
      className="relative py-24 md:py-40 bg-[#f2f2ee] overflow-hidden"
    >
      <BotanicalBackground placement="about" />
      {/* Desktop Split Scroll-Driven Flanking Tracks + Centered Editorial Message */}
      <div className="relative z-10 hidden lg:flex items-center justify-between gap-6 w-full max-w-[1600px] mx-auto px-4">
        <div className="w-[34%] grid grid-cols-2 gap-3 shrink-0">
          <motion.div
            data-testid="about-parallax-col"
            style={prefersReduced ? undefined : { y: columnDownY }}
            className="flex flex-col gap-3 will-change-transform transform-gpu"
          >
            {leftColA.map((photo, idx) => (
              <GalleryThumb
                key={idx}
                src={photo.src}
                alt={photo.alt}
                onClick={() => onOpenLightbox(photo)}
                className="aspect-[4/3] w-full"
              />
            ))}
          </motion.div>
          <motion.div
            data-testid="about-parallax-col"
            style={prefersReduced ? undefined : { y: columnUpY }}
            className="flex flex-col gap-3 will-change-transform transform-gpu"
          >
            {leftColB.map((photo, idx) => (
              <GalleryThumb
                key={idx}
                src={photo.src}
                alt={photo.alt}
                onClick={() => onOpenLightbox(photo)}
                className="aspect-[4/3] w-full"
              />
            ))}
          </motion.div>
        </div>

        <div className="w-[30%] px-6 flex flex-col items-center text-center shrink-0">
          <StaggerHeading
            text={'One Living Valley\nFive Paddy Hideaways'}
            as="h2"
            className="text-4xl xl:text-[50px] font-medium leading-[1.12] text-[#2e4343]"
          />
          <SlideText delay={0.12} className="mt-6">
            <p className="text-[15px] leading-[1.65] text-[#2e4343]/85 max-w-[36ch]">
              Wake to peacocks calling across flooded terraces, share tea along the earthen bunds, and return to the quiet rhythm of rural eastern Sri Lanka.
            </p>
          </SlideText>
          <SlideText delay={0.22} className="mt-8">
            <SecondaryButton
              label="Know More About Us"
              variant="dark"
              onClick={() => onNavigate('/about')}
            />
          </SlideText>
        </div>

        <div className="w-[34%] grid grid-cols-2 gap-3 shrink-0">
          <motion.div
            data-testid="about-parallax-col"
            style={prefersReduced ? undefined : { y: columnDownY }}
            className="flex flex-col gap-3 will-change-transform transform-gpu"
          >
            {rightColA.map((photo, idx) => (
              <GalleryThumb
                key={idx}
                src={photo.src}
                alt={photo.alt}
                onClick={() => onOpenLightbox(photo)}
                className="aspect-[4/3] w-full"
              />
            ))}
          </motion.div>
          <motion.div
            data-testid="about-parallax-col"
            style={prefersReduced ? undefined : { y: columnUpY }}
            className="flex flex-col gap-3 will-change-transform transform-gpu"
          >
            {rightColB.map((photo, idx) => (
              <GalleryThumb
                key={idx}
                src={photo.src}
                alt={photo.alt}
                onClick={() => onOpenLightbox(photo)}
                className="aspect-[4/3] w-full"
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Tablet & Mobile Flow Layout */}
      <div className="relative z-10 lg:hidden max-w-[1140px] mx-auto px-6 flex flex-col items-center text-center">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full mb-10">
          {LEFT_PHOTOS.slice(0, 4).map((photo, idx) => (
            <GalleryThumb
              key={idx}
              src={photo.src}
              alt={photo.alt}
              onClick={() => onOpenLightbox(photo)}
              className="aspect-[4/3] w-full"
            />
          ))}
        </div>

        <StaggerHeading
          text={'One Living Valley\nFive Paddy Hideaways'}
          as="h2"
          className="text-4xl md:text-5xl font-medium leading-[1.12] text-[#2e4343]"
        />
        <SlideText delay={0.1} className="mt-5">
          <p className="text-[15px] leading-[1.6] text-[#2e4343]/85 max-w-[44ch]">
            Wake to peacocks calling across flooded terraces, share tea along the earthen bunds, and return to the quiet rhythm of rural eastern Sri Lanka.
          </p>
        </SlideText>
        <SlideText delay={0.2} className="mt-7">
          <SecondaryButton
            label="Know More About Us"
            variant="dark"
            onClick={() => onNavigate('/about')}
          />
        </SlideText>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full mt-10">
          {RIGHT_PHOTOS.slice(0, 4).map((photo, idx) => (
            <GalleryThumb
              key={idx}
              src={photo.src}
              alt={photo.alt}
              onClick={() => onOpenLightbox(photo)}
              className="aspect-[4/3] w-full"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
