import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Send, X } from 'lucide-react';

export const WHATSAPP_NUMBER = '94743625066';
export const WHATSAPP_DISPLAY = '+94 74 362 5066';

const QUICK_TOPICS = [
  'Check hut availability',
  'Boat safari & transfers',
  'Village dining & Ayurveda',
];

export function buildWhatsAppUrl(text: string): string {
  const clean = text.trim() || 'Ayubowan! I would like to inquire about Gal Oya Paddy Huts.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(clean)}`;
}

export function WhatsAppGlyph({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 3C8.83 3 3 8.83 3 16c0 2.52.72 4.88 1.97 6.88L3.4 28.6l5.9-1.54A12.92 12.92 0 0 0 16 29c7.17 0 13-5.83 13-13S23.17 3 16 3zm0 23.6c-2.06 0-4.07-.56-5.82-1.62l-.42-.25-3.5.92.94-3.41-.27-.44A10.56 10.56 0 0 1 5.4 16c0-5.85 4.75-10.6 10.6-10.6S26.6 10.15 26.6 16 21.85 26.6 16 26.6zm5.81-7.94c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.58-.94-.84-1.58-1.88-1.76-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z" />
    </svg>
  );
}

export function WhatsAppButton() {
  const prefersReduced = useReducedMotion();
  const [chatOpen, setChatOpen] = useState(false);
  const [message, setMessage] = useState(
    'Ayubowan! I would like to inquire about staying at Gal Oya Paddy Huts.'
  );

  useEffect(() => {
    if (!chatOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setChatOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chatOpen]);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            role="dialog"
            aria-label="Chat with us on WhatsApp"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: prefersReduced ? 0.05 : 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-[calc(100vw-2rem)] max-w-[312px] rounded-xl overflow-hidden shadow-2xl border border-[#20372f]/15 bg-[#faf9f5] text-[#2e4343]"
          >
            {/* Compact Header */}
            <div className="bg-[#20372f] text-white px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                  <WhatsAppGlyph className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium leading-tight truncate">
                    Gal Oya Village Hosts
                  </p>
                  <p className="text-[11px] text-white/75 flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] inline-block" />
                    Typically replies quickly
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close WhatsApp popup"
                className="w-8 h-8 rounded-full hover:bg-white/10 text-white/80 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Compact Body */}
            <div className="p-3.5 space-y-3">
              <div className="bg-white rounded-lg p-3 border border-[#2e4343]/10 text-xs leading-relaxed text-[#2e4343] shadow-2xs">
                Ayubowan! Ask us about paddy huts, boat safaris, or custom dates right on WhatsApp.
              </div>

              <div className="flex flex-wrap gap-1.5">
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setMessage(`Ayubowan! I would like details on: ${topic}.`)}
                    className="text-[11px] px-2.5 py-1 rounded-full bg-[#f2f2ee] hover:bg-[#e4e6df] text-[#20372f] border border-[#2e4343]/10 transition-colors cursor-pointer"
                  >
                    {topic}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-label="WhatsApp message"
                  className="w-full px-3 py-2 text-xs bg-white border border-[#2e4343]/20 rounded-lg text-[#20372f] focus:outline-none focus:border-[#25D366] resize-none"
                />
                <a
                  href={buildWhatsAppUrl(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-semibold tracking-wide transition-colors shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Start Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Row: Small "Chat with us" Pill + WhatsApp Green Icon Button */}
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: prefersReduced ? 0.05 : 0.45, delay: prefersReduced ? 0 : 0.35 }}
        className="flex items-center gap-2.5"
      >
        {!chatOpen && (
          <button
            type="button"
            onClick={() => setChatOpen(true)}
            className="px-3 py-1.5 rounded-full bg-[#faf9f5]/95 backdrop-blur-sm text-[#20372f] border border-[#2e4343]/15 shadow-md text-xs font-medium tracking-wide hover:border-[#25D366] transition-colors cursor-pointer whitespace-nowrap"
          >
            Chat with us
          </button>
        )}

        <motion.button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label="Chat on WhatsApp"
          aria-expanded={chatOpen}
          title="Chat with us on WhatsApp"
          whileHover={prefersReduced ? undefined : { scale: 1.06, y: -2 }}
          whileTap={prefersReduced ? undefined : { scale: 0.96 }}
          className="w-12 h-12 sm:w-[54px] sm:h-[54px] rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-[0_6px_20px_rgba(37,211,102,0.4)] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] shrink-0"
        >
          {chatOpen ? (
            <X className="w-5 h-5 text-white" />
          ) : (
            <WhatsAppGlyph className="w-7 h-7 sm:w-[30px] sm:h-[30px] text-white" />
          )}
        </motion.button>
      </motion.div>
    </div>
  );
}
