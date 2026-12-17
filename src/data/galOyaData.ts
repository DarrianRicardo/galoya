export type PageRoute =
  | '/'
  | '/about'
  | '/seasonal-experiences'
  | '/spa-wellness'
  | '/contact';

export const IMAGES = {
  heroPaddyHuts: '/images/hero_gal_oya_paddy_huts.webp',
  hutInterior: '/images/hut_interior_veranda.webp',
  riverSafari: '/images/gal_oya_river_safari.webp',
  villageHearth: '/images/village_hearth_cuisine.webp',
  herbalAyurveda: '/images/herbal_ayurveda_wellness.webp',
  harvestGathering: '/images/paddy_harvest_gathering.webp',
  jeepSafari: '/images/gal_oya_jeep_safari.webp',
  vaddaHeritage: '/images/rathugala_vadda_heritage.webp',
  rajagalaRuins: '/images/rajagalathenna_ancient_ruins.webp',
} as const;

export const VIDEOS = {
  heroAerial: '/gal-oya.mp4',
} as const;

export interface NavSubItem {
  label: string;
  description: string;
  route: PageRoute;
  section?: string;
}

export interface NavLinkItem {
  label: string;
  route: PageRoute;
  section?: string;
  previewImage: string;
  dropdown?: NavSubItem[];
}

export const HEADER_NAV_LINKS: NavLinkItem[] = [
  {
    label: 'Home',
    route: '/',
    previewImage: IMAGES.heroPaddyHuts,
  },
  {
    label: 'About Us',
    route: '/about',
    previewImage: IMAGES.heroPaddyHuts,
  },
  {
    label: 'Experiences',
    route: '/seasonal-experiences',
    previewImage: IMAGES.riverSafari,
  },
  {
    label: 'Contact Us',
    route: '/contact',
    previewImage: IMAGES.villageHearth,
  },
];

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  {
    label: 'Home',
    route: '/',
    previewImage: IMAGES.heroPaddyHuts,
  },
  {
    label: 'About Gal Oya',
    route: '/about',
    previewImage: IMAGES.heroPaddyHuts,
    dropdown: [
      {
        label: 'Our Story',
        description: 'Roots of the Inginiyagala village collective and earth craft',
        route: '/about',
        section: 'our-story',
      },
      {
        label: 'Property',
        description: '45 acres of living heirloom rice fields and five huts',
        route: '/about',
        section: 'property',
      },
      {
        label: 'Location',
        description: 'Along Senanayake Samudraya in eastern Sri Lanka',
        route: '/about',
        section: 'location',
      },
    ],
  },
  {
    label: 'Experiences',
    route: '/seasonal-experiences',
    previewImage: IMAGES.riverSafari,
    dropdown: [
      {
        label: 'Activities',
        description: 'Hands-on paddy harvests, lantern picnics, and craft',
        route: '/seasonal-experiences',
        section: 'activities',
      },
      {
        label: 'Excursions',
        description: 'Dawn wooden boat safaris and Nilgala medicinal walks',
        route: '/seasonal-experiences',
        section: 'excursions',
      },
      {
        label: 'Nature',
        description: 'Wild elephant corridors, wetlands, and birdlife',
        route: '/seasonal-experiences',
        section: 'nature',
      },
      {
        label: 'Local Experiences',
        description: 'Village hearth cooking, weavers, and elder storytelling',
        route: '/seasonal-experiences',
        section: 'local-experiences',
      },
    ],
  },
  {
    label: 'Gal Oya Valley',
    route: '/about',
    section: 'location',
    previewImage: IMAGES.riverSafari,
  },
  {
    label: 'Ayurveda & Wellness',
    route: '/spa-wellness',
    previewImage: IMAGES.herbalAyurveda,
  },
  {
    label: 'Contact Us',
    route: '/contact',
    previewImage: IMAGES.villageHearth,
  },
];

export type ExperienceCategory = 'Activities' | 'Excursions' | 'Nature' | 'Local Experiences';

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle?: string;
  season: string;
  category: ExperienceCategory;
  description: string;
  fullStory?: string;
  highlights?: string[];
  featured?: boolean;
  image: string;
  alt: string;
  route: PageRoute;
}

