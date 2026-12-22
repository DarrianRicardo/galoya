import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AirVent, Armchair, Bath, BedDouble, Lamp, Plus, Sprout, Trees, UtensilsCrossed } from 'lucide-react';
import {
  ACCOMMODATION_AMENITIES,
  ACCOMMODATION_FEATURES,
  ACCOMMODATION_GALLERY,
  ACCOMMODATION_IMAGES,
  type AccommodationAmenity,
} from '../data/galOyaData';
import { PhotoGallery } from '../components/PhotoGallery';
import { PrimaryButton, SecondaryButton } from '../components/MotionPrimitives';
import type { PageProps } from '../components/PageLayout';

const AMENITY_ICONS: Record<AccommodationAmenity['icon'], typeof BedDouble> = {
  bed: BedDouble,
  bath: Bath,
  aircon: AirVent,
  veranda: Armchair,
  lamp: Lamp,
  dining: UtensilsCrossed,
  view: Sprout,
  garden: Trees,
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AccommodationPage({ onNavigate }: PageProps) {
  const reduced = useReducedMotion();
  const reveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-80px' },
          transition: { duration: 0.8, ease: EASE, delay },
        };

  return (
    <div className="space-y-24 md:space-y-32">
      {/* Intro + photo mosaic */}
      <section aria-labelledby="stay-heading" className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div {...reveal()} className="space-y-6 lg:col-span-5">
          <p className="flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-[#46665b]">
            <span aria-hidden="true" className="h-px w-10 bg-[#c89d54]" />
            Stay With Us
          </p>
          <h2
            id="stay-heading"
            className="font-heading text-4xl leading-[1.08] text-[#20372f] md:text-[52px] [text-wrap:balance]"
          >
            Tented huts on the edge of the rice fields
          </h2>
          <p className="text-[15px] leading-[1.8] text-[#2e4343]/85 md:text-base">
            Our huts are spacious canvas tents, each under its own roof on a raised stone platform, set in a quiet row
            beside the paddies. Inside you’ll find a proper bed, your own bathroom and warm lamplight, and outside, a
            veranda looking over the fields.
          </p>
          <p className="text-[15px] leading-[1.8] text-[#2e4343]/85 md:text-base">
            Simple, comfortable and close to nature: wake to mist over the paddies, and fall asleep to the sounds of the
            village at night.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
          <motion.figure {...reveal(0.05)} className="row-span-2 overflow-hidden">
            <img
              src={ACCOMMODATION_IMAGES.tentBlueHour}
              alt="A tented hut glowing at blue hour, with a stone path leading up to its steps."
              className="h-full min-h-[340px] w-full object-cover transition-transform duration-[1.2s] hover:scale-[1.04]"
            />
          </motion.figure>
          <motion.figure {...reveal(0.15)} className="overflow-hidden">
            <img
              src={ACCOMMODATION_IMAGES.bedroom}
              alt="Double bed with a rattan floor lamp inside a canvas tent at night."
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] hover:scale-[1.04]"
            />
          </motion.figure>
          <motion.figure {...reveal(0.25)} className="overflow-hidden">
            <img
              src={ACCOMMODATION_IMAGES.tentsPaddyReflection}
              alt="Tented huts reflected in a newly planted paddy field."
              loading="lazy"
              className="aspect-[4/3] w-full object-cover object-[center_60%] transition-transform duration-[1.2s] hover:scale-[1.04]"
            />
          </motion.figure>
        </div>
      </section>

      {/* Amenities */}
      <section
        aria-labelledby="amenities-heading"
        className="forest-contour-bg relative -mx-6 overflow-hidden px-6 py-16 text-white md:-mx-10 md:px-10 md:py-20 lg:mx-0 lg:px-14"
      >
        <motion.div {...reveal()} className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#f0c778]">What’s Included</p>
            <h2 id="amenities-heading" className="mt-3 font-heading text-3xl text-white md:text-[44px]">
              Hut Amenities
            </h2>
          </div>
          <p className="max-w-[40ch] text-sm leading-relaxed text-white/70">
            Everything you need for a comfortable stay, and nothing that gets between you and the fields.
          </p>
        </motion.div>

        <ul className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {ACCOMMODATION_AMENITIES.map((amenity, i) => {
            const Icon = AMENITY_ICONS[amenity.icon];
            return (
              <motion.li
                key={amenity.title}
                {...reveal(Math.min(i, 7) * 0.05)}
                className="group flex flex-col gap-4 bg-[#20372f] p-6 transition-colors hover:bg-[#25423a] md:p-7"
              >
                <span className="flex size-11 items-center justify-center rounded-full border border-[#c89d54]/50 text-[#f0c778] transition-colors group-hover:bg-[#c89d54] group-hover:text-[#20372f]">
                  <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-xl text-white">{amenity.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/65">{amenity.description}</p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </section>

      {/* Rooms & spaces: a calm, one-screen room tour */}
      <RoomTour />

      {/* Photo gallery with full-screen viewer */}
      <section aria-label="Accommodation photos">
        <PhotoGallery photos={ACCOMMODATION_GALLERY} kicker="Photo Gallery" title="Around the Huts" />
      </section>

      {/* Call to action */}
      <motion.section
        {...reveal()}
        className="relative isolate overflow-hidden px-6 py-20 text-center text-white md:py-28"
      >
        <img
          src={ACCOMMODATION_IMAGES.tentDusk}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_40%]"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#0f1d19]/70" />
        <p className="text-xs uppercase tracking-[0.22em] text-[#f0c778]">Plan Your Stay</p>
        <h2 className="mx-auto mt-4 max-w-[18ch] font-heading text-4xl leading-[1.08] md:text-[56px]">
          Your hut by the paddy fields is waiting
        </h2>
        <p className="mx-auto mt-5 max-w-[48ch] text-[15px] leading-relaxed text-white/85">
          Message us with your dates and number of guests, and our hosts will check availability for you.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
          <PrimaryButton label="Contact Our Hosts" variant="light" onClick={() => onNavigate('/contact', 'enquiries')} />
          <SecondaryButton label="Explore Experiences" variant="white" onClick={() => onNavigate('/seasonal-experiences')} />
        </div>
      </motion.section>
    </div>
  );
}

/** One large photo beside a short list of the spaces; picking a space swaps the photo. */
function RoomTour() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const current = ACCOMMODATION_FEATURES[active];

  return (
    <section
      aria-labelledby="spaces-heading"
      className="-mx-6 bg-[#f1eee6] px-6 py-16 md:-mx-10 md:px-10 md:py-24 lg:mx-0 lg:px-14"
    >
      <div className="grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-12 lg:items-center">
        {/* Heading (phones: first; desktop: top of the left column) */}
        <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end">
          <p className="flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-[#46665b]">
            <span aria-hidden="true" className="h-px w-10 bg-[#c89d54]" />
            Inside &amp; Out
          </p>
          <h2 id="spaces-heading" className="mt-3 font-heading text-3xl text-[#20372f] sm:text-4xl md:text-[44px]">
            A closer look at your stay
          </h2>
        </div>

        {/* Photo (desktop: right column, full height) */}
        <div className="relative lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
          <div className="relative aspect-[4/5] overflow-hidden bg-[#20372f] sm:aspect-[5/5] lg:aspect-[4/5]">
            <AnimatePresence initial={false} mode="sync">
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.alt}
                loading="lazy"
                decoding="async"
                initial={reduced ? false : { opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>
          {/* Small counter tab on the photo */}
          <p className="absolute left-0 top-0 bg-[#faf9f5] px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#20372f] tabular-nums">
            {String(active + 1).padStart(2, '0')} / {String(ACCOMMODATION_FEATURES.length).padStart(2, '0')}
          </p>
        </div>

        {/* List of spaces */}
        <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start">
          <ul className="border-t border-[#2e4343]/15">
            {ACCOMMODATION_FEATURES.map((feature, idx) => {
              const open = idx === active;
              return (
                <li key={feature.id} className="border-b border-[#2e4343]/15">
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`space-${feature.id}`}
                    onClick={() => setActive(idx)}
                    className="group flex w-full cursor-pointer items-center gap-5 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c89d54]"
                  >
                    <span
                      className={`w-7 text-xs tabular-nums transition-colors ${open ? 'text-[#b0843f]' : 'text-[#2e4343]/45'}`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1">
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-[#46665b]">{feature.kicker}</span>
                      <span
                        className={`mt-1 block font-heading text-2xl leading-tight transition-colors md:text-[28px] ${
                          open ? 'text-[#20372f]' : 'text-[#20372f]/55 group-hover:text-[#20372f]'
                        }`}
                      >
                        {feature.title}
                      </span>
                    </span>
                    <Plus
                      aria-hidden="true"
                      className={`size-5 shrink-0 text-[#b0843f] transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`space-${feature.id}`}
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[52ch] pb-6 pl-12 text-[15px] leading-[1.8] text-[#2e4343]/85">{feature.body}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
