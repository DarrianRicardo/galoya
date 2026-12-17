import { IMAGES, type PageRoute } from '../data/galOyaData';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { StaggerHeading } from './MotionPrimitives';
import { AboutPage } from '../pages/AboutPage';
import { ExperiencesPage } from '../pages/ExperiencesPage';
import { WellnessPage } from '../pages/WellnessPage';
import { ContactPage } from '../pages/ContactPage';

const pages = {
  '/about': AboutPage,
  '/seasonal-experiences': ExperiencesPage,
  '/spa-wellness': WellnessPage,
  '/contact': ContactPage,
};

export interface PageProps {
  route: Exclude<PageRoute, '/'>;
  activeSection?: string;
  onNavigate: (route: PageRoute, section?: string) => void;
  onOpenReservation: (hutId?: string) => void;
}

const ROUTE_META: Record<
  Exclude<PageRoute, '/'>,
  { kicker: string; title: string; lead: string; banner: string; bannerAlt: string }
> = {
  '/about': {
    kicker: 'About Us · Gal Oya Paddy Huts',
    title: 'Where Luxury\nMeets Wild Nature',
    lead: 'Explore the rice fields, village cooking and wildlife of Gal Oya from a traditional thatched hut.',
    banner: IMAGES.heroPaddyHuts,
    bannerAlt: 'Gal Oya Paddy Huts rising above mirrored emerald terraces beside the lake at dawn.',
  },
  '/seasonal-experiences': {
    kicker: 'Adventure Starts Here · Must-Do Activities',
    title: 'Explore Our\nMust-Do Activities',
    lead: 'From swimming elephants on Senanayake Lake and uncrowded National Park jeep safaris to Gal Oya River mornings, Rathugala Vadda traditions, and ancient Rajagalathenna ruins.',
    banner: IMAGES.jeepSafari,
    bannerAlt: 'Open safari jeep overlooking wild Asian elephants and forested hills in Gal Oya National Park.',
  },
  '/spa-wellness': {
    kicker: 'Ayurveda & Wellness',
    title: 'Hela Wedakama\nby the Stream',
    lead: 'Time-honored Sri Lankan forest medicine practised in carved river-stone pavilions beside cool mountain brooks.',
    banner: IMAGES.herbalAyurveda,
    bannerAlt: 'Carved stone Ayurveda bath scattered with frangipani petals beside stream.',
  },
  '/contact': {
    kicker: 'Contact · Location & Enquiries',
    title: 'Reach Our\nVillage Hosts',
    lead: 'Located 18 minutes from Senanayake Samudraya bund in Inginiyagala, with direct scenic transfers from Kandy, Ella, and Batticaloa.',
    banner: IMAGES.villageHearth,
    bannerAlt: 'Warm evening hospitality inside the thatched kamatha shelter.',
  },
};

export default function PageLayout(props: PageProps) {
  const { route, onNavigate, onOpenReservation } = props;
  const Page = pages[route];
  const meta = ROUTE_META[route];

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f5]">
      <Navbar
        currentRoute={route}
        onNavigate={onNavigate}
        onOpenReservation={() => onOpenReservation()}
        variant="solid"
      />

      {/* Page Intro Banner */}
      <section className="forest-contour-bg text-white py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="text-xs uppercase tracking-[0.16em] text-white/70 hover:text-[#c89d54] transition-colors mb-5 cursor-pointer"
            >
              ← Back to Sanctuary Home
            </button>
            <p className="text-xs uppercase tracking-[0.2em] text-[#c89d54] mb-3">
              {meta.kicker}
            </p>
            <StaggerHeading
              text={meta.title}
              as="h1"
              immediate
              className="text-4xl sm:text-5xl md:text-[64px] font-medium leading-[1.06] text-white mb-5"
            />
            <p className="text-[15px] md:text-base leading-[1.65] text-white/85 max-w-[48ch]">
              {meta.lead}
            </p>
          </div>
          <div className="lg:col-span-6 h-[280px] sm:h-[360px] overflow-hidden bg-[#182822]">
            <img
              src={meta.banner}
              alt={meta.bannerAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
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
        onOpenReservation={() => onOpenReservation()}
      />
    </div>
  );
}
