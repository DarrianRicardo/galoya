import { EXPERIENCE_GROUPS, SEASONAL_EXPERIENCES } from '../data/galOyaData';
import { resolveExperienceFilter } from '../utils/helpers';
import { Check, Clock } from 'lucide-react';
import type { PageProps } from '../components/PageLayout';

export function ExperiencesPage({ activeSection, onNavigate }: PageProps) {
  const experienceFilter = resolveExperienceFilter(activeSection);
  const groups =
    experienceFilter === 'All'
      ? EXPERIENCE_GROUPS
      : EXPERIENCE_GROUPS.filter((group) => group.category === experienceFilter);

  return (
    <div id={activeSection || 'all'} className="space-y-12 scroll-mt-24">
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Experiences category filter"
      >
        {[{ label: 'All', section: undefined, category: 'All' as const }, ...EXPERIENCE_GROUPS.map((g) => ({ label: g.category, section: g.section, category: g.category }))].map(
          (tab) => (
            <button
              key={tab.label}
              type="button"
              role="tab"
              aria-selected={experienceFilter === tab.category}
              onClick={() => onNavigate('/seasonal-experiences', tab.section)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.14em] rounded-[4px] border transition-colors cursor-pointer whitespace-nowrap ${
                experienceFilter === tab.category
                  ? 'bg-[#20372f] text-white border-[#20372f]'
                  : 'bg-white text-[#2e4343] border-[#2e4343]/20 hover:border-[#20372f]'
              }`}
            >
              {tab.label}
            </button>
          )
        )}
      </div>

      {groups.map((group) => {
        const items = SEASONAL_EXPERIENCES.filter((exp) => exp.category === group.category);
        return (
          <section key={group.section} aria-labelledby={`group-${group.section}`} className="space-y-12">
            <header className="border-b border-[#2e4343]/15 pb-8">
              <p className="text-xs uppercase tracking-[0.18em] text-[#46665b] mb-2">{group.kicker}</p>
              <h2
                id={`group-${group.section}`}
                className="font-heading text-3xl sm:text-4xl text-[#20372f] [text-wrap:balance]"
              >
                {group.heading}
              </h2>
            </header>

            <div className="space-y-16 pb-8">
              {items.map((exp, idx) => (
                <article
                  key={exp.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 border-b border-[#2e4343]/15 last:border-b-0 last:pb-0"
                >
                  <div
                    className={`lg:col-span-6 aspect-[4/3] overflow-hidden bg-[#20372f] ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      src={exp.image}
                      style={{ objectPosition: exp.imagePosition }}
                      alt={exp.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#46665b] tabular-nums">
                      {String(idx + 1).padStart(2, '0')} · {group.category}
                    </p>
                    <div>
                      <h3 className="font-heading text-3xl md:text-4xl text-[#20372f] [text-wrap:balance]">
                        {exp.title}
                      </h3>
                      {exp.subtitle && (
                        <p className="text-sm font-medium text-[#46665b] mt-1.5">{exp.subtitle}</p>
                      )}
                    </div>
                    {exp.fullStory.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)} className="text-[15px] leading-[1.75] text-[#2e4343]/90 max-w-[62ch]">
                        {paragraph}
                      </p>
                    ))}
                    {exp.highlights && exp.highlights.length > 0 && (
                      <ul className="space-y-1.5 pt-1">
                        {exp.highlights.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#20372f]">
                            <Check className="w-4 h-4 text-[#46665b] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {exp.schedule && (
                      <p className="flex items-start gap-2.5 border-t border-[#2e4343]/15 pt-4 text-sm font-medium text-[#20372f]">
                        <Clock className="w-4 h-4 text-[#b0843f] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{exp.schedule}</span>
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
