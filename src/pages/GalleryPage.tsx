import { PhotoGallery } from '../components/PhotoGallery';
import { SecondaryButton } from '../components/MotionPrimitives';
import type { PageProps } from '../components/PageLayout';

export function GalleryPage({ onNavigate }: PageProps) {
  return (
    <div className="space-y-20 md:space-y-28">
      <PhotoGallery />

      <section
        aria-labelledby="gallery-cta-heading"
        className="forest-contour-bg relative overflow-hidden px-6 py-16 text-center text-white md:px-12 md:py-20"
      >
        <p className="text-xs uppercase tracking-[0.22em] text-[#f0c778]">See it for yourself</p>
        <h2
          id="gallery-cta-heading"
          className="mx-auto mt-4 max-w-[18ch] font-heading text-4xl leading-[1.1] font-medium sm:text-5xl [text-wrap:balance]"
        >
          Wake up inside these pictures
        </h2>
        <p className="mx-auto mt-5 max-w-[48ch] text-[15px] leading-relaxed text-white/80">
          Tell us your dates and our village hosts will confirm availability on WhatsApp. No payment needed to ask.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <SecondaryButton label="Explore Experiences" variant="white" onClick={() => onNavigate('/seasonal-experiences')} />
        </div>
      </section>
    </div>
  );
}
