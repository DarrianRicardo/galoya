import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';

import { JournalArticle, PageRoute } from './data/galOyaData';
import { HomePage } from './pages/HomePage';
import PageLayout from './components/PageLayout';
import { WhatsAppButton } from './components/WhatsAppButton';

const LightboxModal = lazy(() => import('./components/LightboxModal').then(m => ({ default: m.LightboxModal })));

const KNOWN_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/seasonal-experiences',
  '/accommodation',
  '/gallery',
  '/contact',
];

const SITE_NAME = 'Gal Oya Paddy Huts';
const PAGE_TITLES: Record<PageRoute, string> = {
  '/': `${SITE_NAME} — Traditional Village Sanctuary, Sri Lanka`,
  '/about': `About Us · ${SITE_NAME}`,
  '/seasonal-experiences': `Experiences · ${SITE_NAME}`,
  '/accommodation': `Accommodation · ${SITE_NAME}`,
  '/gallery': `Gallery · ${SITE_NAME}`,
  '/contact': `Contact · ${SITE_NAME}`,
};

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
  const [lightboxPhoto, setLightboxPhoto] = useState<{ src: string; alt: string } | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);

  // Old or mistyped addresses (e.g. the removed /spa-wellness page) show the homepage, so fix the address bar to match.
  useEffect(() => {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    if (!KNOWN_ROUTES.includes(path as PageRoute)) {
      window.history.replaceState({}, '', `/${window.location.search}${window.location.hash}`);
    }
  }, []);

  // Give every page its own browser-tab title.
  useEffect(() => {
    document.title = PAGE_TITLES[route];
  }, [route]);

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

  return (
    <MotionConfig reducedMotion="user">
      {route !== '/' ? (
        <PageLayout
          route={route}
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />
      ) : (
        <HomePage
          handleNavigate={handleNavigate}
          setLightboxPhoto={setLightboxPhoto}
          setSelectedArticle={setSelectedArticle}
        />
      )}

      <Suspense fallback={null}>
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
