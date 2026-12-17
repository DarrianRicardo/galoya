import React, { useRef, useState } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_FAST_SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface StaggerHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function StaggerHeading({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}: StaggerHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const prefersReduced = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.05 });
  const revealed = Boolean(immediate || prefersReduced || isInView);
  const lines = text.split('\n');
  const Tag = as;

  let charCounter = 0;

  return (
    <Tag ref={ref} className={`[text-wrap:balance] ${className}`} aria-label={text}>
      {lines.map((line, lineIdx) => {
        const words = line.split(' ');
        return (
          <span key={lineIdx} aria-hidden="true" className="block">
            {words.map((word, wordIdx) => {
              const chars = Array.from(word);
              return (
                <span key={wordIdx} className="inline-block whitespace-nowrap">
                  {chars.map((char, cIdx) => {
                    const currentDelay = delay + Math.min(charCounter * 0.012, 0.28);
                    charCounter += 1;
                    if (prefersReduced) {
                      return (
                        <span key={cIdx} className="inline-block">
                          {char}
                        </span>
                      );
                    }
                    return (
                      <span
                        key={cIdx}
                        className="inline-block overflow-hidden align-bottom pt-[0.06em] -mt-[0.06em] pb-[0.16em] -mb-[0.16em]"
                      >
                        <motion.span
                          className="inline-block will-change-transform"
                          initial={immediate ? { y: '0%' } : { y: '115%' }}
                          animate={{ y: revealed ? '0%' : '115%' }}
                          transition={{
                            duration: 0.55,
                            delay: revealed ? currentDelay : 0,
                            ease: EASE_OUT_EXPO,
                          }}
                        >
                          {char}
                        </motion.span>
                      </span>
                    );
                  })}
                  {wordIdx < words.length - 1 && (
                    <span className="inline-block">&nbsp;</span>
                  )}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}

interface SlideTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function SlideText({
  children,
  className = '',
  delay = 0.08,
  immediate = false,
}: SlideTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.05 });
  const revealed = Boolean(immediate || prefersReduced || isInView);

  if (prefersReduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        className="will-change-transform"
        initial={immediate ? { y: '0px', opacity: 1 } : { y: '32px', opacity: 0 }}
        animate={revealed ? { y: '0px', opacity: 1 } : { y: '32px', opacity: 0 }}
        transition={{
          duration: 0.65,
          delay: revealed ? delay : 0,
          ease: EASE_OUT_EXPO,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-16%']);

  if (failed) {
    return (
      <div
        ref={ref}
        className={`bg-gradient-to-br from-[#20372f] via-[#2e4343] to-[#46665b] flex items-center justify-center p-6 text-center text-[#faf9f5]/80 ${className}`}
      >
        <span className="font-heading text-lg">{alt}</span>
      </div>
    );
  }

  return (
    <div ref={ref} className={`overflow-hidden relative ${className}`}>
      <motion.img loading="lazy" decoding="async"
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={prefersReduced ? undefined : { y, scale: 1.22 }}
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

interface PrimaryButtonProps {
  label: string;
  onClick?: () => void;
  variant?: 'light' | 'outline-green' | 'solid-forest';
  className?: string;
  type?: 'button' | 'submit';
}

export function PrimaryButton({
  label,
  onClick,
  variant = 'light',
  className = '',
  type = 'button',
}: PrimaryButtonProps) {
  const [hovered, setHovered] = useState(false);
  const prefersReduced = useReducedMotion();
  const chars = Array.from(label);

  const variantClasses = {
    light: 'border-white text-white',
    'outline-green': 'border-[#2e4343] text-[#2e4343]',
    'solid-forest': 'border-[#20372f] bg-[#20372f] text-white',
  }[variant];

  return (
    <button
      type={type}
      aria-label={label}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={`relative inline-flex items-center justify-center px-6 py-4 border rounded-[4px] text-sm tracking-[0.09em] font-normal whitespace-nowrap shrink-0 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c89d54] transition-colors ${variantClasses} ${className}`}
    >
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 bg-[#46665b] pointer-events-none"
        initial={{ y: '100%' }}
        animate={{ y: hovered ? '0%' : '100%' }}
        transition={{ duration: prefersReduced ? 0.05 : 0.42, ease: EASE_OUT_EXPO }}
      />

      <span aria-hidden="true" className="relative z-10 inline-flex overflow-hidden">
        {chars.map((ch, idx) => (
          <motion.span
            key={idx}
            className="inline-block will-change-transform"
            animate={
              prefersReduced
                ? { opacity: hovered ? 0 : 1 }
                : { y: hovered ? '-105%' : '0%' }
            }
            transition={{
              duration: 0.35,
              delay: hovered ? idx * 0.012 : (chars.length - idx) * 0.008,
              ease: EASE_FAST_SETTLE,
            }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </motion.span>
        ))}
      </span>

      <span
        aria-hidden="true"
        className="absolute inset-0 z-10 flex items-center justify-center text-white pointer-events-none overflow-hidden"
      >
        <span className="inline-flex overflow-hidden">
          {chars.map((ch, idx) => (
            <motion.span
              key={idx}
              className="inline-block will-change-transform"
              initial={{ y: '105%' }}
              animate={
                prefersReduced
                  ? { opacity: hovered ? 1 : 0, y: '0%' }
                  : { y: hovered ? '0%' : '105%' }
              }
              transition={{
                duration: 0.35,
                delay: hovered ? idx * 0.012 : (chars.length - idx) * 0.008,
                ease: EASE_FAST_SETTLE,
              }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </motion.span>
          ))}
        </span>
      </span>
    </button>
  );
}

interface SecondaryButtonProps {
  label: string;
  onClick?: () => void;
  variant?: 'dark' | 'white';
  className?: string;
}

export function SecondaryButton({
  label,
  onClick,
  variant = 'dark',
  className = '',
}: SecondaryButtonProps) {
  const [hovered, setHovered] = useState(false);
  const prefersReduced = useReducedMotion();
  const chars = Array.from(label);

  const textColor = variant === 'white' ? 'text-white' : 'text-[#2e4343]';
  const defaultLineColor = variant === 'white' ? 'bg-white/30' : 'bg-[#688181]/30';
  const activeLineColor = variant === 'white' ? 'bg-white' : 'bg-[#20372f]';

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className={`group relative inline-flex items-center gap-2.5 py-2 text-[13px] font-semibold uppercase tracking-[0.11em] whitespace-nowrap shrink-0 cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c89d54] ${textColor} ${className}`}
    >
      <span aria-hidden="true" className="relative inline-flex overflow-hidden">
        <span className="inline-flex">
          {chars.map((ch, idx) => (
            <motion.span
              key={idx}
              className="inline-block will-change-transform"
              animate={
                prefersReduced
                  ? { opacity: hovered ? 0 : 1 }
                  : { y: hovered ? '-105%' : '0%' }
              }
              transition={{
                duration: 0.32,
                delay: hovered ? idx * 0.008 : 0,
                ease: EASE_FAST_SETTLE,
              }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </motion.span>
          ))}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 inline-flex overflow-hidden"
        >
          {chars.map((ch, idx) => (
            <motion.span
              key={idx}
              className="inline-block will-change-transform"
              initial={{ y: '105%' }}
              animate={
                prefersReduced
                  ? { opacity: hovered ? 1 : 0, y: '0%' }
                  : { y: hovered ? '0%' : '105%' }
              }
              transition={{
                duration: 0.32,
                delay: hovered ? idx * 0.008 : 0,
                ease: EASE_FAST_SETTLE,
              }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </motion.span>
          ))}
        </span>
      </span>

      <span className="relative w-3.5 h-3 inline-flex items-center justify-center overflow-hidden">
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 12 9"
          fill="none"
          aria-hidden="true"
          className="w-3 h-2.5 will-change-transform"
          animate={prefersReduced ? undefined : { x: hovered ? '120%' : '0%' }}
          transition={{ duration: 0.3, ease: EASE_FAST_SETTLE }}
        >
          <path
            d="M7.2 8.2L10.8 4.5L7.2 0.8M10.4 4.5H0"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 12 9"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 w-3 h-2.5 m-auto will-change-transform"
          initial={{ x: '-120%' }}
          animate={prefersReduced ? { opacity: 0 } : { x: hovered ? '0%' : '-120%' }}
          transition={{ duration: 0.3, ease: EASE_FAST_SETTLE }}
        >
          <path
            d="M7.2 8.2L10.8 4.5L7.2 0.8M10.4 4.5H0"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
      </span>

      <span
        aria-hidden="true"
        className={`absolute bottom-0 left-0 right-0 h-[1px] ${defaultLineColor}`}
      >
        <motion.span
          className={`block w-full h-full will-change-transform ${activeLineColor}`}
          initial={{ x: '-100%' }}
          animate={{ x: hovered ? '0%' : '-100%' }}
          transition={{ duration: prefersReduced ? 0.05 : 0.45, ease: EASE_OUT_EXPO }}
        />
      </span>
    </button>
  );
}

