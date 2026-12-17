import assert from 'node:assert/strict';
import test from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { HomePage } from './HomePage';
import PageLayout from '../components/PageLayout';
import { HEADER_NAV_LINKS, PRIMARY_NAV_LINKS } from '../data/galOyaData';

const noop = () => {};

test('all pages render with destinations for navigation and footer links', () => {
  const home = renderToStaticMarkup(
    <HomePage handleNavigate={noop} handleOpenReservation={noop}
      setLightboxPhoto={noop} setSelectedArticle={noop} />
  );
  for (const id of ['huts', 'gallery', 'journal']) assert.ok(home.includes(`id="${id}"`));
  for (const link of [...HEADER_NAV_LINKS, ...PRIMARY_NAV_LINKS]) {
    for (const { route, section } of [link, ...(link.dropdown ?? [])]) {
      if (route === '/') continue;
      const page = renderToStaticMarkup(
        <PageLayout route={route} activeSection={section} onNavigate={noop} onOpenReservation={noop} />
      );
      assert.match(page, /<main/);
      if (section) assert.ok(page.includes(`id="${section}"`), section);
    }
  }
});

test('reservation dialog starts with the chosen hut and no assumed dates', async () => {
  const { ReservationModal } = await import('../components/ReservationModal');
  const html = renderToStaticMarkup(
    <ReservationModal initialHutId="wattle-daub-villa" onClose={noop} />
  );
  assert.match(html, /<dialog/);
  assert.match(html, /Wattle &amp; Daub Village Villa<\/h3>/);
  assert.match(html, /\$310/);
  assert.match(html, /Choose your dates/);
  assert.doesNotMatch(html, /href="https:\/\/wa.me/);
});
