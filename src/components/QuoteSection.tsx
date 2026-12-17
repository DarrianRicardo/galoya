import { QuoteOrnament } from './BrandEmblem';
import { SlideText, StaggerHeading } from './MotionPrimitives';

export function QuoteSection() {
  return (
    <section
      aria-label="Village Philosophy"
      className="py-24 md:py-36 px-6 md:px-10 bg-[#faf9f5]"
    >
      <div className="relative max-w-[960px] mx-auto py-14 md:py-20 px-4 md:px-16 text-center">
        <QuoteOrnament className="w-16 md:w-24 h-auto text-[#c89d54]/45 mx-auto mb-8 md:mb-10" />

        <StaggerHeading
          text="In the hush between harvest rains, earthen walls breathe with the paddies and time softens to the call of lake birds."
          as="h2"
          className="text-3xl sm:text-4xl md:text-[48px] font-medium leading-[1.2] text-[#2e4343] [text-wrap:balance]"
        />

        <SlideText delay={0.18} className="mt-8">
          <p className="text-xs uppercase tracking-[0.22em] text-[#46665b]">
            Gal Oya Village Charter · Est. Inginiyagala
          </p>
        </SlideText>
      </div>
    </section>
  );
}
