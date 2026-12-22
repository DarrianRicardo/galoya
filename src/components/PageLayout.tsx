import { ACCOMMODATION_IMAGES, IMAGES, type PageRoute } from '../data/galOyaData';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { StaggerHeading } from './MotionPrimitives';
import { AboutPage } from '../pages/AboutPage';
import { ExperiencesPage } from '../pages/ExperiencesPage';
import { ContactPage } from '../pages/ContactPage';
import { GalleryPage } from '../pages/GalleryPage';
import { AccommodationPage } from '../pages/AccommodationPage';

const pages = {
  '/about': AboutPage,
  '/seasonal-experiences': ExperiencesPage,
  '/accommodation': AccommodationPage,
  '/gallery': GalleryPage,
  '/contact': ContactPage,
};

export interface PageProps {
  route: Exclude<PageRoute, '/'>;
  activeSection?: string;
  onNavigate: (route: PageRoute, section?: string) => void;
}

const ROUTE_META: Record<
  Exclude<PageRoute, '/'>,
  { kicker: string; title: string; lead: string; banner: string; bannerAlt: string }
> = {
  '/about': {
    kicker: 'About Us · Gal Oya Paddy Huts',
    title: 'Where Luxury\nMeets Wild Nature',
    lead: 'Explore the rice fields, village cooking and wildlife of Gal Oya from a traditional thatched hut.',
    banner: IMAGES.hutsLanternPathway,
    bannerAlt: 'Blue-roofed huts with lantern-lit pathways beside green paddy fields at dusk, with a mountain behind.',
  },
  '/seasonal-experiences': {
    kicker: 'Experiences · Gal Oya Paddy Huts',
    title: 'Adventure Starts\nHere',
    lead: 'Swimming elephants on Senanayake Lake, uncrowded jeep safaris, ancient ruins and Vadda traditions. Then slow down with village cooking, paddy farming, kayaking and the spa.',
    banner: ACCOMMODATION_IMAGES.tentsDaytime,
    bannerAlt: 'A farmer ploughing a flooded paddy field in front of the tented huts.',
  },
  '/accommodation': {
    kicker: 'Accommodation · Gal Oya Paddy Huts',
    title: 'Sleep Beside\nthe Paddy Fields',
    lead: 'Tented huts with proper beds, private bathrooms and verandas, set on the edge of the rice fields and lit by lanterns at night.',
    banner: ACCOMMODATION_IMAGES.tentsAtNight,
    bannerAlt: 'The row of tented huts lit up at night beside a pond and stepping-stone path.',
  },
  '/gallery': {
    kicker: 'Gallery · Gal Oya Paddy Huts',
    title: 'Moments From\nthe Paddy Fields',
    lead: 'Thatched huts at sunrise, clay-pot feasts, elephants at the water’s edge and the village life of Gal Oya.',
    banner: IMAGES.paddyFieldsPanorama,
    bannerAlt: 'Wide view across bright green paddy fields to the lantern-lit huts and hills at dusk.',
  },
  '/contact': {
    kicker: 'Contact · Gal Oya Paddy Huts',
    title: 'Reach Our\nVillage Hosts',
    lead: 'Call, message or email our hosts, find us on the map in Polwatta, and plan your journey to the paddy fields.',
    banner: IMAGES.propertyAerial,
    bannerAlt: 'Top-down aerial view of Gal Oya Paddy Huts: four huts, the main house and pond, surrounded by paddy fields.',
  },
};

export default function PageLayout(props: PageProps) {
  const { route, onNavigate } = props;
  const Page = pages[route];
  const meta = ROUTE_META[route];

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f5]">
      {/* Page hero: full-width background photo with the title over it */}
      {/* z-[45]: the sticky navbar and its side menu live inside this hero, so the hero must sit above
          the rest of the page (and the WhatsApp button) or later sections slide over the navbar. */}
      <section className="relative isolate z-[45] flex min-h-[560px] flex-col overflow-hidden bg-[#182322] text-white md:min-h-[72svh]">
        <img
          src={meta.banner}
          alt={meta.bannerAlt}
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover animate-[page-hero-zoom_1.6s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none"
        />
        {/* Shade so the white text stays readable on any photo */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0f1d19]/90 via-[#0f1d19]/35 to-[#0f1d19]/55" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0f1d19]/70 via-[#0f1d19]/20 to-transparent" />

        <Navbar currentRoute={route} onNavigate={onNavigate} variant="overlay" />

        <div className="mx-auto flex w-full max-w-[1140px] flex-1 items-end px-6 pb-14 pt-10 md:px-10 md:pb-20">
          <div className="max-w-[640px]">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="mb-6 cursor-pointer text-xs uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-[#f0c778]"
            >
              ← Back to Home
            </button>
            <p className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#f0c778]">
              <span aria-hidden="true" className="h-px w-10 bg-current" />
              {meta.kicker}
            </p>
            <StaggerHeading
              text={meta.title}
              as="h1"
              immediate
              className="mb-6 text-[44px] font-medium leading-[1.04] text-white sm:text-6xl md:text-[76px] [text-shadow:0_2px_24px_rgba(0,0,0,0.25)]"
            />
            <p className="max-w-[52ch] text-[15px] leading-[1.7] text-white/90 md:text-[17px]">
              {meta.lead}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Per Route */}
      <main className="flex-1 py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-[1140px] mx-auto">
          <Page {...props} />
        </div>
      </main>

      <Footer
        currentRoute={route}
        onNavigate={onNavigate}
      />
    </div>
  );
}
