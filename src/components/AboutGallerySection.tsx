import { BotanicalBackground } from './BotanicalBackground';
import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ACCOMMODATION_IMAGES, IMAGES, PROPERTY_IMAGES, type PageRoute } from '../data/galOyaData';
import { SecondaryButton, SlideText, StaggerHeading } from './MotionPrimitives';

interface AboutGallerySectionProps {
  onNavigate: (route: PageRoute) => void;
  onOpenLightbox: (item: { src: string; alt: string }) => void;
}

const LEFT_PHOTOS = [
  { src: IMAGES.hutsLanternPathway, alt: 'The huts and lantern-lit paths at dusk' },
  { src: PROPERTY_IMAGES.diningPavilionWide, alt: 'Open dining pavilion looking out to the rice fields' },
  { src: PROPERTY_IMAGES.bedroomDaylight, alt: 'Tent bedroom open to the paddy fields' },
  { src: PROPERTY_IMAGES.gardenPond, alt: 'Stepping stones around the garden pond' },
  { src: ACCOMMODATION_IMAGES.tentsAtNight, alt: 'The tented huts lit up at night' },
  { src: PROPERTY_IMAGES.clayHearth, alt: 'Clay pots on the wood-fired hearth' },
  { src: PROPERTY_IMAGES.loungeArea, alt: 'Rattan chairs in the open-sided lounge' },
  { src: ACCOMMODATION_IMAGES.tentsDaytime, alt: 'A farmer ploughing beside the huts' },
];

const RIGHT_PHOTOS = [
  { src: PROPERTY_IMAGES.gateSign, alt: 'The carved Gal Oya Paddy Huts sign on the gate' },
  { src: IMAGES.wildlifeElephants, alt: 'Wild elephants at the edge of the lake' },
  { src: PROPERTY_IMAGES.diningTableSet, alt: 'Dining table set with clay cups' },
  { src: ACCOMMODATION_IMAGES.bedroom, alt: 'Tent bedroom glowing with rattan lamps' },
  { src: IMAGES.paddyFieldsPanorama, alt: 'Wide view across the paddy fields' },
  { src: PROPERTY_IMAGES.clayHouse, alt: 'The ochre clay-plastered house' },
  { src: ACCOMMODATION_IMAGES.diningPavilion, alt: 'Dining table overlooking the fields and huts' },
  { src: IMAGES.propertyAerial, alt: 'The property seen from above' },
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
