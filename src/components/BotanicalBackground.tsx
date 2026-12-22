import { motion, useReducedMotion } from 'framer-motion';

export function BotanicalBackground({ placement }: { placement: 'footer' | 'about' | 'drawer' | 'hero' }) {
  const shouldReduceMotion = useReducedMotion();
  const eager = placement === 'hero';

  return (
    <>
      <motion.img loading={eager ? 'eager' : 'lazy'} decoding="async"
        src="/images/footer_botanical_frame.webp"
        alt=""
        aria-hidden="true"
        data-testid={`${placement}-botanical-bg`}
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -8, 7, -6, 5, -3, 1.5, 0],
                y: [0, -3, 2, -2.5, 1.5, -1, 0, 0],
                rotate: [0, -0.9, 0.85, -0.65, 0.5, -0.25, 0.1, 0],
                scale: [1.04, 1.06, 1.048, 1.065, 1.05, 1.056, 1.044, 1.04],
              }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : {
                duration: 8.5,
                times: [0, 0.1, 0.2, 0.3, 0.42, 0.56, 0.72, 1],
                ease: 'easeInOut',
                repeat: Infinity,
              }
        }
        className="absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)] object-cover object-center opacity-[0.45] pointer-events-none select-none z-0 will-change-transform"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/55 to-white/25 pointer-events-none z-0"
      />
    </>
  );
}
