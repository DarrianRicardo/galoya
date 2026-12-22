import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'framer-motion';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/galOyaData';
import { wrapIndex } from '../utils/helpers';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SHAPE_CLASS: Record<GalleryPhoto['shape'], string> = {
  tall: 'aspect-[4/5]',
  wide: 'aspect-[4/3]',
  square: 'aspect-square',
};

/** Masonry photo gallery with a full-screen viewer. */
export function PhotoGallery({
  photos = GALLERY_PHOTOS,
  kicker = 'Through the Seasons',
  title = 'Life at Gal Oya Paddy Huts',
}: {
  photos?: GalleryPhoto[];
  kicker?: string;
  title?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const visible = photos;

  return (
    <div className="space-y-10 md:space-y-14">
      {/* Heading */}
      <div className="border-b border-[#2e4343]/15 pb-6">
        <div>
          <p className="flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-[#46665b]">
            <span aria-hidden="true" className="h-px w-10 bg-[#c89d54]" />
            {kicker}
          </p>
          <h2 className="mt-3 font-heading text-3xl text-[#20372f] sm:text-4xl md:text-[44px] [text-wrap:balance]">
            {title}
          </h2>
        </div>
      </div>

      {/* Masonry grid */}
      <motion.ul
        initial={prefersReduced ? false : 'hidden'}
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}
        className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5"
      >
        {visible.map((photo, index) => (
          <motion.li
            key={photo.id}
            variants={{
              hidden: { opacity: 0, y: 28 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
            }}
            className="break-inside-avoid"
          >
            <GalleryTile photo={photo} onOpen={() => setOpenIndex(index)} />
          </motion.li>
        ))}
      </motion.ul>

      <GalleryViewer
        photos={visible}
        index={openIndex}
        onChange={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </div>
  );
}

function GalleryTile({ photo, onOpen }: { photo: GalleryPhoto; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open photo: ${photo.title}`}
      className={`group relative block w-full cursor-zoom-in overflow-hidden bg-[#20372f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c89d54] ${SHAPE_CLASS[photo.shape]}`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        className="size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0d1914]/90 via-[#0d1914]/25 via-40% to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="absolute top-4 right-4 grid size-10 place-items-center rounded-full border border-white/40 bg-[#0d1914]/30 text-white opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <Expand className="size-4" />
      </span>
      <span className="absolute inset-x-0 bottom-0 flex flex-col items-start p-5 text-left text-white md:p-6">
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f5dfac] [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">{photo.category}</span>
        <span className="mt-1.5 font-heading text-2xl leading-tight md:text-[26px]">{photo.title}</span>
        <span
          aria-hidden="true"
          className="mt-3 h-px w-10 origin-left scale-x-50 bg-[#e6c78b] transition-transform duration-500 group-hover:scale-x-100"
        />
      </span>
    </button>
  );
}

interface ViewerProps {
  photos: GalleryPhoto[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}

function GalleryViewer({ photos, index, onChange, onClose }: ViewerProps) {
  const prefersReduced = useReducedMotion();
  const [direction, setDirection] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null && photos[index] !== undefined;
  const photo = open ? photos[index] : null;

  const go = useCallback(
    (step: number) => {
      if (index === null) return;
      setDirection(step);
      onChange(wrapIndex(index + step, photos.length));
    },
    [index, onChange, photos.length]
  );

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80 || info.velocity.x < -500) go(1);
    else if (info.offset.x > 80 || info.velocity.x > 500) go(-1);
  };

  const navButton =
    'grid size-12 cursor-pointer place-items-center rounded-full border border-white/30 text-white transition-colors hover:border-[#e6c78b] hover:bg-[#e6c78b] hover:text-[#20372f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c89d54]';

  return (
    <AnimatePresence>
      {photo && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer: ${photo.title}`}
          className="fixed inset-0 z-[60] flex flex-col bg-[#0d1914]/96 text-white backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.05 : 0.3 }}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 py-4 md:px-10 md:py-6">
            <p className="font-heading text-lg tabular-nums text-white/80" aria-live="polite">
              <span className="text-white">{String(index + 1).padStart(2, '0')}</span>
              <span className="mx-2 text-white/40">/</span>
              {String(photos.length).padStart(2, '0')}
            </p>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close photo viewer" className={navButton}>
              <X className="size-5" />
            </button>
          </div>

          {/* Stage */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24" onClick={onClose}>
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.img
                key={photo.id}
                src={photo.src}
                alt={photo.alt}
                custom={direction}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: direction * 80, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: direction * -80, scale: 0.98 }}
                transition={{ duration: prefersReduced ? 0.05 : 0.5, ease: EASE }}
                drag={photos.length > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
                onClick={e => e.stopPropagation()}
                draggable={false}
                className="max-h-full max-w-full cursor-grab touch-pan-y object-contain shadow-2xl select-none active:cursor-grabbing"
              />
            </AnimatePresence>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={e => { e.stopPropagation(); go(-1); }}
                  aria-label="Previous photo"
                  className={`${navButton} absolute left-6 top-1/2 hidden -translate-y-1/2 md:grid`}
                >
                  <ArrowLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={e => { e.stopPropagation(); go(1); }}
                  aria-label="Next photo"
                  className={`${navButton} absolute right-6 top-1/2 hidden -translate-y-1/2 md:grid`}
                >
                  <ArrowRight className="size-5" />
                </button>
              </>
            )}
          </div>

          {/* Caption + thumbnails */}
          <div className="mx-auto w-full max-w-[1140px] px-5 pt-5 pb-6 md:px-10 md:pb-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#f0c778]">{photo.category}</p>
                <h3 className="mt-1 font-heading text-2xl leading-tight md:text-3xl">{photo.title}</h3>
                <p className="mt-1 max-w-[60ch] text-sm text-white/70">{photo.alt}</p>
              </div>
              {photos.length > 1 && (
                <div className="flex gap-3 md:hidden">
                  <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={navButton}>
                    <ArrowLeft className="size-5" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label="Next photo" className={navButton}>
                    <ArrowRight className="size-5" />
                  </button>
                </div>
              )}
            </div>
            {photos.length > 1 && (
              <ul className="mt-5 flex gap-2 overflow-x-auto pb-1" aria-label="All photos">
                {photos.map((item, i) => (
                  <li key={item.id} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => { setDirection(i > index ? 1 : -1); onChange(i); }}
                      aria-label={`Show photo ${i + 1}: ${item.title}`}
                      aria-current={i === index ? 'true' : undefined}
                      className={`block h-14 w-20 cursor-pointer overflow-hidden transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c89d54] md:h-16 md:w-24 ${
                        i === index ? 'opacity-100 ring-2 ring-[#e6c78b] ring-offset-2 ring-offset-[#0d1914]' : 'opacity-45 hover:opacity-80'
                      }`}
                    >
                      <img src={item.src} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