export const SEASONAL_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'gal-oya-boat-safari',
    title: 'Gal Oya Boat Safari',
    subtitle: 'Explore Senanayake Lake, Gal Oya National Park',
    season: 'Year-Round · Dawn & Dusk',
    category: 'Excursions',
    featured: true,
    description:
      'Witness wild Asian elephants swimming between islands across Senanayake Lake, Sri Lanka’s largest reservoir, in Gal Oya National Park.',
    fullStory:
      'Senanayake Lake is Sri Lanka’s largest reservoir and a hidden gem within Gal Oya National Park. Created in 1949, this tranquil lake offers a one-of-a-kind boat safari experience where you can witness elephants swimming between islands—an awe-inspiring sight rarely seen anywhere else. With over 100 species of birds and breathtaking mountain ridges framing the water, it offers guests a deeply memorable connection with wild nature.',
    highlights: [
      'Created in 1949 · Sri Lanka’s largest reservoir',
      'Swimming wild elephants & 100+ bird species',
      'Direct morning & sunset departures',
    ],
    image: IMAGES.riverSafari,
    alt: 'Traditional outrigger canoe crossing Senanayake Samudraya lake with wild elephants along the misty island shore.',
    route: '/seasonal-experiences',
  },
  {
    id: 'jeep-safari-gal-oya',
    title: 'Jeep Safari in Gal Oya National Park',
    subtitle: 'Immerse Yourself in the Wild, away from the Crowds',
    season: 'Year-Round · Early Morning & Afternoon',
    category: 'Nature',
    featured: true,
    description:
      'Explore quiet forest tracks along Senanayake Samudraya’s catchment area—home to year-round wild elephants and sacred Ayurvedic Triphala trees.',
    fullStory:
      'Gal Oya National Park was established in 1954 as the primary catchment area for Senanayake Samudraya, created under the Gal Oya development project by damming the Gal Oya at Inginiyagala in 1950. Today an uncrowded sanctuary administered by the Department of Wildlife Conservation (314 km from Colombo), the park sustains thriving year-round elephant herds alongside notable Ayurvedic Triphala flora: Terminalia chebula, Terminalia bellirica, and Emblica officinalis.',
    highlights: [
      'Established 1954 · Peaceful uncrowded wilderness',
      'Year-round wild elephant herds & mountain viewpoints',
      'Native Triphala forest flora: Aralu, Bulu & Nelli',
    ],
    image: IMAGES.jeepSafari,
    alt: 'Open-top olive green safari jeep watching wild Asian elephants graze along the Nilgala woodland foothills.',
    route: '/seasonal-experiences',
  },
  {
    id: 'makara-visit-river',
    title: 'Makara Visit (Gal Oya River)',
    subtitle: 'Serenity and Adventure Flow Together',
    season: 'Year-Round · Morning & Afternoon',
    category: 'Activities',
    featured: true,
    description:
      'Embark on a tranquil river journey—meandering along sunlit Gal Oya waters by boat or walking peacefully along shaded forest riverbanks.',
    fullStory:
      'Embark on a scenic journey along the Gal Oya River where adventure meets deep tranquility. Whether gliding across clear waters by boat or walking unhurriedly along its shaded riverbanks, this peaceful retreat lets the worries of everyday life fade away—leaving you refreshed, inspired, and deeply connected to the untouched rhythm of eastern Sri Lanka.',
    highlights: [
      'Gentle boating and shaded riverbank walks',
      'Pristine forest pools and kingfisher habitats',
      'Restorative half-day escape away from daily stress',
    ],
    image: IMAGES.herbalAyurveda,
    alt: 'Clear mountain river stones and wild forest vegetation along the Gal Oya riverbanks.',
    route: '/seasonal-experiences',
  },
  {
    id: 'rathugala-vadda-visit',
    title: 'Rathugala Vadda Visit',
    subtitle: 'Step into the Culture of Sri Lanka’s Ancient Vadda People',
    season: 'Year-Round · Cultural Immersion',
    category: 'Local Experiences',
    featured: true,
    description:
      'Meet Sri Lanka’s indigenous Vadda community in Rathugala to witness ancient fire-making, forest storytelling, and living ancestral heritage.',
    fullStory:
      'Discover the timeless traditions of Sri Lanka’s indigenous Vadda people with a respectful visit to Rathugala. Known for their deep spiritual kinship with the forest, the Vadda elders share ancient wood-friction fire-making techniques, traditional dances, honey-gathering lore, and oral histories passed down through generations—a deeply moving journey into a living heritage untouched by haste.',
    highlights: [
      'Guided by elders of the Rathugala Vadda community',
      'Traditional fire-making, dances & oral forest stories',
      'Authentic ethical cultural exchange steeped in respect',
    ],
    image: IMAGES.vaddaHeritage,
    alt: 'Indigenous Rathugala elder demonstrating traditional wood-friction fire-making outside a woodland shelter.',
    route: '/seasonal-experiences',
  },
  {
    id: 'rajagalathenna-visit',
    title: 'Rajagalathenna Visit',
    subtitle: 'Uncover the Mysteries of Rajagala’s Ancient Ruins',
    season: 'Year-Round · Morning Jeep & Trek',
    category: 'Excursions',
    featured: true,
    description:
      'Ride by jeep to the mountain base and trek into quiet jungle ruins spanning 600+ prehistoric sites and nearly 100 ancient stupas.',
    fullStory:
      'Venture into the past with an expedition to Rajagalathenna, a rugged forested mountain overlooking the eastern plains. Home to over 600 prehistoric caves and ruins alongside nearly 100 ancient monastic stupas, Rajagala weaves Sri Lanka’s spiritual roots directly into wild woodland canopies. Set out on a jeep drive to the mountain base, followed by a rewarding jungle trek across centuries-old stone stairways and inscriptions.',
    highlights: [
      '600+ prehistoric archaeological ruins & ~100 ancient stupas',
      'Scenic jeep approach + guided forest mountain trek',
      'Panoramic eastern plain vistas from stone ridge plateaus',
    ],
    image: IMAGES.rajagalaRuins,
    alt: 'Centuries-old brick stupa and mossy granite stairway inside misty Rajagalathenna mountain jungle.',
    route: '/seasonal-experiences',
  },
  {
    id: 'heirloom-paddy-harvest',
    title: 'Heirloom Paddy Harvest',
    subtitle: 'Authentic Sri Lankan Village Farming Experience',
    season: 'Maha & Yala Seasons',
    category: 'Activities',
    description:
      'Walk the earthen bunds at sunrise with village farmers to sow, tend, or thresh ancient Suwandel and Kuruluthuda rice.',
    fullStory:
      'Step right outside your paddy hut into active 45-acre village terraces cared for without chemicals. Walk barefoot beside Inginiyagala farmers as morning mist lifts—learning traditional water-tank irrigation, sowing, or seasonal grain harvesting.',
    image: IMAGES.heroPaddyHuts,
    alt: 'Traditional Sri Lankan paddy huts raised on timber stilts amidst glowing emerald rice paddies at sunrise.',
    route: '/seasonal-experiences',
  },
  {
    id: 'kamatha-hearth-table',
    title: 'Kamatha Hearth Table',
    subtitle: 'Clay-Pot Curries & Lotus Leaf Suppers',
    season: 'Evening · Nightly',
    category: 'Local Experiences',
    description:
      'Savor slow-simmered clay-pot curries served over fresh lotus leaves beneath woven palm eaves lit by brass lamps.',
    image: IMAGES.villageHearth,
    alt: 'Authentic Sri Lankan village feast served in handmade clay pots on fresh banana and lotus leaves.',
    route: '/seasonal-experiences',
  },
  {
    id: 'twilight-bund-picnic',
    title: 'Twilight Paddy Bund Picnic',
    subtitle: 'Lanterns Between Mirrored Rice Fields',
    season: 'Dry Season · May – September',
    category: 'Nature',
    description:
      'Dine along a lantern-lit earthen walkway beside blooming gardens as fireflies awaken above the serene rice fields.',
    image: IMAGES.harvestGathering,
    alt: 'Lantern-lit twilight gathering along a raised earthen path between emerald rice paddies.',
    route: '/seasonal-experiences',
  },
];

