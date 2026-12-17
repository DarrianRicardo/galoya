import { useEffect, useRef } from 'react';

import { ArrowUpRight } from 'lucide-react';
import { IMAGES, type PageRoute } from '../data/galOyaData';

interface WildlifeProps {
  onNavigate: (route: PageRoute, section?: string) => void;
}

export function WildlifeParallaxSection({ onNavigate }: WildlifeProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    let context: { revert(): void } | undefined;
    let disposed = false;

    async function animate() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (!section || disposed || !motion.matches || context) return;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
        // Keep the image inside its 24% overscan even at the ends of the scroll.
        const scene = gsap.timeline({
          defaults: { ease: 'none', duration: 1 },
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.65,
          },
        });
        scene
          .fromTo('img', { yPercent: -15, scale: 1.08 }, { yPercent: 15, scale: 1 }, 0)
          .fromTo('h2', { yPercent: 14 }, { yPercent: -10 }, 0)
          .fromTo('[data-habitat-line]', { scaleX: 0.25 }, { scaleX: 1, duration: 0.48 }, 0);
      }, section);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      animate().catch(() => context?.revert());
    }, { rootMargin: '700px' });

    function updateMotion() {
      observer.disconnect();
      context?.revert();
      context = undefined;
      if (motion.matches && section) observer.observe(section);
    }
    updateMotion();
    motion.addEventListener('change', updateMotion);
    return () => {
      disposed = true;
      motion.removeEventListener('change', updateMotion);
      observer.disconnect();
      context?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="habitat-heading"
      className="relative isolate flex min-h-[clamp(32rem,80svh,55rem)] items-end overflow-hidden bg-[#162721] text-white"
    >
      <img
        loading="lazy"
        decoding="async"
        src={IMAGES.riverSafari}
        alt="Elephants on the far bank of a misty river in Gal Oya, with a wooden boat in the foreground."
        data-testid="wildlife-parallax-img"
        className="pointer-events-none absolute -top-[24%] left-0 -z-20 h-[148%] w-full select-none object-cover object-[78%_40%] md:object-[center_40%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-[#081d17]/95 via-[#081d17]/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-linear-to-r from-[#081d17]/65 via-transparent to-transparent md:block"
      />

      <div className="mx-auto w-full max-w-[1220px] px-6 py-12 md:px-10 md:py-20">
        <p className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f5dfac] sm:text-xs">
          <span data-habitat-line aria-hidden="true" className="h-px w-10 origin-left bg-current md:w-16" />
          Sri Lankan Wildlife Habitat
        </p>
        <h2
          id="habitat-heading"
          className="my-6 font-heading text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.95] font-normal tracking-[-0.04em]"
        >
          Wild <em>Gal Oya</em>
        </h2>
        <p className="max-w-[27rem] text-sm leading-relaxed text-white/95 md:text-base">
          Watch for elephants along the water’s edge as the morning mist lifts from the forest.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/seasonal-experiences', 'nature')}
          className="group mt-7 inline-flex min-h-11 cursor-pointer items-center gap-5 border-b border-[#e6c78b] text-xs font-medium uppercase tracking-[0.14em] hover:text-[#f5dfac] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Explore wildlife
          <ArrowUpRight aria-hidden="true" className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
        </button>
      </div>
    </section>
  );
}
