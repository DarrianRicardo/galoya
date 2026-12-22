import { useState } from 'react';
import { MARQUEE_FRAMES } from '../data/galOyaData';
import { SecondaryButton, SlideText, StaggerHeading } from './MotionPrimitives';

interface DiscoverMarqueeSectionProps {
  onOpenLightbox: (item: { src: string; alt: string }) => void;
}

function MarqueePhotoTile({
  src,
  alt,
  duplicate,
  onClick,
}: {
  src: string;
  alt: string;
  duplicate: boolean;
  onClick: () => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      tabIndex={duplicate ? -1 : 0}
      onClick={onClick}
      aria-label={`Open gallery photo: ${alt}`}
      className="group relative min-h-0 w-full cursor-pointer overflow-hidden bg-[#20372f] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#c89d54]"
    >
      {!failed ? (
        <img loading="lazy" decoding="async"
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover motion-safe:transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035]"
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

export function DiscoverMarqueeSection({
  onOpenLightbox,
}: DiscoverMarqueeSectionProps) {
  return (
    <section id="gallery"
      aria-label="Discover Gal Oya Gallery"
      className="py-24 md:py-36 bg-[#f2f2ee] overflow-hidden"
    >
      <div className="max-w-[1140px] mx-auto px-6 md:px-10 mb-14 md:mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="shrink-0">
            <StaggerHeading
              text="Discover Gal Oya"
              as="h2"
              className="text-4xl md:text-[56px] font-medium leading-[1.1] text-[#2e4343] whitespace-nowrap"
            />
          </div>
          <div className="max-w-[460px] flex flex-col items-start gap-5">
            <SlideText>
              <p className="text-[15px] md:text-base leading-[1.6] text-[#2e4343]/85">
                Get a glimpse of unhurried mornings along mirror-still reservoirs, golden paddy harvests, and quiet village craft across our corner of eastern Sri Lanka.
              </p>
            </SlideText>
            <SlideText delay={0.14}>
              <SecondaryButton
                label="View first photo"
                variant="dark"
                onClick={() => onOpenLightbox(MARQUEE_FRAMES[0].items[0])}
              />
            </SlideText>
          </div>
        </div>
      </div>

      <div className="gallery-viewport">
        <div className="gallery-track">
          {[false, true].map(duplicate => (
            <div key={String(duplicate)} aria-hidden={duplicate} className="gallery-strip">
              {MARQUEE_FRAMES.map(frame => (
                <div
                  key={frame.items[0].src}
                  className={frame.type === 'stacked' ? 'gallery-stack' : 'gallery-single'}
                >
                  {frame.items.map(item => (
                    <MarqueePhotoTile
                      key={item.src}
                      duplicate={duplicate}
                      src={item.src}
                      alt={item.alt}
                      onClick={() => onOpenLightbox(item)}
                    />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
