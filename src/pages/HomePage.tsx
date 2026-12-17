import { HeroSection } from '../components/HeroSection';
import { ExperiencesSection } from '../components/ExperiencesSection';
import { AboutGallerySection } from '../components/AboutGallerySection';
import { HideawaysSection } from '../components/HideawaysSection';
import { AmenitiesSection } from '../components/AmenitiesSection';
import { DiscoverMarqueeSection } from '../components/DiscoverMarqueeSection';
import { WildlifeParallaxSection } from '../components/WildlifeParallaxSection';
import { QuoteSection } from '../components/QuoteSection';
import { JournalSection } from '../components/JournalSection';
import { Footer } from '../components/Footer';
import type { JournalArticle, PageRoute } from '../data/galOyaData';

interface HomeProps {
  handleNavigate: (route: PageRoute, section?: string) => void;
  handleOpenReservation: (hutId?: string) => void;
  setLightboxPhoto: (photo: {src: string; alt: string} | null) => void;
  setSelectedArticle: (article: JournalArticle | null) => void;
}

export function HomePage({handleNavigate, handleOpenReservation, setLightboxPhoto, setSelectedArticle}: HomeProps) {
  const skipIntro = Boolean(globalThis.location?.hash) || new URLSearchParams(globalThis.location?.search).get('autostart') === '1';
  return (
    <div className="min-h-screen bg-[#faf9f5] text-[#2e4343]">
      <main>
        <HeroSection
          currentRoute="/"
          onNavigate={handleNavigate}
          onOpenReservation={() => handleOpenReservation()}
          skipIntro={skipIntro}
        />
        <ExperiencesSection onNavigate={handleNavigate} />
        <AboutGallerySection
          onNavigate={handleNavigate}
          onOpenLightbox={(photo) => {
            setSelectedArticle(null);
            setLightboxPhoto(photo);
          }}
        />
        <HideawaysSection
          onReserveHut={(hutId) => handleOpenReservation(hutId)}
        />
        <AmenitiesSection onNavigate={handleNavigate} />
        <DiscoverMarqueeSection
          onOpenLightbox={(photo) => {
            setSelectedArticle(null);
            setLightboxPhoto(photo);
          }}
        />
        <WildlifeParallaxSection onNavigate={handleNavigate} />
        <QuoteSection />
        <JournalSection
          onSelectArticle={(article) => {
            setLightboxPhoto(null);
            setSelectedArticle(article);
          }}
        />
      </main>
      <Footer
        currentRoute="/"
        onNavigate={handleNavigate}
        onOpenReservation={() => handleOpenReservation()}
      />
    </div>
  );
}
