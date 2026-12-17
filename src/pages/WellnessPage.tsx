import { VILLAGE_AMENITIES } from '../data/galOyaData';

export function WellnessPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {VILLAGE_AMENITIES.map((item) => (
        <article key={item.id} className="space-y-4">
          <div className="aspect-[4/3] overflow-hidden bg-[#20372f]">
            <img loading="lazy" decoding="async"
              src={item.image}
              alt={item.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#46665b]">
            {item.subtitle}
          </p>
          <h2 className="font-heading text-3xl text-[#20372f]">{item.title}</h2>
          <p className="text-sm leading-relaxed text-[#2e4343]/85">
            {item.description}
          </p>
        </article>
      ))}
    </div>
  );
}
