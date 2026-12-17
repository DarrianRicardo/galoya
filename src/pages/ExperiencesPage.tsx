import { SEASONAL_EXPERIENCES } from '../data/galOyaData';
import { resolveExperienceFilter } from '../utils/bookingLogic';
import { Check } from 'lucide-react';
import { SecondaryButton } from '../components/MotionPrimitives';
import type { PageProps } from '../components/PageLayout';

export function ExperiencesPage({ activeSection, onOpenReservation, onNavigate }: PageProps) {
  const experienceFilter = resolveExperienceFilter(activeSection);
  const filteredExperiences =
    experienceFilter === 'All'
      ? SEASONAL_EXPERIENCES
      : SEASONAL_EXPERIENCES.filter((exp) => exp.category === experienceFilter);

  return (
    <div id={activeSection || "all"} className="space-y-12 scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#2e4343]/15 pb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#46665b] mb-2">
            Adventure Starts Here
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl text-[#20372f] [text-wrap:balance]">
            Explore Our Must-Do Activities
          </h2>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Experiences category filter"
        >
          {(['All', 'Activities', 'Excursions', 'Nature', 'Local Experiences'] as const).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={experienceFilter === cat}
                onClick={() => onNavigate('/seasonal-experiences', cat.toLowerCase().replace(' ', '-'))}
                className={`px-4 py-2 text-xs uppercase tracking-[0.14em] rounded-[4px] border transition-colors cursor-pointer whitespace-nowrap ${
                  experienceFilter === cat
                    ? 'bg-[#20372f] text-white border-[#20372f]'
                    : 'bg-white text-[#2e4343] border-[#2e4343]/20 hover:border-[#20372f]'
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>
      </div>

      <div className="space-y-16">
        {filteredExperiences.map((exp, idx) => (
          <article
            key={exp.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 border-b border-[#2e4343]/15 last:border-b-0 last:pb-0"
          >
            <div
              className={`lg:col-span-6 aspect-[4/3] overflow-hidden bg-[#20372f] ${
                idx % 2 === 1 ? 'lg:order-2' : ''
              }`}
            >
              <img loading="lazy" decoding="async"
                src={exp.image}
                alt={exp.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <p className="text-xs uppercase tracking-[0.16em] text-[#46665b] tabular-nums">
                {String(idx + 1).padStart(2, '0')} · {exp.category} · {exp.season}
              </p>
              <div>
                <h3 className="font-heading text-3xl md:text-4xl text-[#20372f] [text-wrap:balance]">
                  {exp.title}
                </h3>
                {exp.subtitle && (
                  <p className="text-sm font-medium text-[#46665b] mt-1.5">
                    {exp.subtitle}
                  </p>
                )}
              </div>
              <p className="text-[15px] leading-[1.75] text-[#2e4343]/90 max-w-[62ch]">
                {exp.fullStory ?? exp.description}
              </p>
              {exp.highlights && exp.highlights.length > 0 && (
                <ul className="space-y-1.5 pt-1">
                  {exp.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[#20372f]"
                    >
                      <Check
                        className="w-4 h-4 text-[#46665b] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="pt-2">
                <SecondaryButton
                  label="Inquire & Arrange"
                  variant="dark"
                  onClick={() => onOpenReservation()}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