export type HutCategory = 'Suites' | 'Villas';

export interface PaddyHutItem {
  id: string;
  indexLabel: string;
  category: HutCategory;
  title: string;
  tagline: string;
  description: string;
  nightlyRateUsd: number;
  areaSqFt: number;
  maxGuests: number;
  architectureNote: string;
  image: string;
  alt: string;
}

export const HIDEAWAY_HUTS: PaddyHutItem[] = [
  {
    id: 'kamatha-stilt',
    indexLabel: '01 / 04',
    category: 'Suites',
    title: 'Kamatha Stilt Paddy Hut',
    tagline: 'Elevated Timber Sanctuary Over Emerald Terraces',
    description:
      'Elevated above flooded heirloom rice terraces on hand-hewn jakwood stilts with a wraparound veranda facing the Nilgala hills.',
    nightlyRateUsd: 245,
    areaSqFt: 540,
    maxGuests: 2,
    architectureNote: 'Hand-woven iluk grass thatch · Earth-plaster walls · Rainwater cedar bath',
    image: IMAGES.hutInterior,
    alt: 'Warm wattle-and-daub bedroom opening onto cane chairs overlooking green rice terraces.',
  },
  {
    id: 'wattle-daub-villa',
    indexLabel: '02 / 04',
    category: 'Villas',
    title: 'Wattle & Daub Village Villa',
    tagline: 'Cooling Clay Earth & Courtyard Garden',
    description:
      'Naturally cool sun-dried clay walls, rolled split-bamboo chicks blinds, and a private courtyard beside ancient paddy channels.',
    nightlyRateUsd: 310,
    areaSqFt: 720,
    maxGuests: 3,
    architectureNote: 'Traditional limewashed clay · Handloom linen · Copper soaking tub',
    image: IMAGES.heroPaddyHuts,
    alt: 'Thatched mud huts nestled among flooded emerald rice terraces at morning sunrise.',
  },
  {
    id: 'samudra-lakefront',
    indexLabel: '03 / 04',
    category: 'Suites',
    title: 'Samudra Waterside Dwelling',
    tagline: 'Private Pier View Toward Elephant Islands',
    description:
      'Positioned along the quiet reed beds of Gal Oya reservoir with direct dawn boat access and a shaded hammock deck.',
    nightlyRateUsd: 365,
    areaSqFt: 810,
    maxGuests: 4,
    architectureNote: 'Reclaimed Kumbuk timber · Woven cane lounge · Stargazing deck',
    image: IMAGES.riverSafari,
    alt: 'Misty morning waters of Senanayake Samudraya viewed beside traditional wooden boats.',
  },
  {
    id: 'kuruluthuda-pavilion',
    indexLabel: '04 / 04',
    category: 'Villas',
    title: 'Kuruluthuda Family Homestead',
    tagline: 'Two-Bedroom Granary Residence',
    description:
      'Designed around a traditional rice-granary veranda with two thatched sleeping pavilions connected by timber walkways.',
    nightlyRateUsd: 490,
    areaSqFt: 1180,
    maxGuests: 6,
    architectureNote: 'Dual master sleeping pavilions · Outdoor stone shower · Dedicated butler hearth',
    image: IMAGES.harvestGathering,
    alt: 'Lantern-lit timber walkway and family dining gathering bordered by green rice fields.',
  },
];

