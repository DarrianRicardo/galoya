import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { validateContactInquiry } from '../utils/bookingLogic';
import { buildWhatsAppUrl } from '../components/WhatsAppButton';
import { PrimaryButton } from '../components/MotionPrimitives';
import { WhatsAppGlyph } from '../components/WhatsAppButton';
import type { PageProps } from '../components/PageLayout';

export function ContactPage({ activeSection, onNavigate }: PageProps) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    topic: 'Stay Inquiry',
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

  return (
    <div className="space-y-16">
      <div className="flex flex-wrap items-center gap-2 border-b border-[#2e4343]/15 pb-6">
        {[
          { id: 'contact-details', label: 'Contact Details' },
          { id: 'location', label: 'Location' },
          { id: 'enquiries', label: 'Enquiries' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onNavigate('/contact', tab.id)}
            className={`px-4 py-2 text-xs uppercase tracking-[0.14em] rounded-[4px] border transition-colors cursor-pointer ${
              activeSection === tab.id
                ? 'bg-[#20372f] text-white border-[#20372f]'
                : 'bg-white text-[#2e4343] border-[#2e4343]/20 hover:border-[#20372f]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-8">
          <section id="contact-details" className="scroll-mt-24 space-y-5">
            <h2 className="font-heading text-3xl md:text-4xl text-[#20372f]">
              Contact Details
            </h2>
            <p className="text-sm text-[#2e4343]/85 leading-relaxed">
              Reach our family reception desk directly for private scenic transfers, dawn lake permits, or seasonal harvest dates.
            </p>
            <div className="border-t border-[#2e4343]/15 pt-5 space-y-4 text-sm">
              <p>
                <span className="text-[#46665b] uppercase text-xs tracking-wider block">
                  Direct Telephone
                </span>
                <a href="tel:+94632247810" className="font-medium text-[#20372f]">
                  +94 63 224 7810
                </a>
              </p>
              <p>
                <span className="text-[#46665b] uppercase text-xs tracking-wider block">
                  WhatsApp Concierge
                </span>
                <a
                  href="https://wa.me/94632247810"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#20372f] hover:text-[#46665b] transition-colors"
                >
                  <WhatsAppGlyph className="w-4 h-4 text-[#25D366]" />
                  <span>Message +94 63 224 7810</span>
                </a>
              </p>
              <p>
                <span className="text-[#46665b] uppercase text-xs tracking-wider block">
                  Sanctuary Desk
                </span>
                <span className="font-medium text-[#20372f]">stay@galoyapaddyhuts.lk</span>
              </p>
            </div>
          </section>

          <section
            id="location"
            className="scroll-mt-24 border-t border-[#2e4343]/15 pt-6 space-y-3 text-sm"
          >
            <h3 className="font-heading text-2xl text-[#20372f] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#c89d54]" aria-hidden="true" />
              <span>Location & Scenic Transfers</span>
            </h3>
            <p className="text-[#2e4343]/90 leading-relaxed">
              Senanayake Samudraya Bund Lane, Inginiyagala, Ampara District, Eastern Sri Lanka.
            </p>
            <ul className="text-xs text-[#46665b] space-y-1.5 pt-1">
              <li>· Ella / Wellawaya Valley Road: 2.5 hrs scenic drive</li>
              <li>· Kandy via Mahiyanganaya: 3.5 hrs hill-country descent</li>
              <li>· Batticaloa Coast & Lagoon: 1.5 hrs eastern highway</li>
            </ul>
          </section>
        </div>

        <section
          id="enquiries"
          aria-label="Enquiries Form"
          className="scroll-mt-24 lg:col-span-7 bg-[#f2f2ee] p-8 md:p-10"
        >
          <h2 className="font-heading text-2xl md:text-3xl text-[#20372f] mb-6">
            Enquiries
          </h2>
          {reviewing ? (
            <div className="space-y-4">
              <h3 className="font-heading text-3xl text-[#20372f]">
                Review your enquiry, {contactForm.name}
              </h3>
              <p className="text-sm text-[#2e4343]/85 leading-relaxed">
                Open WhatsApp and press Send to share your enquiry with our hosts.
              </p>
              <p>{contactForm.topic} · {contactForm.email}</p>
              <p className="whitespace-pre-wrap break-words">{contactForm.message}</p>
              <a className="block underline" target="_blank" rel="noopener noreferrer"
                href={buildWhatsAppUrl(`${contactForm.topic} — ${contactForm.name} (${contactForm.email})\n${contactForm.message}`)}>
                Continue to WhatsApp
              </a>
              <PrimaryButton
                label="Edit enquiry"
                variant="outline-green"
                onClick={() => {
                  setReviewing(false);
                }}
              />
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-medium text-[#2e4343] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => {
                      setContactForm((p) => ({ ...p, name: e.target.value }));
                      if (contactErrors.name) setContactErrors((p) => ({ ...p, name: '' }));
                    }}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#2e4343]/25 rounded-[4px] text-sm"
                  />
                  {contactErrors.name && (
                    <p role="alert" className="text-xs text-[#9e3f32] mt-1">
                      {contactErrors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-xs font-medium text-[#2e4343] mb-1.5">
                    Email *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => {
                      setContactForm((p) => ({ ...p, email: e.target.value }));
                      if (contactErrors.email) setContactErrors((p) => ({ ...p, email: '' }));
                    }}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#2e4343]/25 rounded-[4px] text-sm"
                  />
                  {contactErrors.email && (
                    <p role="alert" className="text-xs text-[#9e3f32] mt-1">
                      {contactErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="c-topic" className="block text-xs font-medium text-[#2e4343] mb-1.5">
                  Topic
                </label>
                <select
                  id="c-topic"
                  value={contactForm.topic}
                  onChange={(e) => setContactForm((p) => ({ ...p, topic: e.target.value }))}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#2e4343]/25 rounded-[4px] text-sm"
                >
                  <option value="Stay Inquiry">Stay Inquiry</option>
                  <option value="Honeymoon & Family Stays">Honeymoon &amp; Family Stays</option>
                  <option value="Transfers & Boat Safaris">Transfers & Boat Safaris</option>
                  <option value="Ayurveda Immersion">Ayurveda Immersion</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-message" className="block text-xs font-medium text-[#2e4343] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="c-message"
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) => {
                    setContactForm((p) => ({ ...p, message: e.target.value }));
                    if (contactErrors.message) setContactErrors((p) => ({ ...p, message: '' }));
                  }}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#2e4343]/25 rounded-[4px] text-sm"
                />
                {contactErrors.message && (
                  <p role="alert" className="text-xs text-[#9e3f32] mt-1">
                    {contactErrors.message}
                  </p>
                )}
              </div>

              <PrimaryButton type="submit" label="Review enquiry" variant="solid-forest" />
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
