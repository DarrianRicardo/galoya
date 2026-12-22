export type PageRoute =
  | '/'
  | '/about'
  | '/seasonal-experiences'
  | '/accommodation'
  | '/gallery'
  | '/contact';

export const IMAGES = {
  // Still AI-made: there is no real photo of these three yet (lake boat, spa, Rajagala ruins).
  riverSafari: '/images/gal_oya_river_safari.webp',
  herbalAyurveda: '/images/herbal_ayurveda_wellness.webp',
  rajagalaRuins: '/images/rajagalathenna_ancient_ruins.webp',
  wildlifeElephants: '/images/wildlife_elephants_lake.webp',
  botanicalLeaf: '/images/botanical_leaf_engraving.webp',
  paddyFieldsPanorama: '/images/paddy_fields_huts_panorama.jpeg',
  hutsLanternPathway: '/images/huts_lantern_pathway_dusk.jpeg',
  propertyAerial: '/images/property_aerial_top_view.jpeg',
} as const;

const ACC = '/images/accommodation';
export const ACCOMMODATION_IMAGES = {
  tentsAtNight: `${ACC}/tents_at_night.webp`,
  tentBlueHour: `${ACC}/tent_blue_hour.webp`,
  bedroom: `${ACC}/bedroom.webp`,
  bedroomPaddyView: `${ACC}/bedroom_paddy_view.webp`,
  bedFront: `${ACC}/bed_front.webp`,
  tentLounge: `${ACC}/tent_lounge.webp`,
  tentEntrance: `${ACC}/tent_entrance.webp`,
  bathroom: `${ACC}/bathroom.webp`,
  rattanLamp: `${ACC}/rattan_lamp.webp`,
  diningPavilion: `${ACC}/dining_pavilion.webp`,
  diningTable: `${ACC}/dining_table.webp`,
  tentsDaytime: `${ACC}/tents_daytime.webp`,
  tentsPaddyReflection: `${ACC}/tents_paddy_reflection.webp`,
  lanternPaddy: `${ACC}/lantern_paddy.webp`,
  tentDusk: `${ACC}/tent_dusk.webp`,
} as const;

const PROP = '/images/property';
/** Real photos of the property, its kitchen and the Vadda elder. */
export const PROPERTY_IMAGES = {
  gateSign: `${PROP}/gate_sign.jpg`,
  bedsideGuest: `${PROP}/bedside_guest.jpg`,
  bedroomDaylight: `${PROP}/bedroom_daylight.jpg`,
  gardenPond: `${PROP}/garden_pond_path.jpg`,
  clayHouse: `${PROP}/clay_house_door.jpg`,
  diningTableSet: `${PROP}/dining_table_set.jpg`,
  loungeArea: `${PROP}/lounge_area.jpg`,
  washBasin: `${PROP}/wash_basin.jpg`,
  bedCurtainsGuest: `${PROP}/bed_curtains_guest.jpg`,
  bathroomVanity: `${PROP}/bathroom_vanity.jpg`,
  diningPavilionWide: `${PROP}/dining_pavilion_wide.jpg`,
  bathroomToilet: `${PROP}/bathroom_toilet.jpg`,
  arrivalJeep: `${PROP}/arrival_gate_jeep.jpg`,
  tentDoorway: `${PROP}/tent_doorway_guest.jpg`,
  clayHearth: `${PROP}/clay_hearth_kitchen.jpg`,
  /** Hearth only, for tall crops */
  clayHearthDetail: `${PROP}/clay_hearth_detail.jpg`,
  vaddaElderHands: `${PROP}/vadda_elder_hands.jpg`,
  vaddaElder: `${PROP}/vadda_elder_portrait.jpg`,
} as const;

export const VIDEOS = {
  heroAerial: '/gal-oya.mp4',
  // First frame of the hero video, shown while the video buffers.
  heroAerialPoster: '/images/hero_video_poster.jpg',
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
  dropdown?: NavSubItem[];
}

const ABOUT_NAV_DROPDOWN: NavSubItem[] = [
  {
    label: 'Our Story',
    description: 'How a German and Sri Lankan duo found their village',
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
];

export const HEADER_NAV_LINKS: NavLinkItem[] = [
  {
    label: 'Home',
    route: '/',
  },
  {
    label: 'About Us',
    route: '/about',
    dropdown: ABOUT_NAV_DROPDOWN,
  },
  {
    label: 'Experiences',
    route: '/seasonal-experiences',
  },
  {
    label: 'Contact Us',
    route: '/contact',
  },
];

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  {
    label: 'Home',
    route: '/',
  },
  {
    label: 'About Gal Oya',
    route: '/about',
    dropdown: ABOUT_NAV_DROPDOWN,
  },
  {
    label: 'Experiences',
    route: '/seasonal-experiences',
  },
  {
    label: 'Accommodation',
    route: '/accommodation',
  },
  {
    label: 'Gallery',
    route: '/gallery',
  },
  {
    label: 'Contact Us',
    route: '/contact',
  },
];

