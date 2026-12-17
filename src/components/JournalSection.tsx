import { JOURNAL_ARTICLES, JournalArticle } from '../data/galOyaData';
import { SlideText, StaggerHeading } from './MotionPrimitives';
import { ExperienceCard } from './ExperienceCard';

interface JournalSectionProps {
  onSelectArticle: (article: JournalArticle) => void;
}

export function JournalSection({ onSelectArticle }: JournalSectionProps) {
  return (
    <section id="journal"
      aria-label="Village Journal"
      className="py-24 md:py-36 px-6 md:px-10 bg-[#f2f2ee]"
    >
      <div className="max-w-[1140px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 md:mb-14">
          <div className="max-w-[460px]">
            <StaggerHeading
              text={'Village\nJournal'}
              as="h2"
              className="text-4xl md:text-[56px] font-medium leading-[1.1] text-[#2e4343]"
            />
          </div>
          <div className="max-w-[460px] flex flex-col items-start gap-5">
            <SlideText>
              <p className="text-[15px] md:text-base leading-[1.6] text-[#2e4343]/85">
                Stories, seasonal harvest dispatches, and wildlife notes from our village families, boatmen, and naturalists in Gal Oya.
              </p>
            </SlideText>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {JOURNAL_ARTICLES.map((article) => (
            <ExperienceCard
              key={article.id}
              title={article.title}
              kicker={`${article.category} · ${article.readTime}`}
              description={article.excerpt}
              image={article.image}
              alt={article.alt}
              ctaLabel="Read More"
              variant="journal"
              onExplore={() => onSelectArticle(article)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