export interface AmenityItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

export const VILLAGE_AMENITIES: AmenityItem[] = [
  {
    id: 'hearth',
    title: 'Kamatha Clay-Pot Hearth',
    subtitle: 'Wood-Fired Village Gastronomy',
    description:
      'Seasonal menus cooked in handmade clay chatti pots over cinnamon-wood embers using heirloom rice harvested steps from your veranda.',
    image: IMAGES.villageHearth,
    alt: 'Traditional clay-pot village meal on fresh banana and lotus leaves in the kamatha shelter.',
  },
  {
    id: 'ayurveda',
    title: 'Kumbuk Forest Ayurveda',
    subtitle: 'Hela Wedakama Healing Sanctuary',
    description:
      'Stone treatment pavilions cradled in ancient Kumbuk roots beside a cool mountain stream, blending warm herbal poultices and flower baths.',
    image: IMAGES.herbalAyurveda,
    alt: 'Open-air stone Ayurveda bath with frangipani petals beside a forest brook.',
  },
  {
    id: 'boat-jetty',
    title: 'Senanayake Lake Pier',
    subtitle: 'Private Dawn Expeditions',
    description:
      'Quiet electric and hand-paddled timber vessels depart our reed-lined jetty before sunrise with village naturalists and Vedda elders.',
    image: IMAGES.riverSafari,
    alt: 'Wooden outrigger boat crossing peaceful Senanayake Samudraya at dawn.',
  },
  {
    id: 'paddy-trails',
    title: 'Heirloom Paddy & Spice Trails',
    subtitle: '45 Acres of Living Agriculture',
    description:
      'Guided barefoot walks across narrow earthen bunds through organic spice plots, lotus tanks, and traditional seed-saving barns.',
    image: IMAGES.heroPaddyHuts,
    alt: 'Living green rice paddy terraces and elevated thatched huts at sunrise.',
  },
];