export type ExperienceCategory = 'Adventures' | 'Village Experiences' | 'Relax & Unwind';

export interface ExperienceGroup {
  category: ExperienceCategory;
  /** URL section, e.g. /seasonal-experiences#adventures */
  section: string;
  kicker: string;
  heading: string;
}

export const EXPERIENCE_GROUPS: ExperienceGroup[] = [
  { category: 'Adventures', section: 'adventures', kicker: 'Adventure Starts Here', heading: 'Explore Our Must-Do Activities' },
  { category: 'Village Experiences', section: 'village-experiences', kicker: 'Village Experiences', heading: 'Live Like a Local' },
  { category: 'Relax & Unwind', section: 'relax-unwind', kicker: 'Slow Days in Gal Oya', heading: 'Relax & Unwind' },
];

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle?: string;
  /** Departure times and duration, where the copy gives them */
  schedule?: string;
  category: ExperienceCategory;
  /** Short line for the home page carousel */
  description: string;
  /** Full text for the Experiences page */
  fullStory: string[];
  highlights?: string[];
  image: string;
  /** Which part of the photo to keep in view when it is cropped (CSS object-position) */
  imagePosition?: string;
  alt: string;
  route: PageRoute;
}

export const SEASONAL_EXPERIENCES: ExperienceItem[] = [
  // ── Adventure Starts Here ─────────────────────────────────────────────
  {
    id: 'gal-oya-boat-safari',
    title: 'Gal Oya Boat Safari',
    subtitle: 'Explore Senanayake Lake, Gal Oya National Park',
    schedule: 'Departures at 6:30 am, 9:30 am and 3:30 pm · About 3 hours',
    category: 'Adventures',
    description:
      'Watch elephants swim between the islands of Senanayake Lake, Sri Lanka’s largest reservoir, using their trunks like snorkels.',
    fullStory: [
      'Just a short drive from Gal Oya Paddy Huts, Senanayake Lake is Sri Lanka’s largest reservoir and a hidden gem inside Gal Oya National Park. Created in 1949, it offers something you won’t find anywhere else in the country: a boat safari where elephants swim between the islands, using their trunks like snorkels. More than 100 species of birds live around the lake, and a ring of mountains frames the water. It’s an unforgettable morning or afternoon, and one of the highlights of any stay with us.',
    ],
    highlights: [
      'Created in 1949 · Sri Lanka’s largest reservoir',
      'Elephants swimming between the islands',
      'More than 100 species of birds',
    ],
    image: IMAGES.riverSafari,
    alt: 'Wooden outrigger boat on a misty lake at sunrise, with elephants along the far shore.',
    route: '/seasonal-experiences',
  },
  {
    id: 'jeep-safari-gal-oya',
    title: 'Jeep Safari in Gal Oya National Park',
    subtitle: 'Into the wild, away from the crowds',
    schedule: 'Departures at 7:00 am and 2:00 pm · About 4 hours',
    category: 'Adventures',
    description:
      'An uncrowded national park where elephant herds roam all year, and leopards and sloth bears may cross your path.',
    fullStory: [
      'Gal Oya National Park was founded in 1954 to protect the catchment of Senanayake Samudraya, Sri Lanka’s largest reservoir. Unlike the busier parks, you will often share the jungle with only one or two other jeeps. Its elephant herds can be seen all year round, and lucky guests may spot leopards, sloth bears, buffaloes and plenty of birds. The forest is also home to the three Ayurvedic herbs of triphala: Terminalia chebula, Terminalia bellirica and Emblica officinalis.',
    ],
    highlights: [
      'Founded in 1954 · Often only one or two other jeeps',
      'Elephant herds all year round',
      'Leopards, sloth bears, buffaloes and birdlife',
    ],
    image: PROPERTY_IMAGES.arrivalJeep,
    imagePosition: '100% 50%',
    alt: 'A green jeep parked at the Gal Oya Paddy Huts gate, with three people talking beside it.',
    route: '/seasonal-experiences',
  },
  {
    id: 'makara-visit-river',
    title: 'Makara Visit (Gal Oya River)',
    subtitle: 'Where serenity and adventure flow together',
    schedule: 'Departs at 8:00 am · About 5 hours',
    category: 'Adventures',
    description:
      'A natural whirlpool where the Gal Oya River pours through a rock tunnel, reached by jeep through elephant country.',
    fullStory: [
      'Makara, or “dragon’s mouth” in Sinhala, is a natural whirlpool where the Gal Oya River pours through a rock tunnel before entering Senanayake Lake. The jeep ride there takes about an hour, through country where elephants are often seen. It’s a favourite spot for birdwatchers, and home to the shy painted partridge, more often heard than seen. Walk the riverbanks, breathe in the quiet, and feel the worries of daily life drift away.',
    ],
    highlights: [
      'The “dragon’s mouth” whirlpool and rock tunnel',
      'About an hour by jeep through elephant country',
      'A favourite spot for birdwatchers',
    ],
    image: IMAGES.wildlifeElephants,
    alt: 'A herd of wild elephants drinking at the water’s edge in Gal Oya.',
    route: '/seasonal-experiences',
  },
  {
    id: 'rathugala-vadda-visit',
    title: 'Rathugala Vadda Visit',
    subtitle: 'Meet Sri Lanka’s ancient Vadda people',
    schedule: 'Any time on request · About 3 hours',
    category: 'Adventures',
    description:
      'Sit with Sri Lanka’s indigenous Vadda community, hear their stories and see fire made by striking stones.',
    fullStory: [
      'The Vadda are Sri Lanka’s indigenous people, hunter-gatherers who have lived in harmony with nature for thousands of years. At Rathugala, you can sit with the community, hear their stories and see a way of life that has changed little over the centuries. They’ll share traditional dances and blessings, and show you how they make fire by striking stones together. It’s a moving, authentic encounter with a living heritage, not a show.',
    ],
    highlights: [
      'Sri Lanka’s indigenous hunter-gatherer community',
      'Traditional dances, blessings and stories',
      'Fire made by striking stones together',
    ],
    image: PROPERTY_IMAGES.vaddaElderHands,
    imagePosition: '50% 10%',
    alt: 'A Vadda elder with long grey hair working with his hands beneath a rock shelter.',
    route: '/seasonal-experiences',
  },
  {
    id: 'rajagalathenna-visit',
    title: 'Rajagalathenna Visit',
    subtitle: 'Uncover the mysteries of Rajagala’s ancient ruins',
    schedule: 'Morning or afternoon · About 4.5 hours',
    category: 'Adventures',
    description:
      'A jeep ride and jungle trek up a forested mountain scattered with more than 600 prehistoric ruins.',
    fullStory: [
      'Rajagala is a rugged, forested mountain rising 316 m (1,038 ft) above the plains. Its archaeological site covers about 1,600 acres, with more than 600 prehistoric ruins, monuments and artifacts, including nearly 100 ancient stupas. A jeep takes you to the foot of the mountain, then a jungle trek leads you up through centuries-old ruins. It’s a perfect half day for history lovers and nature lovers alike.',
    ],
    highlights: [
      '316 m (1,038 ft) above the plains',
      '600+ prehistoric ruins and nearly 100 ancient stupas',
      'Jeep to the foot of the mountain, then a jungle trek',
    ],
    image: IMAGES.rajagalaRuins,
    alt: 'An ancient brick stupa and mossy stone stairway in misty jungle at Rajagala.',
    route: '/seasonal-experiences',
  },

  // ── Village Experiences ───────────────────────────────────────────────
  {
    id: 'sri-lankan-cooking-class',
    title: 'Sri Lankan Cooking Class',
    subtitle: 'From our garden to your plate',
    category: 'Village Experiences',
    description:
      'Pick vegetables and spices from the garden, grind your own curry paste on stone, and cook a full rice and curry spread.',
    fullStory: [
      'Join our cooks in the kitchen and learn the secrets of real Sri Lankan home cooking. Pick fresh vegetables, herbs and spices from the garden, grate coconut by hand and grind your own curry paste on a traditional stone. Then cook a full rice and curry spread, with fragrant dhal, vegetable curries and spicy sambols. Best of all, you sit down to enjoy everything you made, and take the recipes home with you.',
    ],
    image: PROPERTY_IMAGES.clayHearth,
    imagePosition: '22% 50%',
    alt: 'Clay pots on a wood-fired clay hearth in the open kitchen, with a host and a guest looking on.',
    route: '/seasonal-experiences',
  },
  {
    id: 'clay-pot-dining',
    title: 'Authentic Clay Pot Dining',
    subtitle: 'Taste the village tradition',
    category: 'Village Experiences',
    description:
      'Traditional meals cooked in clay pots over a wood fire and served on clay plates, with a view over the rice fields.',
    fullStory: [
      'In Sri Lankan villages, food has long been cooked in clay pots over a wood fire and served on clay plates. The earth keeps the food warm and gives it a gentle, smoky flavour you won’t find in a modern kitchen. At Gal Oya Paddy Huts, we serve traditional meals the same way, often with a view over the rice fields. It’s a simple, honest way to eat, and one of our guests’ favourite memories.',
    ],
    image: PROPERTY_IMAGES.diningTableSet,
    alt: 'Dining table set with clay cups and a clay bottle, overlooking the paddy fields and huts.',
    route: '/seasonal-experiences',
  },
  {
    id: 'paddy-farming-experience',
    title: 'Paddy Farming Experience',
    subtitle: 'Get your feet muddy in the rice fields',
    category: 'Village Experiences',
    description:
      'Spend a morning with local farmers: plough with buffalo, plant seedlings in the mud, or thresh the harvest by hand.',
    fullStory: [
      'Rice farming has shaped life in Gal Oya for generations, and the fields are right on our doorstep. Spend a morning with local farmers and see how rice goes from seed to harvest. Depending on the season, you can help plough with buffalo, plant seedlings in the mud, or cut and thresh the ripe grain by hand. Afterwards, rest in a field hut with a cup of tea and enjoy the wide green views. It’s fun for all ages and a true taste of rural Sri Lanka.',
    ],
    image: ACCOMMODATION_IMAGES.tentsDaytime,
    imagePosition: '85% 50%',
    alt: 'A farmer ploughing a flooded paddy field in front of the tented huts.',
    route: '/seasonal-experiences',
  },

  // ── Relax & Unwind ────────────────────────────────────────────────────
  {
    id: 'kayaking-fishing',
    title: 'Kayaking & Fishing',
    subtitle: 'Sunrise paddles and catch-your-own dinner',
    category: 'Relax & Unwind',
    description:
      'Paddle through the morning mist or a golden sunset, then catch your own fish and our kitchen will cook it for you.',
    fullStory: [
      'Glide across the calm water by kayak, either at sunrise when the mist still hangs over the fields, or at sunset when the sky turns gold. Both are a beautiful way to feel close to nature and the peace of the countryside.',
      'Love fishing? Cast a line from the pontoon and catch your own fish for lunch or dinner, and our kitchen will cook it for you. If the fish aren’t biting, don’t worry: we’ll serve you fresh prawns instead.',
    ],
    image: IMAGES.riverSafari,
    alt: 'A small wooden boat gliding across a misty lake at sunrise.',
    route: '/seasonal-experiences',
  },
  {
    id: 'spa-beauty-health',
    title: 'Spa, Beauty & Health',
    subtitle: 'Your sanctuary for calm',
    category: 'Relax & Unwind',
    description:
      'Unwind after a day of adventure with a relaxing massage, a refreshing facial or a full-body treatment.',
    fullStory: [
      'Our small spa is the perfect place to unwind after a day of adventure. Our skilled therapist offers a choice of soothing treatments for body and mind, from a relaxing massage to a refreshing facial or a full-body treatment. Take some time for yourself, and leave feeling restored and full of energy.',
    ],
    image: IMAGES.herbalAyurveda,
    alt: 'A guest relaxing in a stone bath beside a forest stream, under a small thatched pavilion.',
    route: '/seasonal-experiences',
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
    image: PROPERTY_IMAGES.clayHearthDetail,
    alt: 'Clay pot on a wood fire in the open clay hearth kitchen, with yellow flowers behind.',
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
    image: IMAGES.wildlifeElephants,
    alt: 'A herd of wild elephants drinking at the edge of the lake.',
  },
  {
    id: 'paddy-trails',
    title: 'Heirloom Paddy & Spice Trails',
    subtitle: '45 Acres of Living Agriculture',
    description:
      'Guided barefoot walks across narrow earthen bunds through organic spice plots, lotus tanks, and traditional seed-saving barns.',
    image: ACCOMMODATION_IMAGES.tentsPaddyReflection,
    alt: 'A stepping-stone path beside a flooded paddy field, with the tented huts reflected in the water.',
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
        src: ACCOMMODATION_IMAGES.bedroomPaddyView,
        alt: 'Tent bedroom with the curtains open to green paddy fields',
        category: 'Architecture',
      },
      {
        src: PROPERTY_IMAGES.diningTableSet,
        alt: 'Dining table set with clay cups, overlooking the paddy fields',
        category: 'Cuisine',
      },
    ],
  },
  {
    type: 'single',
    items: [
      {
        src: IMAGES.hutsLanternPathway,
        alt: 'The huts and lantern-lit paths among the paddy fields at dusk',
        category: 'Sanctuary',
      },
    ],
  },
  {
    type: 'stacked',
    items: [
      {
        src: IMAGES.wildlifeElephants,
        alt: 'Wild elephants drinking at the edge of the lake',
        category: 'Wildlife',
      },
      {
        src: PROPERTY_IMAGES.gardenPond,
        alt: 'Brick stepping stones around the garden pond',
        category: 'Sanctuary',
      },
    ],
  },
  {
    type: 'single',
    items: [
      {
        src: PROPERTY_IMAGES.diningPavilionWide,
        alt: 'Open dining pavilion with rattan lamps, looking out to the rice fields',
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
    image: IMAGES.wildlifeElephants,
    alt: 'A herd of wild elephants standing in the shallows of the lake.',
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
    image: ACCOMMODATION_IMAGES.lanternPaddy,
    alt: 'A blue lantern on a branch above a newly planted paddy field.',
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
    image: PROPERTY_IMAGES.clayHearthDetail,
    alt: 'Clay pot on a wood fire in the open clay hearth kitchen, with yellow flowers behind.',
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
  kicker: 'About Gal Oya Paddy Huts',
  headline: 'Village Life, the Slow Way',
  paragraphs: [
    'Tucked between green paddy fields in the heart of Sri Lanka, Gal Oya Paddy Huts is a quiet escape where simple comfort meets real village life. Our story began with a German and Sri Lankan duo searching for a place that felt truly untouched. They found it here, among rice fields, open skies and the gentle rhythm of a traditional farming village.',
    'They dreamed of a stay that would sit lightly on the land. So the huts were built in the traditional style, with natural materials, and without disturbing a single tree. Every morning starts with mist over the paddies, birdsong and the sounds of the village waking up.',
    'At Gal Oya Paddy Huts, you don’t just visit the village, you live in it. Walk the bunds between the fields, wander through our gardens, and meet the farmers who grow the rice on your plate. Every step brings something new to discover.',
    'Our goal is simple: a place where you can leave the stress of home behind, slow down, and enjoy honest food, fresh air and plenty to explore. Whether you come as a couple, on your honeymoon or with the whole family, Gal Oya Paddy Huts is a place to switch off and reconnect.',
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
        'Leave the stress of home behind over honest food cooked in clay pots, fresh air, and plenty to explore.',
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
    body: 'The huts were built in the traditional style, with natural materials, and without disturbing a single tree. Each one sits lightly on the land among the paddy fields and gardens.',
    highlights: [
      'Direct partnership with neighboring village farming families and boatmen',
    ],
    image: PROPERTY_IMAGES.clayHouse,
    alt: 'Ochre clay-plastered house with timber door and window, a guest standing in the doorway.',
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
    image: PROPERTY_IMAGES.gardenPond,
    alt: 'Brick stepping stones around a garden pond, leading to the open dining pavilion.',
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
    image: IMAGES.propertyAerial,
    alt: 'Aerial view of Gal Oya Paddy Huts surrounded by green paddy fields.',
  },
];




export type GalleryCategory = 'Huts & Grounds' | 'Paddy & Village' | 'Food' | 'Wildlife' | 'Culture';

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  alt: string;
  category: GalleryCategory;
  /** Shape of the tile in the masonry grid. */
  shape: 'tall' | 'wide' | 'square';
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  { id: 'huts-at-dusk', src: IMAGES.hutsLanternPathway, title: 'The Huts at Dusk', alt: 'The huts and lantern-lit paths among green paddy fields at dusk.', category: 'Huts & Grounds', shape: 'wide' },
  { id: 'vadda-elder', src: PROPERTY_IMAGES.vaddaElder, title: 'A Vadda Elder', alt: 'A Vadda elder with long grey hair and a white beard sitting beneath a rock shelter.', category: 'Culture', shape: 'tall' },
  { id: 'gate-sign', src: PROPERTY_IMAGES.gateSign, title: 'Welcome to Gal Oya', alt: 'The carved Gal Oya Paddy Huts sign on the entrance gate.', category: 'Huts & Grounds', shape: 'wide' },
  { id: 'dining-pavilion', src: PROPERTY_IMAGES.diningPavilionWide, title: 'The Dining Pavilion', alt: 'Open dining pavilion with rattan lamps, looking out to the rice fields.', category: 'Food', shape: 'wide' },
  { id: 'lantern', src: ACCOMMODATION_IMAGES.lanternPaddy, title: 'Lanterns in the Paddy', alt: 'A blue lantern hanging from a branch over a flooded paddy field, with a hut behind.', category: 'Paddy & Village', shape: 'tall' },
  { id: 'bedroom-daylight', src: PROPERTY_IMAGES.bedroomDaylight, title: 'Morning in the Tent', alt: 'Double bed in a canvas tent, open to the veranda and paddy fields.', category: 'Huts & Grounds', shape: 'wide' },
  { id: 'elephants', src: IMAGES.wildlifeElephants, title: 'Elephants at the Water’s Edge', alt: 'A herd of wild elephants drinking at the edge of the lake.', category: 'Wildlife', shape: 'square' },
  { id: 'clay-hearth', src: PROPERTY_IMAGES.clayHearth, title: 'The Clay Hearth', alt: 'Clay pots on a wood-fired clay hearth in the open kitchen, with a host and a guest looking on.', category: 'Food', shape: 'wide' },
  { id: 'ploughing', src: ACCOMMODATION_IMAGES.tentsDaytime, title: 'Ploughing the Fields', alt: 'A farmer ploughing a flooded paddy field in front of the tented huts.', category: 'Paddy & Village', shape: 'wide' },
  { id: 'vadda-hands', src: PROPERTY_IMAGES.vaddaElderHands, title: 'Rathugala Vadda Traditions', alt: 'A Vadda elder working with his hands beneath a rock shelter.', category: 'Culture', shape: 'tall' },
  { id: 'garden-pond', src: PROPERTY_IMAGES.gardenPond, title: 'The Garden Pond', alt: 'Brick stepping stones around a garden pond, leading to the dining pavilion.', category: 'Huts & Grounds', shape: 'wide' },
  { id: 'arrival', src: PROPERTY_IMAGES.arrivalJeep, title: 'Arriving at the Gate', alt: 'Three people talking at the Gal Oya Paddy Huts gate beside a green jeep.', category: 'Huts & Grounds', shape: 'wide' },
  { id: 'table-set', src: PROPERTY_IMAGES.diningTableSet, title: 'A Table by the Paddies', alt: 'Dining table set with clay cups, overlooking the paddy fields and huts.', category: 'Food', shape: 'wide' },
  { id: 'clay-house', src: PROPERTY_IMAGES.clayHouse, title: 'The Clay House', alt: 'Ochre clay-plastered house with a guest standing in the doorway.', category: 'Huts & Grounds', shape: 'wide' },
  { id: 'panorama', src: IMAGES.paddyFieldsPanorama, title: 'Across the Paddy Fields', alt: 'Wide view across bright green paddy fields to the huts and hills.', category: 'Paddy & Village', shape: 'wide' },
  { id: 'from-above', src: IMAGES.propertyAerial, title: 'From Above', alt: 'Top-down view of the huts, main house and pond among the paddy fields.', category: 'Huts & Grounds', shape: 'wide' },
];

// ── Accommodation ─────────────────────────────────────────────────────────

export interface AccommodationFeature {
  id: string;
  kicker: string;
  title: string;
  body: string;
  image: string;
  alt: string;
}

/** The rooms and spaces, shown as alternating photo + text rows. */
export const ACCOMMODATION_FEATURES: AccommodationFeature[] = [
  {
    id: 'bedroom',
    kicker: 'Your Room',
    title: 'A Proper Bed Under Canvas',
    body: 'Each tented hut has a comfortable double bed with crisp white linen, soft pillows and warm rattan lamps. Draw back the curtains in the morning and the paddy fields are right outside your door.',
    image: ACCOMMODATION_IMAGES.bedroomPaddyView,
    alt: 'Double bed with white linen inside a tented hut, with the curtains open to green paddy fields.',
  },
  {
    id: 'lounge',
    kicker: 'Inside the Tent',
    title: 'Space to Slow Down',
    body: 'A little lounge corner with rattan chairs and a coffee table, for a cup of tea, a book, or simply listening to the village go quiet in the evening.',
    image: ACCOMMODATION_IMAGES.tentLounge,
    alt: 'Two rattan armchairs and a small round table inside a green canvas tent, with the bed behind.',
  },
  {
    id: 'bathroom',
    kicker: 'Private Bathroom',
    title: 'Your Own Bathroom',
    body: 'Every hut has its own private bathroom with a wash basin, toilet and fresh towels, finished in warm earthy colours with a sunburst rattan mirror.',
    image: ACCOMMODATION_IMAGES.bathroom,
    alt: 'Private bathroom with a yellow wall, rattan sunburst mirror, wash basin, towels and toilet.',
  },
  {
    id: 'veranda',
    kicker: 'Your Veranda',
    title: 'A Front Porch on the Paddies',
    body: 'Each tent sits under its own roof on a raised stone platform, with a shaded veranda and chairs at the entrance. It’s the best seat in the house at sunrise and sunset.',
    image: ACCOMMODATION_IMAGES.tentEntrance,
    alt: 'Wide stone steps leading up to the green canvas entrance of a tented hut, with chairs on the veranda.',
  },
  {
    id: 'dining',
    kicker: 'Dining Pavilion',
    title: 'Meals With a View',
    body: 'Our open-air dining pavilion looks straight out over the rice fields and the row of huts. Breakfast, lunch and dinner are served here, under rattan lamps and a gentle breeze.',
    image: ACCOMMODATION_IMAGES.diningPavilion,
    alt: 'Dark wooden dining table and chairs in an open pavilion overlooking paddy fields and the tented huts.',
  },
];

export interface AccommodationAmenity {
  icon: 'bed' | 'bath' | 'aircon' | 'veranda' | 'lamp' | 'dining' | 'view' | 'garden';
  title: string;
  description: string;
}

export const ACCOMMODATION_AMENITIES: AccommodationAmenity[] = [
  { icon: 'bed', title: 'Double bed & fresh linen', description: 'Crisp white sheets, soft pillows and towels' },
  { icon: 'aircon', title: 'Air conditioning', description: 'Cool, comfortable nights in every hut' },
  { icon: 'bath', title: 'Private bathroom', description: 'Your own en-suite with basin and toilet' },
  { icon: 'veranda', title: 'Private veranda', description: 'Shaded porch with chairs at your door' },
  { icon: 'lamp', title: 'Warm rattan lighting', description: 'Handwoven lamps for cosy evenings' },
  { icon: 'dining', title: 'Open-air dining', description: 'A pavilion overlooking the rice fields' },
  { icon: 'view', title: 'Paddy field views', description: 'Green fields right outside your tent' },
  { icon: 'garden', title: 'Lantern-lit paths', description: 'Stepping-stone walks through the gardens' },
];

export const ACCOMMODATION_GALLERY: GalleryPhoto[] = [
  { id: 'acc-blue-hour', src: ACCOMMODATION_IMAGES.tentBlueHour, title: 'Evening at Your Hut', alt: 'A tented hut glowing at blue hour, with a stone path leading to its steps.', category: 'Huts & Grounds', shape: 'tall' },
  { id: 'acc-daytime', src: ACCOMMODATION_IMAGES.tentsDaytime, title: 'Huts Beside the Paddies', alt: 'The row of tented huts beside a flooded paddy field, with a farmer ploughing in front.', category: 'Huts & Grounds', shape: 'wide' },
  { id: 'acc-bedroom', src: ACCOMMODATION_IMAGES.bedroom, title: 'The Bedroom', alt: 'Double bed with a rattan floor lamp and pendant light inside a canvas tent at night.', category: 'Huts & Grounds', shape: 'wide' },
  { id: 'acc-reflection', src: ACCOMMODATION_IMAGES.tentsPaddyReflection, title: 'Reflections in the Fields', alt: 'Tented huts reflected in the water of a newly planted paddy field, with a lantern on a branch.', category: 'Huts & Grounds', shape: 'tall' },
  { id: 'acc-dining-table', src: ACCOMMODATION_IMAGES.diningTable, title: 'Set for Breakfast', alt: 'A vase of yellow flowers on a dining table in the pavilion, looking out to the fields.', category: 'Food', shape: 'tall' },
  { id: 'acc-bed-front', src: ACCOMMODATION_IMAGES.bedFront, title: 'Ready for You', alt: 'Made-up double bed with towel swans under a rattan pendant lamp.', category: 'Huts & Grounds', shape: 'tall' },
  { id: 'acc-night', src: ACCOMMODATION_IMAGES.tentsAtNight, title: 'Lights On at Night', alt: 'The tented huts lit up at night beside a small pond and stepping-stone path.', category: 'Huts & Grounds', shape: 'wide' },
  { id: 'acc-lamp', src: ACCOMMODATION_IMAGES.rattanLamp, title: 'Rattan Lamp Glow', alt: 'A handwoven rattan floor lamp casting patterned light on the tent wall.', category: 'Huts & Grounds', shape: 'tall' },
  { id: 'acc-lantern', src: ACCOMMODATION_IMAGES.lanternPaddy, title: 'Lanterns in the Paddy', alt: 'A blue lantern hanging from a branch over a flooded paddy field, with a hut behind.', category: 'Paddy & Village', shape: 'tall' },
  { id: 'acc-dusk', src: ACCOMMODATION_IMAGES.tentDusk, title: 'Dusk Over the Huts', alt: 'A tented hut at dusk under a purple and blue sky.', category: 'Huts & Grounds', shape: 'tall' },
  { id: 'acc-bedroom-day', src: PROPERTY_IMAGES.bedroomDaylight, title: 'Morning in the Tent', alt: 'Double bed in a canvas tent, open to the veranda and paddy fields.', category: 'Huts & Grounds', shape: 'wide' },
  { id: 'acc-lounge', src: PROPERTY_IMAGES.loungeArea, title: 'The Lounge', alt: 'Rattan sofa and chairs in the open-sided lounge under a rattan lamp.', category: 'Huts & Grounds', shape: 'wide' },
  { id: 'acc-vanity', src: PROPERTY_IMAGES.bathroomVanity, title: 'Your Wash Area', alt: 'Bathroom basin with a sunburst rattan mirror, clay water pot and blue towels.', category: 'Huts & Grounds', shape: 'tall' },
  { id: 'acc-doorway', src: PROPERTY_IMAGES.tentDoorway, title: 'Step Inside', alt: 'A guest opening the canvas doorway of a tent, with rattan chairs on the veranda.', category: 'Huts & Grounds', shape: 'wide' },
  { id: 'acc-basin', src: PROPERTY_IMAGES.washBasin, title: 'Handmade Details', alt: 'Sunburst rattan mirror above a wash basin and clay water pot.', category: 'Huts & Grounds', shape: 'tall' },
  { id: 'acc-bedside', src: PROPERTY_IMAGES.bedsideGuest, title: 'Room to Relax', alt: 'A guest standing beside the double bed in a curtained tent.', category: 'Huts & Grounds', shape: 'wide' },
  { id: 'acc-toilet', src: PROPERTY_IMAGES.bathroomToilet, title: 'Private Bathroom', alt: 'Clean private toilet in an earth-toned bathroom.', category: 'Huts & Grounds', shape: 'tall' },
  { id: 'acc-curtains', src: PROPERTY_IMAGES.bedCurtainsGuest, title: 'Behind the Curtains', alt: 'A guest beside the bed, looking at the cream tent curtains.', category: 'Huts & Grounds', shape: 'wide' },
];

export interface HomeStaySlide {
  id: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

/** Real accommodation photos for the home page "Paddy Hideaways" slider. */
export const HOME_STAY_SLIDES: HomeStaySlide[] = [
  {
    id: 'room',
    kicker: 'Your Room',
    title: 'A Proper Bed Under Canvas',
    description: 'A comfortable double bed with crisp white linen and warm rattan lamps, with the paddy fields just outside your door.',
    image: ACCOMMODATION_IMAGES.bedroom,
    alt: 'Double bed with white linen and a rattan floor lamp inside a tented hut.',
  },
  {
    id: 'huts',
    kicker: 'The Huts',
    title: 'Beside the Rice Fields',
    description: 'A quiet row of tented huts, each under its own roof on a raised stone platform, looking straight over the paddies.',
    image: ACCOMMODATION_IMAGES.tentsDaytime,
    alt: 'The row of tented huts beside a flooded paddy field, with a farmer ploughing in front.',
  },
  {
    id: 'bathroom',
    kicker: 'Private Bathroom',
    title: 'Your Own Bathroom',
    description: 'Every hut has its own bathroom with a wash basin, toilet and fresh towels, finished in warm earthy colours.',
    image: ACCOMMODATION_IMAGES.bathroom,
    alt: 'Private bathroom with a yellow wall, rattan sunburst mirror, wash basin and towels.',
  },
  {
    id: 'dining',
    kicker: 'Dining Pavilion',
    title: 'Meals With a View',
    description: 'Breakfast, lunch and dinner in our open-air pavilion, overlooking the rice fields and the row of huts.',
    image: ACCOMMODATION_IMAGES.diningPavilion,
    alt: 'Dining table and chairs in an open pavilion overlooking the paddy fields and huts.',
  },
  {
    id: 'night',
    kicker: 'Evenings',
    title: 'Lantern-Lit Nights',
    description: 'As the sun goes down the huts glow warm, and stepping-stone paths lead you home past the pond.',
    image: ACCOMMODATION_IMAGES.tentsAtNight,
    alt: 'The tented huts lit up at night beside a small pond and stepping-stone path.',
  },
];
