import { useState } from 'react';
import { ArrowUpRight, Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { validateContactInquiry } from '../utils/helpers';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY, WHATSAPP_NUMBER, WhatsAppGlyph } from '../components/WhatsAppButton';
import { PrimaryButton } from '../components/MotionPrimitives';
import type { PageProps } from '../components/PageLayout';

const PLACE_NAME = 'Gal Oya Paddy Huts';
const ADDRESS_LINE = 'Polwatta 32032, Sri Lanka';
const MAP_QUERY = encodeURIComponent('Gal Oya Paddy Huts, Polwatta 32032');
// Google's standard embed drops a pin on the place, with no API key or billing needed.
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${MAP_QUERY}&z=14&hl=en&output=embed`;
const MAP_OPEN_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;
const MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;

const PHONE_DISPLAY = '+94 74 362 5066';
const PHONE_HREF = 'tel:+94743625066';
const EMAIL = 'info@galoyapaddyhuts.com';

const TRAVEL_TIMES = [
  { from: 'Batticaloa coast', time: 'About 1.5 hours' },
  { from: 'Ella / Wellawaya', time: 'About 2.5 hours' },
  { from: 'Kandy via Mahiyanganaya', time: 'About 3.5 hours' },
];

const TOPICS = [
  'Stay enquiry',
  'Honeymoon & family stays',
  'Safaris & excursions',
  'Village experiences',
  'Spa, beauty & health',
  'Transfers & directions',
];

const inputClass =
  'w-full px-4 py-3 bg-white border border-[#2e4343]/20 rounded-[4px] text-sm text-[#20372f] placeholder:text-[#2e4343]/40 transition-colors focus:outline-none focus:border-[#20372f] focus:ring-2 focus:ring-[#c89d54]/30';
const labelClass = 'block text-[11px] font-medium uppercase tracking-[0.16em] text-[#46665b] mb-2';

export function ContactPage(_props: PageProps) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    topic: TOPICS[0],
    message: '',
  });
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});
  const [reviewing, setReviewing] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateContactInquiry(contactForm);
    if (!res.valid) {
      setContactErrors(res.errors as Record<string, string>);
      return;
    }
    setContactErrors({});
    setReviewing(true);
  };

  const contactCards = [
    {
      icon: <Phone className="size-5" aria-hidden="true" />,
      label: 'Call us',
      value: PHONE_DISPLAY,
      href: PHONE_HREF,
      external: false,
    },
    {
      icon: <WhatsAppGlyph className="size-5" />,
      label: 'WhatsApp',
      value: WHATSAPP_DISPLAY,
      href: `https://wa.me/${WHATSAPP_NUMBER}`,
      external: true,
    },
    {
      icon: <Mail className="size-5" aria-hidden="true" />,
      label: 'Email',
      value: EMAIL,
      href: `mailto:${EMAIL}`,
      external: false,
    },
    {
      icon: <MapPin className="size-5" aria-hidden="true" />,
      label: 'Find us',
      value: ADDRESS_LINE,
      href: MAP_OPEN_URL,
      external: true,
    },
  ];

  return (
    <div className="space-y-20 md:space-y-24">
      {/* Contact details */}
      <section id="contact-details" aria-labelledby="contact-details-heading" className="scroll-mt-28 space-y-10">
        <div className="max-w-[640px] space-y-3">
          <p className="text-xs uppercase tracking-[0.18em] text-[#46665b]">Get in touch</p>
          <h2 id="contact-details-heading" className="font-heading text-3xl sm:text-4xl md:text-[42px] text-[#20372f] leading-[1.12]">
            We’d love to hear from you
          </h2>
          <p className="text-[15px] leading-[1.75] text-[#2e4343]/85">
            Questions about your stay, safaris, village experiences or getting here? Call, message or email us, and our
            hosts will get back to you.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactCards.map((card) => (
            <li key={card.label}>
              <a
                href={card.href}
                {...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex h-full flex-col gap-5 border border-[#2e4343]/12 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#20372f]/40 hover:shadow-[0_18px_40px_-24px_rgba(32,55,47,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c89d54]"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-[#20372f] text-[#f0c778]">
                  {card.icon}
                </span>
                <span className="space-y-1">
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-[#46665b]">{card.label}</span>
                  <span className="flex items-center gap-1.5 break-all text-[15px] font-medium text-[#20372f]">
                    {card.value}
                    <ArrowUpRight
                      className="size-4 shrink-0 text-[#b0843f] opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Location & Google Map */}
      <section id="location" aria-labelledby="location-heading" className="scroll-mt-28 space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#46665b]">Location</p>
            <h2 id="location-heading" className="font-heading text-3xl sm:text-4xl md:text-[42px] text-[#20372f] leading-[1.12]">
              Finding your way to the paddy fields
            </h2>
          </div>
          <a
            href={MAP_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 border-b border-[#b0843f] pb-1 text-xs font-medium uppercase tracking-[0.16em] text-[#20372f] transition-colors hover:text-[#b0843f]"
          >
            <Navigation className="size-4" aria-hidden="true" />
            Get directions
          </a>
        </div>

        <div className="relative overflow-hidden bg-[#e9ece6]">
          <iframe
            title={`Map showing ${PLACE_NAME}, ${ADDRESS_LINE}`}
            src={MAP_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-[420px] w-full border-0 md:h-[540px]"
          />

          {/* Address card over the map (below it on phones) */}
          <div className="relative bg-[#20372f] p-6 text-white md:absolute md:bottom-6 md:right-6 md:w-[360px] md:p-7 md:shadow-[0_24px_60px_-20px_rgba(10,25,20,0.6)]">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-[#c89d54] text-[#20372f]">
                <MapPin className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-heading text-2xl leading-tight">{PLACE_NAME}</p>
                <p className="mt-1 text-sm text-white/75">{ADDRESS_LINE}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-2 border-t border-white/15 pt-5 text-sm">
              {TRAVEL_TIMES.map((t) => (
                <li key={t.from} className="flex items-center justify-between gap-4">
                  <span className="text-white/75">{t.from}</span>
                  <span className="flex items-center gap-1.5 whitespace-nowrap text-[#f0c778]">
                    <Clock className="size-3.5" aria-hidden="true" />
                    {t.time}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={MAP_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#faf9f5] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#20372f] transition-colors hover:bg-[#f0c778]"
              >
                <Navigation className="size-3.5" aria-hidden="true" />
                Directions
              </a>
              <a
                href={MAP_OPEN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/40 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-white"
              >
                Open in Google Maps
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry form */}
      <section
        id="enquiries"
        aria-labelledby="enquiries-heading"
        className="scroll-mt-28 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14"
      >
        <div className="space-y-4 lg:col-span-4">
          <p className="text-xs uppercase tracking-[0.18em] text-[#46665b]">Enquiries</p>
          <h2 id="enquiries-heading" className="font-heading text-3xl sm:text-4xl text-[#20372f] leading-[1.12]">
            Send us a message
          </h2>
          <p className="text-[15px] leading-[1.75] text-[#2e4343]/85">
            Fill in the form and we’ll open it as a WhatsApp message to our hosts. Just press Send, and we’ll reply as
            soon as we can.
          </p>
          <p className="flex items-center gap-2 pt-2 text-sm text-[#20372f]">
            <WhatsAppGlyph className="size-4 text-[#25D366]" />
            {WHATSAPP_DISPLAY}
          </p>
        </div>

        <div className="lg:col-span-8 border border-[#2e4343]/12 bg-white p-6 sm:p-8 md:p-10">
          {reviewing ? (
            <div className="space-y-5">
              <h3 className="font-heading text-3xl text-[#20372f]">Check your message, {contactForm.name}</h3>
              <p className="text-sm leading-relaxed text-[#2e4343]/85">
                Open WhatsApp and press Send to share your enquiry with our hosts.
              </p>
              <div className="space-y-2 border-l-2 border-[#c89d54] bg-[#faf9f5] p-5 text-sm text-[#2e4343]">
                <p className="font-medium text-[#20372f]">
                  {contactForm.topic} · {contactForm.email}
                </p>
                <p className="whitespace-pre-wrap break-words">{contactForm.message}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={buildWhatsAppUrl(
                    `${contactForm.topic} — ${contactForm.name} (${contactForm.email})\n${contactForm.message}`
                  )}
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#25D366] px-6 py-4 text-sm font-medium tracking-[0.06em] text-white transition-colors hover:bg-[#1fb457]"
                >
                  <WhatsAppGlyph className="size-4" />
                  Continue to WhatsApp
                </a>
                <PrimaryButton label="Edit message" variant="outline-green" onClick={() => setReviewing(false)} />
              </div>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className={labelClass}>
                    Your name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Full name"
                    value={contactForm.name}
                    aria-invalid={Boolean(contactErrors.name)}
                    onChange={(e) => {
                      setContactForm((p) => ({ ...p, name: e.target.value }));
                      if (contactErrors.name) setContactErrors((p) => ({ ...p, name: '' }));
                    }}
                    className={inputClass}
                  />
                  {contactErrors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-[#9e3f32]">
                      {contactErrors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="c-email" className={labelClass}>
                    Email *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={contactForm.email}
                    aria-invalid={Boolean(contactErrors.email)}
                    onChange={(e) => {
                      setContactForm((p) => ({ ...p, email: e.target.value }));
                      if (contactErrors.email) setContactErrors((p) => ({ ...p, email: '' }));
                    }}
                    className={inputClass}
                  />
                  {contactErrors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-[#9e3f32]">
                      {contactErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="c-topic" className={labelClass}>
                  Topic
                </label>
                <select
                  id="c-topic"
                  value={contactForm.topic}
                  onChange={(e) => setContactForm((p) => ({ ...p, topic: e.target.value }))}
                  className={inputClass}
                >
                  {TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="c-message" className={labelClass}>
                  Message *
                </label>
                <textarea
                  id="c-message"
                  rows={5}
                  placeholder="Your dates, number of guests, and anything you’d like to know"
                  value={contactForm.message}
                  aria-invalid={Boolean(contactErrors.message)}
                  onChange={(e) => {
                    setContactForm((p) => ({ ...p, message: e.target.value }));
                    if (contactErrors.message) setContactErrors((p) => ({ ...p, message: '' }));
                  }}
                  className={`${inputClass} resize-y`}
                />
                {contactErrors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-[#9e3f32]">
                    {contactErrors.message}
                  </p>
                )}
              </div>

              <PrimaryButton type="submit" label="Review message" variant="solid-forest" />
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
