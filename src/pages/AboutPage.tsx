import { Check } from 'lucide-react';
import { ABOUT_SECTIONS, ABOUT_STORY_CONTENT } from '../data/galOyaData';
import { SecondaryButton } from '../components/MotionPrimitives';
import type { PageProps } from '../components/PageLayout';

export function AboutPage({ activeSection, onNavigate }: PageProps) {
  return (
    <div className="space-y-20">
      <div className="flex flex-wrap items-center gap-2 border-b border-[#2e4343]/15 pb-6">
        {ABOUT_SECTIONS.map((sec) => {
          const isSelected = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => onNavigate('/about', sec.id)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.14em] rounded-[4px] border transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#20372f] text-white border-[#20372f]'
                  : 'bg-white text-[#2e4343] border-[#2e4343]/20 hover:border-[#20372f]'
              }`}
            >
              {sec.kicker}
            </button>
          );
        })}
      </div>

      {/* Lead Sanctuary Narrative & Archival Ledger */}
      <section
        aria-label="Gal Oya Paddy Huts Village Story"
        className="space-y-14 pb-16 border-b border-[#2e4343]/15"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[#46665b]">
              {ABOUT_STORY_CONTENT.kicker}
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-[42px] text-[#20372f] leading-[1.14] [text-wrap:balance]">
              {ABOUT_STORY_CONTENT.headline}
            </h2>
            <div className="space-y-5 max-w-[64ch] text-[15px] sm:text-base leading-[1.8] text-[#2e4343]/90">
              {ABOUT_STORY_CONTENT.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className={
                    pIdx === 0
                      ? 'first-letter:font-heading first-letter:text-5xl first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#20372f]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Archival Sanctuary Facts Column */}
          <aside className="lg:col-span-5 bg-[#f2f2ee] p-7 sm:p-8 border border-[#2e4343]/10">
            <p className="text-xs uppercase tracking-[0.18em] text-[#46665b] mb-5">
              Sanctuary Chronicle · Inginiyagala
            </p>
            <dl className="divide-y divide-[#2e4343]/15">
              {ABOUT_STORY_CONTENT.stats.map((stat) => (
                <div key={stat.label} className="py-4 first:pt-0 last:pb-0">
                  <dt className="text-xs uppercase tracking-[0.14em] text-[#46665b]">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 flex flex-col gap-0.5">
                    <span className="font-heading text-2xl text-[#20372f] tabular-nums">
                      {stat.value}
                    </span>
                    <span className="text-sm text-[#2e4343]/80 leading-snug">
                      {stat.note}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        {/* 4-Column Authentic Farming, Wildlife, Honeymoon & Family Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-2">
          {ABOUT_STORY_CONTENT.pillars.map((pillar) => (
            <article
              key={pillar.number}
              className="pt-5 border-t border-[#2e4343]/20 space-y-2.5"
            >
              <span className="block text-xs font-medium tracking-[0.16em] text-[#c89d54] tabular-nums">
                {pillar.number}
              </span>
              <h3 className="font-heading text-xl text-[#20372f]">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-[#2e4343]/85">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {ABOUT_SECTIONS.map((sec, idx) => (
        <section
          key={sec.id}
          id={sec.id}
          aria-label={sec.kicker}
          className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 border-b border-[#2e4343]/15 last:border-b-0 last:pb-0"
        >
          <div
            className={`lg:col-span-6 aspect-[4/3] overflow-hidden bg-[#20372f] ${
              idx % 2 === 1 ? 'lg:order-2' : ''
            }`}
          >
            <img loading="lazy" decoding="async"
              src={sec.image}
              alt={sec.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className={`lg:col-span-6 space-y-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
            <p className="text-xs uppercase tracking-[0.18em] text-[#46665b]">
              {sec.kicker}
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-[#20372f] [text-wrap:balance]">
              {sec.title}
            </h2>
            <p className="text-base leading-relaxed text-[#2e4343]/85">{sec.body}</p>
            <ul className="space-y-2 pt-1">
              {sec.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#20372f]"
                >
                  <Check className="w-4 h-4 text-[#46665b] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-3">
              {sec.id === 'location' ? (
                <SecondaryButton
                  label="Directions & Transfers"
                  variant="dark"
                  onClick={() => onNavigate('/contact', 'location')}
                />
              ) : sec.id === 'property' ? (
                <SecondaryButton
                  label="Explore Farming & Wildlife"
                  variant="dark"
                  onClick={() => onNavigate('/seasonal-experiences', 'village-experiences')}
                />
              ) : null}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
