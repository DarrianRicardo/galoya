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
        // Keep the stuck viewport backdrop oversized so subtle depth motion never exposes edges.
        const scene = gsap.timeline({
          defaults: { ease: 'none', duration: 1 },
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.75,
          },
        });
        scene
          .fromTo('img', { scale: 1.03, yPercent: -2 }, { scale: 1, yPercent: 1 }, 0)
          .fromTo('[data-habitat-kicker]', { yPercent: 22, opacity: 0.75 }, { yPercent: -10, opacity: 1 }, 0)
          .fromTo('h2', { yPercent: 18 }, { yPercent: -12 }, 0)
          .fromTo('[data-habitat-copy]', { yPercent: 14 }, { yPercent: -6 }, 0)
          .fromTo('[data-habitat-line]', { scaleX: 0.2 }, { scaleX: 1, duration: 0.5 }, 0);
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
      className="relative isolate flex min-h-[clamp(32rem,82svh,52rem)] items-end bg-[#162721] text-white [clip-path:inset(0)]"
    >
      {/* Fixed viewport backdrop clipped to this section so neighboring sections glide over it */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 h-[100lvh] w-full overflow-hidden motion-reduce:absolute motion-reduce:h-full"
      >
        <img
          loading="lazy"
          decoding="async"
          src={IMAGES.wildlifeElephants}
          alt="A herd of wild elephants, calves among them, drinking at the edge of a Gal Oya lake."
          data-testid="wildlife-parallax-img"
          className="h-full w-full select-none object-cover object-[center_45%] will-change-transform transform-gpu"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#081d17]/85 via-[#081d17]/20 via-40% to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#081d17]/65 via-[#081d17]/10 via-55% to-transparent"
      />

      <div className="mx-auto w-full max-w-[1220px] px-6 py-12 md:px-10 md:py-20">
        <p
          data-habitat-kicker
          className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f5dfac] sm:text-xs will-change-transform"
        >
          <span data-habitat-line aria-hidden="true" className="h-px w-10 origin-left bg-current md:w-16" />
          Sri Lankan Wildlife Habitat
        </p>
        <h2
          id="habitat-heading"
          className="my-6 font-heading text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.95] font-normal tracking-[-0.04em] will-change-transform"
        >
          Wild <em>Gal Oya</em>
        </h2>
        <div data-habitat-copy className="will-change-transform">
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
      </div>
    </section>
  );
}