export interface MarqueeFrame {
  type: 'stacked' | 'single';
  items: { src: string; alt: string; category: 'Architecture' | 'Wildlife' | 'Cuisine' | 'Sanctuary' }[];
}

export const MARQUEE_FRAMES: MarqueeFrame[] = [
  {
    type: 'stacked',
    items: [
      {
        src: IMAGES.hutInterior,
        alt: 'Wattle-and-daub bedroom opening onto cane chairs overlooking rice fields',
        category: 'Architecture',
      },
      {
        src: IMAGES.villageHearth,
        alt: 'Traditional clay-pot village curries laid out over green banana leaves',
        category: 'Cuisine',
      },
    ],
  },
  {
    type: 'single',
    items: [
      {
        src: IMAGES.heroPaddyHuts,
        alt: 'Aerial dawn light over the five thatched paddy huts in Gal Oya Valley',
        category: 'Sanctuary',
      },
    ],
  },
  {
    type: 'stacked',
    items: [
      {
        src: IMAGES.riverSafari,
        alt: 'Wooden boatman paddling across misty Senanayake Samudraya toward wild elephants',
        category: 'Wildlife',
      },
      {
        src: IMAGES.herbalAyurveda,
        alt: 'Stone herbal bath scattered with white frangipani beside jungle creek',
        category: 'Sanctuary',
      },
    ],
  },
  {
    type: 'single',
    items: [
      {
        src: IMAGES.harvestGathering,
        alt: 'Lantern-lit evening feast along the mirrored emerald paddy bund',
        category: 'Cuisine',
      },
    ],
  },
];

export interface JournalArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  alt: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'swimming-elephants-gal-oya',
    category: 'Wilderness',
    readTime: '4 min read',
    title: 'Where Elephants Cross the Flooded Valley at Dawn',
    excerpt:
      'How quiet wooden outriggers along Senanayake Samudraya preserve ancient island-crossing corridors without disturbing the herds.',
    body: [
      'Before sunrise lifts the silver mist off Senanayake Samudraya, only the lap of cedar paddles breaks the stillness between submerged petrified tree trunks.',
      'Unlike noisy jeep tracks elsewhere on the island, our village boatmen navigate by wind and birdcall—letting herds of wild Asian elephants swim peacefully between grassy grazing islets.',
    ],
    image: IMAGES.riverSafari,
    alt: 'Misty dawn view of an outrigger boat passing swimming elephant islands in Gal Oya.',
  },
  {
    id: 'heirloom-rice-conservation',
    category: 'Harvest',
    readTime: '5 min read',
    title: 'Sowing Suwandel & Black Rice on Ancient Terraces',
    excerpt:
      'Returning chemical-free tank-irrigation farming to 45 acres surrounding our huts using 300-year-old Sri Lankan seed grains.',
    body: [
      'Each monsoon brings neighbors from Inginiyagala back onto the bunds with hand-woven seed baskets filled with Suwandel, Kuruluthuda, and Pachchaperumal varieties.',
      'Flooded beds act as an evening mirror for the Nilgala hills and invite openbill storks, whistling teals, and fireflies right up to the steps of our huts.',
    ],
    image: IMAGES.heroPaddyHuts,
    alt: 'Emerald terraced rice paddies surrounding elevated thatched cottages at sunrise.',
  },
  {
    id: 'kamatha-clay-pot-craft',
    category: 'Culture',
    readTime: '3 min read',
    title: 'Notes From the Kamatha: Clay Pots, Lotus Leaves & Embers',
    excerpt:
      'Why slow cooking in unglazed earthenware over dried cinnamon wood transforms humble wild greens into an unforgettable village feast.',
    body: [
      'In the open threshing shelter, nothing arrives under pressure. Coconut milk pressed by hand is gently simmered inside curved clay chatti pots seasoned over decades.',
      'Served warm across wild lotus leaves and lit by brass oil wicks, each dinner carries the smoke of cinnamon twigs and the sweetness of fresh palm treacle.',
    ],
    image: IMAGES.villageHearth,
    alt: 'Clay-pot Sri Lankan curries laid out over emerald banana leaves in evening lantern light.',
  },
];

