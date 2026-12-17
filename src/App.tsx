import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';

import { JournalArticle, PageRoute } from './data/galOyaData';
import { HomePage } from './pages/HomePage';
import { WhatsAppButton } from './components/WhatsAppButton';

const PageLayout = lazy(() => import('./components/PageLayout'));
const ReservationModal = lazy(() => import('./components/ReservationModal').then(m => ({ default: m.ReservationModal })));
const LightboxModal = lazy(() => import('./components/LightboxModal').then(m => ({ default: m.LightboxModal })));

const KNOWN_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/seasonal-experiences',
  '/spa-wellness',
  '/contact',
];

function getInitialRoute(): PageRoute {
  const path = (window.location.pathname.replace(/\/+$/, '') || '/') as PageRoute;
  return KNOWN_ROUTES.includes(path) ? path : '/';
}

function getInitialSection(): string | undefined {
  if (typeof window === 'undefined' || !window.location.hash) return undefined;
  return window.location.hash.slice(1) || undefined;
}

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  target?.scrollIntoView({ block: 'start' });
  return Boolean(target);
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(getInitialRoute);
  const [activeSection, setActiveSection] = useState<string | undefined>(getInitialSection);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [selectedHutId, setSelectedHutId] = useState<string | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<{ src: string; alt: string } | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setRoute(getInitialRoute());
      setActiveSection(getInitialSection());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (nextRoute: PageRoute, section?: string) => {
    const search = window.location.search || '';
    const hash = section ? `#${section}` : '';
    const targetUrl = `${nextRoute}${search}${hash}`;
    if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(nextRoute);
    setActiveSection(section);

    if (!section) window.scrollTo({ top: 0, behavior: 'instant' });
    else if (route === nextRoute && activeSection === section) scrollToSection(section);
  };

  useEffect(() => {
    if (!activeSection) return;
    if (scrollToSection(activeSection)) return;
    const observer = new MutationObserver(() => {
      if (scrollToSection(activeSection)) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    const timer = window.setTimeout(() => observer.disconnect(), 5000);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [route, activeSection]);

  const handleOpenReservation = (hutId?: string) => {
    setSelectedHutId(hutId ?? null);
    setReservationOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      {route !== '/' ? (
        <Suspense fallback={<main role="status" className="p-12">Loading…</main>}>
          <PageLayout
            route={route}
            activeSection={activeSection}
            onNavigate={handleNavigate}
            onOpenReservation={handleOpenReservation}
          />
        </Suspense>
      ) : (
        <HomePage
          handleNavigate={handleNavigate}
          handleOpenReservation={handleOpenReservation}
          setLightboxPhoto={setLightboxPhoto}
          setSelectedArticle={setSelectedArticle}
        />
      )}

      <Suspense fallback={null}>
        {reservationOpen && <ReservationModal
          initialHutId={selectedHutId}
          onClose={() => setReservationOpen(false)}
        />}

        {(lightboxPhoto || selectedArticle) && <LightboxModal
          photo={lightboxPhoto}
          article={selectedArticle}
          onClose={() => {
            setLightboxPhoto(null);
            setSelectedArticle(null);
          }}
        />}
      </Suspense>
      <WhatsAppButton />
    </MotionConfig>
  );
}
