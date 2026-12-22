import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SecondaryButton } from './MotionPrimitives';

interface ExperienceCardProps {
  title: string;
  description?: string;
  kicker?: string;
  image: string;
  imagePosition?: string;
  alt: string;
  ctaLabel?: string;
  onExplore: () => void;
  variant?: 'experience' | 'journal';
}

const EASE_CARD: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ExperienceCard({
  title,
  description,
  kicker,
  image,
  imagePosition,
  alt,
  ctaLabel = 'Explore',
  onExplore,
  variant = 'experience',
}: ExperienceCardProps) {
  const [hovered, setHovered] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
      className="relative w-full aspect-[364/530] overflow-hidden bg-[#20372f] group select-none"
    >
      {/* Background Photo positioned absolutely beneath card content */}
      {!imgFailed ? (
        <motion.img loading="lazy" decoding="async"
          src={image}
          style={{ objectPosition: imagePosition }}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
          initial={prefersReduced ? false : { scale: 1.08 }}
          animate={{ scale: hovered ? 1.05 : 1 }}
          transition={{ duration: 0.85, ease: EASE_CARD }}
        />
      ) : (
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#20372f] to-[#46665b]" />
      )}

      {/* Deep Contrast Gradient Overlay */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-full pointer-events-none bg-gradient-to-b from-black/0 via-[#15201e]/60 to-[#111a18]/95"
        animate={prefersReduced ? undefined : { y: hovered ? '0%' : '14%' }}
        transition={{ duration: 0.6, ease: EASE_CARD }}
      />

      {/* Card Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-8 text-white">
        {kicker && (
          <p className="text-xs uppercase tracking-[0.14em] text-[#c89d54] mb-2">
            {kicker}
          </p>
        )}

        <h3
          className={`font-heading font-medium text-white leading-[1.2] [text-wrap:balance] ${
            variant === 'journal' ? 'text-2xl md:text-[26px]' : 'text-3xl md:text-[34px]'
          }`}
        >
          {title}
        </h3>

        {description && (
          <motion.div
            initial={false}
            animate={
              prefersReduced
                ? { height: 'auto', opacity: 1, marginTop: 12 }
                : hovered
                ? { height: 'auto', opacity: 1, marginTop: 12 }
                : { height: 0, opacity: 0, marginTop: 0 }
            }
            transition={{ duration: 0.5, ease: EASE_CARD }}
            className="overflow-hidden max-md:!h-auto max-md:!opacity-100 max-md:!mt-3"
          >
            <p className="text-sm leading-relaxed text-white/85">
              {description}
            </p>
          </motion.div>
        )}

        <div className="mt-4">
          <SecondaryButton
            label={ctaLabel}
            variant="white"
            onClick={onExplore}
          />
        </div>
      </div>
    </motion.article>
  );
}