export interface AboutPillarItem {
  number: string;
  title: string;
  description: string;
}

export interface AboutStoryContent {
  kicker: string;
  headline: string;
  paragraphs: string[];
  stats: { value: string; label: string; note: string }[];
  pillars: AboutPillarItem[];
}

export const ABOUT_STORY_CONTENT: AboutStoryContent = {
  kicker: 'About Us · Gal Oya Paddy Huts',
  headline: 'Life Among the Paddy Fields',
  paragraphs: [
    'At Gal Oya Paddy Huts, you are invited into an authentic Sri Lankan village lifestyle surrounded by living rice paddies, wild bird corridors, and blooming tropical gardens where every footpath brings a new discovery.',
  ],
  stats: [
    { value: '45 Acres', label: 'Paddy & Blooming Gardens', note: 'Active heirloom rice terraces and tropical spice plots' },
  ],
  pillars: [
    {
      number: '01.',
      title: 'Birdlife in Gal Oya',
      description:
        'Wake to mist lifting off the wetlands of Gal Oya—home to kingfishers, monitor lizards, and morning reflections of jungle ridges.',
    },
    {
      number: '02.',
      title: 'Authentic Sri Lankan Farming',
      description:
        'Join village farmers barefoot along the earthen bunds to experience traditional sowing, lotus-tank irrigation, heirloom paddy tending, and harvest rituals.',
    },
    {
      number: '03.',
      title: 'Honeymoons & Family Escapes',
      description:
        'Thoughtfully spaced cottages and blooming gardens offer secluded romance for newlyweds alongside joyful wildlife and outdoor discovery for families.',
    },
    {
      number: '04.',
      title: 'Unwind With Good Village Food',
      description:
        'Leave work stress behind over hand-harvested greens, wood-fired clay-pot curries, river-stream Ayurveda, and warm sunset conversations by the lake.',
    },
  ],
};

export interface AboutSectionContent {
  id: 'our-story' | 'property' | 'location';
  kicker: string;
  title: string;
  body: string;
  highlights: string[];
  image: string;
  alt: string;
}

export const ABOUT_SECTIONS: AboutSectionContent[] = [
  {
    id: 'our-story',
    kicker: 'Our Story',
    title: 'Built with Clay, Timber and Thatch',
    body: 'The huts at Gal Oya Paddy Huts combine natural timber, hand-plastered clay, and woven iluk thatch seamlessly among existing trees and flowering orchards.',
    highlights: [
      'Direct partnership with neighboring village farming families and boatmen',
    ],
    image: IMAGES.heroPaddyHuts,
    alt: 'Thatched paddy huts above emerald flooded rice terraces in morning light.',
  },
  {
    id: 'property',
    kicker: 'Property',
    title: 'Blooming Gardens, Wild Trails & Living Village Homesteads',
    body: 'Wander unhurried pathways wind-filtered by mango, kumbuk, and frangipani blossoms around our paddy huts. Step straight from shaded teak verandas into chemical-free heirloom rice terraces, wild nature trails, our open Kamatha dining hearth, and cooling lake shores.',
    highlights: [
      'Guided authentic Sri Lankan paddy farming & organic spice-garden walks',
      'Blooming botanical pathways linking lakefront decks with quiet paddy huts',
      'Tailored itineraries for peaceful honeymoons and multi-generational families',
    ],
    image: IMAGES.hutInterior,
    alt: 'Timber veranda overlooking emerald rice terraces inside Gal Oya Paddy Huts.',
  },
  {
    id: 'location',
    kicker: 'Location',
    title: 'Exploring the Senanayake Valley',
    body: 'Set in quiet seclusion at the gateway to Gal Oya’s wild elephant reserves, the sanctuary feels worlds away from busy city business—while remaining an effortless scenic drive from Sri Lanka’s hill country and eastern coast.',
    highlights: [
      'Direct wilderness & authentic farming immersion right outside your veranda',
      'Ella / Wellawaya scenic hill descent · ~2.5 hours',
      'Kandy via Mahiyanganaya (~3.5 hrs) · Batticaloa coast (~1.5 hrs)',
    ],
    image: IMAGES.riverSafari,
    alt: 'Wooden boat crossing peaceful waters of Senanayake Samudraya in Gal Oya.',
  },
];



