import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { JournalArticle } from '../data/galOyaData';

interface LightboxModalProps {
  photo: { src: string; alt: string } | null;
  article: JournalArticle | null;
  onClose: () => void;
}

export function LightboxModal({ photo, article, onClose }: LightboxModalProps) {
  const prefersReduced = useReducedMotion();
  const isOpen = Boolean(photo || article);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={article ? article.title : photo?.alt || 'Gal Oya gallery detail'}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 bg-[#0d1914]/90 overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.05 : 0.3 }}
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="fixed top-5 right-5 z-50 w-11 h-11 rounded-full border border-white/30 bg-[#20372f] text-white hover:bg-[#46665b] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c89d54]"
          >
            <X className="w-5 h-5" />
          </button>

          {photo && !article && (
            <motion.figure
              onClick={(e) => e.stopPropagation()}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="max-w-[960px] w-full bg-[#182822] text-white overflow-hidden shadow-2xl"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[75vh] object-cover"
              />
              <figcaption className="px-6 py-4 text-sm text-white/85 font-heading text-xl">
                {photo.alt}
              </figcaption>
            </motion.figure>
          )}

          {article && (
            <motion.article
              onClick={(e) => e.stopPropagation()}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-[820px] w-full bg-[#faf9f5] text-[#2e4343] overflow-hidden shadow-2xl my-auto"
            >
              <div className="w-full h-64 sm:h-80 overflow-hidden bg-[#20372f]">
                <img
                  src={article.image}
                  alt={article.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 md:p-12">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#46665b] mb-3">
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="font-heading text-3xl md:text-4xl text-[#20372f] leading-[1.15] mb-5">
                  {article.title}
                </h2>
                <div className="space-y-4 text-base leading-[1.7] text-[#2e4343]/90">
                  {article.body.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </motion.article>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
