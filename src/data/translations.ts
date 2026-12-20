import type { GalleryCategory, Language } from '../utils/tourism';

export interface SiteContent {
  meta: {
    siteName: string;
    sinhalaName: string;
    tagline: string;
    heroSubtitle: string;
  };
  nav: {
    about: string;
    attractions: string;
    marine: string;
    gallery: string;
    contact: string;
    switchLabel: string;
    openMenu: string;
    closeMenu: string;
    mobileLinks: Array<{ href: string; label: string }>;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    typewriterPhrases: string[];
    description: string;
    primaryCta: string;
    secondaryCta: string;
    tertiaryCta: string;
    pauseLabel: string;
    playLabel: string;
    slideLabel: string;
    slides: Array<{
      id: string;
      caption: string;
      location: string;
      alt: string;
    }>;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    paragraphs: string[];
    facts: Array<{ value: string; label: string; detail: string }>;
  };
  attractions: {
    mirissaBeach: AttractionCopy;
    coconutTreeHill: AttractionCopy;
    parrotRock: AttractionCopy;
    secretBeach: AttractionCopy;
    mirissaHarbour: AttractionCopy;
    mapLinkLabel: string;
  };
  whaleWatching: {
    kicker: string;
    title: string;
    description: string;
    details: Array<{ label: string; value: string }>;
    ethicsNote: string;
    ctaLabel: string;
  };
  marineLife: {
    kicker: string;
    title: string;
    description: string;
    species: Array<{
      id: 'whale' | 'turtle' | 'dolphin' | 'reef';
      name: string;
      latin: string;
      season: string;
      summary: string;
    }>;
  };
  activities: {
    kicker: string;
    title: string;
    description: string;
    items: Array<{
      index: string;
      id: 'surf' | 'snorkel' | 'kayak' | 'cruise' | 'yoga';
      title: string;
      timing: string;
      description: string;
    }>;
  };
  hotels: {
    kicker: string;
    title: string;
    description: string;
    exploreLabel: string;
    categories: Array<{
      title: string;
      zone: string;
      vibe: string;
      description: string;
      query: string;
    }>;
  };
  dining: {
    kicker: string;
    title: string;
    description: string;
    dishes: Array<{
      name: string;
      localNote: string;
      description: string;
      time: string;
    }>;
  };
  gallery: {
    kicker: string;
    title: string;
    description: string;
    zoomIn: string;
    zoomOut: string;
    close: string;
    prev: string;
    next: string;
    openPhoto: string;
    categories: Array<{ key: GalleryCategory; label: string }>;
    items: Array<{
      id: string;
      category: Exclude<GalleryCategory, 'all'>;
      title: string;
      location: string;
      caption: string;
      alt: string;
      focalClass: string;
    }>;
  };
  travelGuide: {
    kicker: string;
    title: string;
    description: string;
    monthPrompt: string;
    months: string[];
    seasonLabels: {
      peak: { title: string; summary: string; sea: string; whale: string };
      shoulder: { title: string; summary: string; sea: string; whale: string };
      monsoon: { title: string; summary: string; sea: string; whale: string };
    };
    gettingThereTitle: string;
    routes: Array<{ from: string; duration: string; note: string }>;
    essentialsTitle: string;
    essentials: Array<{ title: string; detail: string }>;
  };
  map: {
    kicker: string;
    title: string;
    description: string;
    selectPrompt: string;
    openInMaps: string;
    distanceLabel: string;
    bestTimeLabel: string;
    coordinatesLabel: string;
    landmarks: Array<{
      id: string;
      name: string;
      category: string;
      description: string;
      distance: string;
      bestTime: string;
      tip: string;
    }>;
  };
  contact: {
    kicker: string;
    title: string;
    description: string;
    emailLabel: string;
    whatsappLabel: string;
    callLabel: string;
    socialLabel: string;
    openWhatsApp: string;
    sendEmail: string;
    callNow: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    monthLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    resetLabel: string;
    validationRequired: string;
    validationEmail: string;
    successTitle: string;
    successBody: string;
    sendViaWhatsApp: string;
    sendViaEmail: string;
  };
  footer: {
    description: string;
    exploreHeading: string;
    connectHeading: string;
    creditLine: string;
    brandLine: string;
    authorLine: string;
    copyright: string;
    backToTop: string;
  };
}

interface AttractionCopy {
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: Array<{ label: string; value: string }>;
  alt: string;
}

export const SITE_CONTENT: Record<Language, SiteContent> = {
  en: {
    meta: {
      siteName: 'MIRISSA BEACH',
      sinhalaName: 'මිරිස්ස වෙරළ තීරය',
      tagline: "The Pearl of Sri Lanka's South Coast",
      heroSubtitle: "Discover the breathtaking beauty of Sri Lanka's tropical paradise.",
    },
    nav: {
      about: 'About',
      attractions: 'Attractions',
      marine: 'Marine',
      gallery: 'Gallery',
      contact: 'Contact',
      switchLabel: 'සිංහල',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      mobileLinks: [
        { href: '#home', label: 'Home' },
        { href: '#about', label: 'About Mirissa' },
        { href: '#mirissa-beach', label: 'Attractions' },
        { href: '#whale-watching', label: 'Whale Watching' },
        { href: '#marine-life', label: 'Marine Life' },
        { href: '#hotels', label: 'Stays & Dining' },
        { href: '#gallery', label: 'Photo Gallery' },
        { href: '#travel-guide', label: 'Travel Guide' },
        { href: '#interactive-map', label: 'Interactive Map' },
        { href: '#contact', label: 'Contact' },
      ],
    },
    hero: {
      kicker: 'Southern Province · Sri Lanka',
      title: 'MIRISSA BEACH',
      subtitle: "The Pearl of Sri Lanka's South Coast",
      typewriterPhrases: [
        'Golden crescent sands & luminous turquoise swells',
        'Iconic palm-crowned headlands at sunrise',
        'Blue whales rising along the continental shelf',
        'Sheltered coves & authentic island hospitality',
      ],
      description: "Discover the breathtaking beauty of Sri Lanka's tropical paradise.",
      primaryCta: 'Explore Mirissa',
      secondaryCta: 'Discover Attractions',
      tertiaryCta: 'View Gallery',
      pauseLabel: 'Pause slideshow',
      playLabel: 'Play slideshow',
      slideLabel: 'Show slide',
      slides: [
        {
          id: 'aerial',
          caption: 'Mirissa Crescent Bay',
          location: 'Main Beach Shoreline',
          alt: 'Golden-hour aerial view of Mirissa Beach crescent bay with turquoise waves and palm canopy',
        },
        {
          id: 'hill',
          caption: 'Coconut Tree Hill',
          location: 'Eastern Headland',
          alt: 'Coconut Tree Hill in Mirissa with curved palm trees overlooking bright blue Indian Ocean waters',
        },
        {
          id: 'parrot',
          caption: 'Parrot Rock',
          location: 'Low Tide Sandbar',
          alt: 'Parrot Rock granite islet in Mirissa Beach during soft dawn sunrise and calm low tide',
        },
        {
          id: 'whale',
          caption: 'Whale Watching Waters',
          location: 'Indian Ocean Continental Shelf',
          alt: 'Blue whale raising its tail fluke in sapphire Indian Ocean water off the Mirissa coastline',
        },
      ],
    },
    about: {
      kicker: '01 · Coastal Sanctuary',
      title: 'About Mirissa',
      lead: 'A sunlit fishing village turned serene coastal refuge along the warm edge of southern Sri Lanka.',
      paragraphs: [
        'Set between Galle Fort and Matara, Mirissa folds around a graceful crescent bay sheltered by low rocky headlands. Mornings open to painted fishing boats slipping out of the harbour, while late afternoons wash the shoreline in sky-blue mist and soft golden light.',
        'Despite its worldwide acclaim for whale watching and iconic palm viewpoints, Mirissa preserves an unhurried rhythm: reef pools calm enough for morning swims, quiet hilltop paths scented with cinnamon and sea salt, and welcoming beachfront kitchens serving the morning catch.',
      ],
      facts: [
        { value: '5.95° N', label: 'Latitude', detail: 'Southern Coast, Sri Lanka' },
        { value: 'Nov – Apr', label: 'Calm Season', detail: 'Ideal seas & whale sightings' },
        { value: '27 – 30°C', label: 'Ocean Temp', detail: 'Warm year-round waters' },
        { value: '150 km', label: 'From Colombo', detail: 'Direct Southern Expressway' },
      ],
    },
    attractions: {
      mirissaBeach: {
        kicker: '02 · The Crescent Bay',
        title: 'Mirissa Beach',
        subtitle: 'Powder-soft golden sand swept by clear aquamarine Indian Ocean rollers.',
        description:
          'Stretching across a sheltered arc, the main beach blends gentle swimming shallows near its western curve with steady beginner-friendly surf breaks further out. Early risers walk the entire shoreline in quiet solitude, while dusk brings soft lantern glow along the palm fringe.',
        highlights: [
          { label: 'Best For', value: 'Swimming, Sunset Walks & Surfing' },
          { label: 'Atmosphere', value: 'Open, Sunlit & Relaxed' },
          { label: 'Peak Light', value: '06:15 – 08:30 & 17:15 – 18:15' },
        ],
        alt: 'Sweeping aerial panorama of Mirissa Beach curved golden shoreline and turquoise bay',
      },
      coconutTreeHill: {
        kicker: '03 · Signature Viewpoint',
        title: 'Coconut Tree Hill',
        subtitle: 'A sculpted terracotta promontory crowned by tall, sea-bent palms.',
        description:
          'A short walk east along the water leads to Coconut Tree Hill, Mirissa’s most photographed headland. Looking straight out across two sweeping bays and the open Indian Ocean, it offers uninterrupted sky-blue vistas at sunrise and tranquil breezes beneath the swaying canopy.',
        highlights: [
          { label: 'Elevation', value: 'Coastal Cliff Headland' },
          { label: 'Walk Time', value: '12–15 min from Main Bay' },
          { label: 'Tip', value: 'Arrive at dawn for calm light' },
        ],
        alt: 'Coconut Tree Hill headland covered with tall swaying coconut palms jutting into blue ocean waves',
      },
      parrotRock: {
        kicker: '04 · Tidal Island Lookout',
        title: 'Parrot Rock',
        subtitle: 'Cross the shimmering sandbar to stand above the entire Mirissa shoreline.',
        description:
          'Rising right out of the eastern curve of the bay, Parrot Rock is a rugged granite islet reachable on foot when the tide recedes. A short scramble reveals a 360-degree vantage over reef shallows, fishing craft, and the curved amphitheatre of palms stretching inland.',
        highlights: [
          { label: 'Access', value: 'Walkable at Low Tide' },
          { label: 'Footwear', value: 'Grip sandals advised' },
          { label: 'Panorama', value: 'Full Crescent Bay View' },
        ],
        alt: 'Parrot Rock islet connected to Mirissa beach by a shallow pastel turquoise sandbar at sunrise',
      },
      secretBeach: {
        kicker: '05 · Hidden Lagoon',
        title: 'Secret Beach',
        subtitle: 'A secluded cove tucked behind emerald palm groves and smooth boulders.',
        description:
          'Just over the western ridge lies Secret Beach—a quiet trio of small coves featuring a crystalline natural tidal pool sheltered from offshore swells. It is a serene haven for snorkeling beside darting reef fish, reading in dappled palm shade, and watching the horizon fade to silver blue.',
        highlights: [
          { label: 'Water', value: 'Calm Reef-Protected Pool' },
          { label: 'Access', value: 'Short tuk-tuk or hillside walk' },
          { label: 'Mood', value: 'Intimate & Restorative' },
        ],
        alt: 'Secluded Secret Beach lagoon with luminous aquamarine water framed by coastal boulders and palms',
      },
      mirissaHarbour: {
        kicker: '06 · Maritime Heart',
        title: 'Mirissa Harbour',
        subtitle: 'Where traditional coastal fishing meets early-morning ocean voyages.',
        description:
          'Tucked inside a protected natural cove west of the main beach, Mirissa Harbour hums gently before sunrise as crews prepare vibrant outriggers and double-deck whale-watching vessels. By golden afternoon the bay settles into a mirror of masts, reflections, and salt-air calm.',
        highlights: [
          { label: 'Departures', value: '06:30 Daily in Season' },
          { label: 'Heritage', value: 'Multi-day & Outrigger Fleet' },
          { label: 'Evening View', value: 'Still Reflections & Breezes' },
        ],
        alt: 'Mirissa Harbour bay filled with colorful traditional Sri Lankan wooden fishing boats on calm blue water',
      },
      mapLinkLabel: 'Open in Google Maps',
    },
    whaleWatching: {
      kicker: '07 · Ocean Encounter',
      title: 'Whale Watching off Mirissa',
      description:
        'Sri Lanka’s narrow continental shelf brings deep nutrient-rich water unusually close to Mirissa. Between November and April, calm morning departures venture offshore where blue whales, sperm whales, and acrobatic pods of spinner dolphins migrate along the south coast.',
      details: [
        { label: 'Prime Window', value: 'November – April' },
        { label: 'Departure', value: '06:30 AM · Mirissa Harbour' },
        { label: 'Duration', value: '3.5 – 5 Hours' },
        { label: 'Key Species', value: 'Blue & Sperm Whales' },
      ],
      ethicsNote:
        'Choose licensed, wildlife-respecting operators who maintain safe viewing distances, cut engine speed near marine mammals, and avoid crowding sightings.',
      ctaLabel: 'Explore Marine Life',
    },
    marineLife: {
      kicker: '08 · Living Ocean',
      title: 'Marine Life',
      description:
        'Beyond its sweeping shoreline, the warm waters framing Mirissa harbour one of the Indian Ocean’s most varied coastal ecosystems.',
      species: [
        {
          id: 'whale',
          name: 'Blue Whale',
          latin: 'Balaenoptera musculus',
          season: 'Nov – Apr',
          summary:
            'The largest animal on Earth travels close to Mirissa’s deep drop-off, revealing tall vertical blows and broad slate-blue tail flukes.',
        },
        {
          id: 'turtle',
          name: 'Green Sea Turtle',
          latin: 'Chelonia mydas',
          season: 'Year-round',
          summary:
            'Often sighted grazing peacefully on seagrass beds inside sheltered rocky reefs right off Mirissa and nearby bays.',
        },
        {
          id: 'dolphin',
          name: 'Spinner Dolphin',
          latin: 'Stenella longirostris',
          season: 'Nov – Apr',
          summary:
            'Playful offshore pods frequently accompany morning harbour departures, leaping and spinning above the bow wake.',
        },
        {
          id: 'reef',
          name: 'Coral Reef Fish',
          latin: 'Chaetodontidae & Labridae',
          season: 'Calm Tide Mornings',
          summary:
            'Butterflyfish, damselfish, and silver darting shoals shimmer inside the clear boulder-lined lagoon at Secret Beach.',
        },
      ],
    },
    activities: {
      kicker: '09 · Coastal Experiences',
      title: 'Beach Activities',
      description: 'From glassy sunrise sessions to unhurried golden-hour sails, shape each day by the tide.',
      items: [
        {
          index: '01',
          id: 'surf',
          title: 'Surfing & Longboarding',
          timing: 'Morning & Late Afternoon',
          description: 'Mellow sandy-bottom breaks ideal for first-timers alongside smoother reef shoulders off the headland.',
        },
        {
          index: '02',
          id: 'snorkel',
          title: 'Reef Snorkeling',
          timing: '08:00 – 11:00 Clear Light',
          description: 'Glide gently over rock gardens around Secret Beach and Turtle Bay in crystal-clear sheltered water.',
        },
        {
          index: '03',
          id: 'kayak',
          title: 'Paddle & Sea Kayaking',
          timing: 'Calm Early Tide',
          description: 'Explore quiet sea caves and glassy coastal contours beneath towering palm cliffs.',
        },
        {
          index: '04',
          id: 'cruise',
          title: 'Sunset Ocean Cruises',
          timing: '16:30 – 18:30',
          description: 'Drift past the silhouette of Coconut Tree Hill as pastel blue skies turn warm coral above the bay.',
        },
        {
          index: '05',
          id: 'yoga',
          title: 'Beachfront Yoga',
          timing: 'Sunrise Sessions',
          description: 'Unroll a mat on shaded open decks listening directly to the rhythmic pulse of the southern surf.',
        },
      ],
    },
    hotels: {
      kicker: '10 · Where to Stay',
      title: 'Hotels & Resorts',
      description:
        'From cliffside ocean villas to calm palm-shaded guesthouses, pick a neighborhood that matches your pace. Use the map links to browse current listings and availability.',
      exploreLabel: 'Browse on Maps',
      categories: [
        {
          title: 'Beachfront Boutique Stays',
          zone: 'Main Crescent Bay',
          vibe: 'Steps from the surf',
          description: 'Light-filled coastal suites and terraces opening directly onto Mirissa’s sandy shoreline and ocean breeze.',
          query: 'Boutique beachfront hotels Mirissa Beach Sri Lanka',
        },
        {
          title: 'Hillside Ocean Villas',
          zone: 'Coconut Tree Hill Ridge',
          vibe: 'Panoramic & serene',
          description: 'Elevated whitewashed retreats tucked among palms with sweeping views over the reef and horizon.',
          query: 'Ocean view villas Coconut Tree Hill Mirissa Sri Lanka',
        },
        {
          title: 'Sheltered Bay Resorts',
          zone: 'Secret Beach & Harbour Side',
          vibe: 'Quiet cove escape',
          description: 'Peaceful sanctuary resorts minutes from Secret Beach lagoon and early whale-watching departures.',
          query: 'Resorts near Secret Beach Mirissa Sri Lanka',
        },
        {
          title: 'Garden Guesthouses',
          zone: 'Mirissa Village Inland',
          vibe: 'Warm local hospitality',
          description: 'Family-run bungalows framed by tropical gardens, offering slow breakfasts and easy beach walks.',
          query: 'Guesthouses Mirissa Sri Lanka',
        },
      ],
    },
    dining: {
      kicker: '11 · Coastal Flavors',
      title: 'Restaurants & Local Food',
      description:
        'Southern Sri Lankan cuisine shines with fragrant roasted spices, creamy coconut milk, and fresh seafood brought straight ashore at dawn.',
      dishes: [
        {
          name: 'Grilled Reef Fish & Prawns',
          localNote: 'Harbour Daily Catch',
          description: 'Snapper, tuna, and tiger prawns brushed with lime, garlic, and crushed chilli over open beachside embers.',
          time: 'Dinner · 18:00 onward',
        },
        {
          name: 'Rice & Coastal Curry',
          localNote: 'බත් සහ මාළු ඇඹුල් තියල්',
          description: 'Steamed rice paired with tangy goraka fish curry, creamy dhal, coconut sambol, and seasonal village greens.',
          time: 'Lunch · 12:00 – 15:00',
        },
        {
          name: 'Crisp Egg Hoppers',
          localNote: 'බිත්තර ආප්ප',
          description: 'Lacy fermented rice-flour bowls with golden edges served warm alongside fiery onion-lime lunu miris.',
          time: 'Morning & Evening',
        },
        {
          name: 'Tropical Fruit & Smoothie Bowls',
          localNote: 'Beach Café Classics',
          description: 'Chilled king mango, passion fruit, papaya, and toasted coconut topped with fresh island honey after a swim.',
          time: 'Breakfast · 07:30 – 11:30',
        },
        {
          name: 'Golden King Coconut',
          localNote: 'තැඹිලි · Thambili',
          description: 'Naturally cool, mineral-rich hydration cracked fresh beneath the shade of the Mirissa palms.',
          time: 'All Day',
        },
      ],
    },
    gallery: {
      kicker: '12 · Visual Journal',
      title: 'Photo Gallery',
      description: 'Filter real moments across Mirissa’s crescent bay, headlands, marine waters, and harbour.',
      zoomIn: 'Zoom in',
      zoomOut: 'Reset zoom',
      close: 'Close gallery viewer',
      prev: 'Previous photograph',
      next: 'Next photograph',
      openPhoto: 'Open full view of',
      categories: [
        { key: 'all', label: 'All Moments' },
        { key: 'aerial', label: 'Coastline' },
        { key: 'landmarks', label: 'Landmarks' },
        { key: 'marine', label: 'Marine Life' },
        { key: 'harbour', label: 'Harbour & Coves' },
      ],
      items: [
        {
          id: 'g-aerial',
          category: 'aerial',
          title: 'Golden Crescent Bay',
          location: 'Mirissa Beach',
          caption: 'Morning sunlight gliding across the sweeping turquoise curve of Mirissa Bay.',
          alt: 'Aerial morning view of Mirissa Beach curved sandy shoreline and azure Indian Ocean waves',
          focalClass: 'object-center',
        },
        {
          id: 'g-hill',
          category: 'landmarks',
          title: 'Coconut Tree Hill',
          location: 'Eastern Headland',
          caption: 'Slender coastal palms rising in silhouette against sky-blue Indian Ocean swells.',
          alt: 'Coconut Tree Hill in Mirissa crowned with curved palm trees above turquoise waves',
          focalClass: 'object-center',
        },
        {
          id: 'g-parrot',
          category: 'landmarks',
          title: 'Parrot Rock at Dawn',
          location: 'Mirissa East Curve',
          caption: 'Pastel morning reflections along the shallow sandbar leading to Parrot Rock.',
          alt: 'Parrot Rock islet connected to Mirissa Beach at low tide sunrise',
          focalClass: 'object-center',
        },
        {
          id: 'g-whale',
          category: 'marine',
          title: 'Blue Whale Fluke',
          location: 'Offshore Shelf',
          caption: 'A quiet pelagic encounter south of Mirissa during calm morning currents.',
          alt: 'Blue whale raising its tail fluke in deep sapphire Indian Ocean waters',
          focalClass: 'object-center',
        },
        {
          id: 'g-secret',
          category: 'harbour',
          title: 'Secret Beach Lagoon',
          location: 'Western Cove',
          caption: 'Luminous aquamarine tide pool framed by smooth granite boulders and palms.',
          alt: 'Secret Beach sheltered turquoise lagoon and palm-lined cove in Mirissa',
          focalClass: 'object-center',
        },
        {
          id: 'g-harbour',
          category: 'harbour',
          title: 'Mirissa Harbour Fleet',
          location: 'Mirissa Harbour',
          caption: 'Traditional wooden fishing craft resting in glassy golden-hour stillness.',
          alt: 'Traditional colorful fishing boats moored in calm blue water at Mirissa Harbour',
          focalClass: 'object-center',
        },
      ],
    },
    travelGuide: {
      kicker: '13 · Plan Your Journey',
      title: 'Travel Guide',
      description: 'Check seasonal sea conditions month by month, plan your drive south, and pack lightly for tropical light.',
      monthPrompt: 'Select travel month',
      months: [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
      ],
      seasonLabels: {
        peak: {
          title: 'Peak Dry Season · Ideal Conditions',
          summary: 'Calm sapphire seas, bright blue mornings, golden sunsets, and the strongest whale-watching visibility along the continental shelf.',
          sea: 'Calm & clear — excellent for swimming and snorkeling.',
          whale: 'Prime operating season from Mirissa Harbour.',
        },
        shoulder: {
          title: 'Shoulder Season · Quiet & Breezy',
          summary: 'Fewer visitors, soft dramatic cloud skies, lush green hillsides, and occasional passing tropical showers between sunny spells.',
          sea: 'Moderate swell — great for coastal walks and scenic photography.',
          whale: 'Limited departures depending on daily marine forecasts.',
        },
        monsoon: {
          title: 'Southwest Monsoon · Wild Surf & Lush Coast',
          summary: 'Energetic ocean swells, dramatic misty horizons, and remarkably tranquil stays across the palm-lined village.',
          sea: 'Strong swells — admire waves from headlands and obey red flags.',
          whale: 'Off-season; harbour tours generally pause until late October.',
        },
      },
      gettingThereTitle: 'Getting to Mirissa',
      routes: [
        {
          from: 'Colombo (E01 Expressway)',
          duration: '2.5 – 3 hrs',
          note: 'Drive south via Weligama exit, then 10 minutes along the coastal road.',
        },
        {
          from: 'Galle Fort',
          duration: '45 – 55 min',
          note: 'Scenic coastal bus, tuk-tuk, or private transfer passing Weligama Bay.',
        },
        {
          from: 'Matara Railway Station',
          duration: '20 – 25 min',
          note: 'Frequent coastal trains stop at Matara and Weligama stations daily.',
        },
      ],
      essentialsTitle: 'Visitor Essentials',
      essentials: [
        { title: 'Reef-Safe Sun Care', detail: 'Bring mineral sunscreen, sunglasses, and light linen cover-ups.' },
        { title: 'Tide Awareness', detail: 'Check local tide times before walking across the Parrot Rock sandbar.' },
        { title: 'Footwear', detail: 'Pack grip sandals for rocky coves and uneven headland paths.' },
        { title: 'Respectful Travel', detail: 'Keep beaches plastic-free and choose quiet, ethical whale-watching boats.' },
      ],
    },
    map: {
      kicker: '14 · Coastal Orientation',
      title: 'Interactive Map',
      description: 'Select any landmark pin along the Mirissa coastline to preview timing, access, and exact directions.',
      selectPrompt: 'Selected Landmark',
      openInMaps: 'Directions in Google Maps',
      distanceLabel: 'Distance',
      bestTimeLabel: 'Best Light',
      coordinatesLabel: 'Coordinates',
      landmarks: [
        {
          id: 'harbour',
          name: 'Mirissa Harbour',
          category: 'Maritime Gate',
          description: 'Departure point for morning whale-watching vessels and sheltered anchorage for Sri Lankan fishing boats.',
          distance: '1.2 km west of bay',
          bestTime: '06:00 – 07:30',
          tip: 'Arrive 20 minutes early for smooth morning boarding.',
        },
        {
          id: 'secret',
          name: 'Secret Beach',
          category: 'Hidden Cove',
          description: 'Quiet reef-sheltered aquamarine lagoon tucked behind rounded boulders and leaning coconut palms.',
          distance: '1.8 km southwest',
          bestTime: '08:00 – 10:30',
          tip: 'Take a tuk-tuk down the steep coastal lane for comfort.',
        },
        {
          id: 'beach',
          name: 'Mirissa Main Beach',
          category: 'Crescent Shoreline',
          description: 'The sweeping golden arc offering swimming shallows, beachfront dining, and sunset strolls.',
          distance: 'Central landmark',
          bestTime: 'All day · Sunset',
          tip: 'West side is calmer for wading; mid-bay suits surfing.',
        },
        {
          id: 'parrot',
          name: 'Parrot Rock',
          category: 'Tidal Islet',
          description: 'Granite headland connected at low tide with sweeping 360-degree views across the entire crescent bay.',
          distance: 'East curve of main bay',
          bestTime: 'Sunrise · Low tide',
          tip: 'Step gently along wet stone edges when waves surge.',
        },
        {
          id: 'hill',
          name: 'Coconut Tree Hill',
          category: 'Iconic Viewpoint',
          description: 'Famous palm-topped terracotta cliff projecting into twin curves of turquoise Indian Ocean.',
          distance: '1.1 km east',
          bestTime: '06:15 – 07:45',
          tip: 'Stay back from cliff edges on breezy mornings.',
        },
        {
          id: 'whales',
          name: 'Whale Watching Zone',
          category: 'Offshore Shelf',
          description: 'Deep sapphire waters south of the coastline where blue and sperm whales surface in calm season.',
          distance: '8 – 18 km offshore',
          bestTime: 'Nov – Apr mornings',
          tip: 'Bring light motion tablets and a brimmed sun hat.',
        },
      ],
    },
    contact: {
      kicker: '15 · Direct Inquiries',
      title: 'Contact',
      description:
        'Reach out directly for tourism guide inquiries, visual collaborations, or destination information about Mirissa Beach.',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      callLabel: 'Call',
      socialLabel: 'Connect & Share',
      openWhatsApp: 'Chat on WhatsApp',
      sendEmail: 'Send Email',
      callNow: 'Call Directly',
      formTitle: 'Send a Message',
      formSubtitle: 'Compose your inquiry here and open it directly in WhatsApp or your email app.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Enter your name',
      emailFieldLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      monthLabel: 'Planned Visit Month',
      messageLabel: 'Message',
      messagePlaceholder: 'Ask about beaches, viewpoints, whale-watching seasons, or local travel...',
      submitLabel: 'Prepare Inquiry',
      resetLabel: 'Send another message',
      validationRequired: 'Please complete this field.',
      validationEmail: 'Please enter a valid email address.',
      successTitle: 'Your message is ready to send',
      successBody: 'Choose WhatsApp or Email below to dispatch your inquiry directly with zero delay.',
      sendViaWhatsApp: 'Open in WhatsApp',
      sendViaEmail: 'Open in Email App',
    },
    footer: {
      description: "The Pearl of Sri Lanka's South Coast — curated coastal guide to Mirissa's golden bays, headlands, and marine sanctuary.",
      exploreHeading: 'Explore',
      connectHeading: 'Direct Contact',
      creditLine: 'DESIGNED & DEVELOPED BY',
      brandLine: 'RUSIRU CREATIVES',
      authorLine: 'RUSIRU THANUJA',
      copyright: '© 2026 MIRISSA BEACH. All rights reserved.',
      backToTop: 'Back to top',
    },
  },
  si: {
    meta: {
      siteName: 'මිරිස්ස වෙරළ තීරය',
      sinhalaName: 'MIRISSA BEACH',
      tagline: 'ශ්‍රී ලංකාවේ දකුණු වෙරළේ මුතු ඇටය',
      heroSubtitle: 'ශ්‍රී ලංකාවේ නිවර්තන පාරාදීසයේ අපූර්ව සුන්දරත්වය විඳගන්න.',
    },
    nav: {
      about: 'විස්තර',
      attractions: 'ස්ථාන',
      marine: 'සාගරය',
      gallery: 'ගැලරිය',
      contact: 'සම්බන්ධ',
      switchLabel: 'EN',
      openMenu: 'මෙනුව විවෘත කරන්න',
      closeMenu: 'මෙනුව වසන්න',
      mobileLinks: [
        { href: '#home', label: 'මුල් පිටුව' },
        { href: '#about', label: 'මිරිස්ස ගැන' },
        { href: '#mirissa-beach', label: 'ආකර්ෂණීය ස්ථාන' },
        { href: '#whale-watching', label: 'තල්මසුන් නැරඹීම' },
        { href: '#marine-life', label: 'සමුද්‍ර ජීවීන්' },
        { href: '#hotels', label: 'නවාතැන් සහ ආහාර' },
        { href: '#gallery', label: 'ඡායාරූප ගැලරිය' },
        { href: '#travel-guide', label: 'සංචාරක මාර්ගෝපදේශය' },
        { href: '#interactive-map', label: 'සිතියම' },
        { href: '#contact', label: 'සම්බන්ධ වන්න' },
      ],
    },
    hero: {
      kicker: 'දකුණු පළාත · ශ්‍රී ලංකාව',
      title: 'මිරිස්ස වෙරළ තීරය',
      subtitle: 'ශ්‍රී ලංකාවේ දකුණු වෙරළේ මුතු ඇටය',
      typewriterPhrases: [
        'රන්වන් වැලි තීරය සහ නිල්වන් ඉන්දියන් සාගර රළ',
        'හිරු උදාවේදී දිදුලන පොල් රුක් කන්ද',
        'ගැඹුරු නිල් සාගරයේ සැරිසරන නිල් තල්මසුන්',
        'නිහඬ කලපු සහ උණුසුම් ලාංකික ආගන්තුක සත්කාරය',
      ],
      description: 'ශ්‍රී ලංකාවේ නිවර්තන පාරාදීසයේ අපූර්ව සුන්දරත්වය විඳගන්න.',
      primaryCta: 'මිරිස්ස ගවේෂණය කරන්න',
      secondaryCta: 'ආකර්ෂණීය ස්ථාන',
      tertiaryCta: 'ගැලරිය බලන්න',
      pauseLabel: 'ස්ලයිඩ් දර්ශනය නවත්වන්න',
      playLabel: 'ස්ලයිඩ් දර්ශනය අරඹන්න',
      slideLabel: 'ඡායාරූපය පෙන්වන්න',
      slides: [
        {
          id: 'aerial',
          caption: 'මිරිස්ස අඩසඳ බොක්ක',
          location: 'ප්‍රධාන වෙරළ තීරය',
          alt: 'උදෑසන හිරු රැසින් දිදුලන මිරිස්ස වෙරළ තීරයේ ගුවන් ඡායාරූපය',
        },
        {
          id: 'hill',
          caption: 'පොල් ගස් කන්ද',
          location: 'නැගෙනහිර තුඩුව',
          alt: 'නිල්වන් සාගරය දෙසට නැමුණු පොල් ගස් සහිත මිරිස්ස පොල් ගස් කන්ද',
        },
        {
          id: 'parrot',
          caption: 'ගිරා ගල (Parrot Rock)',
          location: 'අඩු උදම් වැලි පරය',
          alt: 'උදෑසන හිරු උදාවේදී සන්සුන් මුහුදු ජලයෙන් වට වූ ගිරා ගල',
        },
        {
          id: 'whale',
          caption: 'තල්මසුන් නැරඹුම් කලාපය',
          location: 'ඉන්දියන් සාගර ගැඹුරු කලාපය',
          alt: 'මිරිස්ස වෙරළට ඔබ්බෙන් ගැඹුරු නිල් සාගරයේ කිමිදෙන නිල් තල්මසෙක්',
        },
      ],
    },
    about: {
      kicker: '01 · වෙරළබඩ සුරපුරය',
      title: 'මිරිස්ස ගැන',
      lead: 'ශ්‍රී ලංකාවේ දකුණු වෙරළේ නිසල ධීවර ගම්මානයක් ලොව පිළිගත් සුන්දර සංචාරක පාරාදීසයක් බවට පත් විය.',
      paragraphs: [
        'ගාල්ල සහ මාතර අතර පිහිටි මිරිස්ස අලංකාර අඩසඳ හැඩැති බොක්කක් වටා විහිදී ඇත. උදෑසන වරායෙන් පිටත්වන වර්ණවත් ධීවර යාත්‍රා මෙන්ම සැන්දෑවේ නිල්වන් අහසත් රන්වන් හිරු එළියත් මිරිස්සට අනන්‍ය සුන්දරත්වයක් එක් කරයි.',
        'තල්මසුන් නැරඹීම සහ ලෝක ප්‍රසිද්ධ පොල් ගස් කන්ද නිසා ප්‍රකට වුවද, මිරිස්ස තවමත් සන්සුන්, ආරක්ෂිත සහ නිවීහැනහිල්ලේ විවේක ගත හැකි වෙරළබඩ අත්දැකීමක් ලබා දෙයි.',
      ],
      facts: [
        { value: '5.95° N', label: 'අක්ෂාංශය', detail: 'දකුණු වෙරළ, ශ්‍රී ලංකාව' },
        { value: 'නොවැ – අප්‍රේල්', label: 'හොඳම කාලය', detail: 'සන්සුන් මුහුද සහ තල්මසුන්' },
        { value: '27 – 30°C', label: 'ජල උෂ්ණත්වය', detail: 'වසර පුරා උණුසුම් මුහුද' },
        { value: '150 km', label: 'කොළඹ සිට දුර', detail: 'දක්ෂිණ අධිවේගී මාර්ගයෙන්' },
      ],
    },
    attractions: {
      mirissaBeach: {
        kicker: '02 · අඩසඳ වෙරළ තීරය',
        title: 'මිරිස්ස වෙරළ',
        subtitle: 'පැහැදිලි නිල්වන් රළ සමඟ මුසු වන රන්වන් වැලි තීරය.',
        description:
          'ආරක්ෂිත බොක්කක් දිගේ විහිදෙන ප්‍රධාන වෙරළ තීරය පිහිනීමට සුදුසු සන්සුන් නොගැඹුරු ප්‍රදේශ මෙන්ම සර්ෆින් ක්‍රීඩාවට ගැලපෙන මෘදු රළවලින්ද සමන්විත වේ. උදෑසන ඇවිදීමට සහ සැන්දෑවේ හිරු බැසීම නැරඹීමට මෙය කදිම තැනකි.',
        highlights: [
          { label: 'වඩාත් සුදුසු', value: 'පිහිනීම, සර්ෆින් සහ සැන්දෑ ඇවිදීම' },
          { label: 'පරිසරය', value: 'විවෘත, සන්සුන් සහ හිරු රැස් පිරුණු' },
          { label: 'හොඳම වේලාව', value: '06:15 – 08:30 සහ 17:15 – 18:15' },
        ],
        alt: 'මිරිස්ස ප්‍රධාන වෙරළ තීරයේ සුන්දර ගුවන් දසුන',
      },
      coconutTreeHill: {
        kicker: '03 · ලෝක ප්‍රසිද්ධ දසුන',
        title: 'පොල් ගස් කන්ද',
        subtitle: 'නිල්වන් ඉන්දියන් සාගරය දෙසට නැමුණු උස් පොල් රුක් පිරි රතු පස් කඳු ගැටය.',
        description:
          'මිරිස්ස වෙරළේ නැගෙනහිර කෙළවරින් මිනිත්තු කිහිපයක් ඇවිද ගිය විට පොල් ගස් කන්ද හමු වේ. වෙරළ බොක්කවල් දෙකක් සහ විශාල සාගරය එකවර දිස්වන මෙම ස්ථානය උදෑසන ඡායාරූපකරණයට අතිශය ජනප්‍රියය.',
        highlights: [
          { label: 'ස්වභාවය', value: 'මුහුදුබඩ කඳු තුඩුව' },
          { label: 'ඇවිදීමේ කාලය', value: 'ප්‍රධාන වෙරළේ සිට මිනි. 12–15' },
          { label: 'උපදෙස', value: 'නිහඬ හිරු එළියට අලුයම පැමිණෙන්න' },
        ],
        alt: 'නිල්වන් මුහුද දෙසට විහිදුණු මිරිස්ස පොල් ගස් කන්ද',
      },
      parrotRock: {
        kicker: '04 · උදම් දූපත',
        title: 'ගිරා ගල (Parrot Rock)',
        subtitle: 'අඩු උදම් වේලාවට වැලි පරය හරහා පියනගා මිරිස්සේ සම්පූර්ණ දසුන විඳගන්න.',
        description:
          'ප්‍රධාන වෙරළේ නැගෙනහිර කෙළවරට නුදුරින් පිහිටි මෙම ගල් පරය උදම් අඩු වේලාවේදී පයින් ළඟා විය හැකිය. එහි මුදුනට නැගි විට මුළු මිරිස්ස බොක්ක, ධීවර බෝට්ටු සහ පොල් රුක් පිරි වෙරළ තීරය අංශක 360 කින් දැකගත හැකිය.',
        highlights: [
          { label: 'ළඟා වීම', value: 'අඩු උදම් වේලාවේදී පයින්' },
          { label: 'පාවහන්', value: 'ලිස්සන සුළු නොවන සෙරෙප්පු' },
          { label: 'දසුන', value: 'සම්පූර්ණ අඩසඳ බොක්ක' },
        ],
        alt: 'අලුයම හිරු උදාවේදී ගිරා ගල සහ නොගැඹුරු වැලි පරය',
      },
      secretBeach: {
        kicker: '05 · සැඟවුණු කලපුව',
        title: 'සීක්‍රට් බීච් (Secret Beach)',
        subtitle: 'ගල් පර සහ සිසිල් පොල් ගස් අතර සැඟවුණු පැහැදිලි නිල්වන් වෙරළ තීරය.',
        description:
          'බටහිර කඳු ගැටයට ඔබ්බෙන් පිහිටි සීක්‍රට් බීච් කුඩා ආරක්ෂිත කලපු තුනකින් සමන්විතය. මුහුදු රළෙන් ආරක්ෂිත ස්වභාවික තටාකයක ස්නෝකලින් කිරීමට සහ නිසල පරිසරයක විවේක ගැනීමට මෙය ඉතා සුදුසුය.',
        highlights: [
          { label: 'ජලය', value: 'සන්සුන් කොරල් ආරක්ෂිත තටාකය' },
          { label: 'ප්‍රවේශය', value: 'කෙටි ත්‍රිරෝද ගමනක් හෝ ඇවිදීමක්' },
          { label: 'අත්දැකීම', value: 'නිස්කලංක සහ ප්‍රබෝධමත්' },
        ],
        alt: 'ගල් පර සහ පොල් ගස් අතර පිහිටි පැහැදිලි නිල්වන් සීක්‍රට් බීච් කලපුව',
      },
      mirissaHarbour: {
        kicker: '06 · සාගර ද්වාරය',
        title: 'මිරිස්ස වරාය',
        subtitle: 'සාම්ප්‍රදායික ධීවර කර්මාන්තය සහ තල්මසුන් නැරඹුම් යාත්‍රා හමුවන තැන.',
        description:
          'ප්‍රධාන වෙරළට බටහිරින් පිහිටි ආරක්ෂිත බොක්කක පිහිටි මිරිස්ස වරාය අලුයම සිටම සජීවී වෙයි. වර්ණවත් ධීවර යාත්‍රා සහ තල්මසුන් නැරඹීමේ බෝට්ටු පිටත්වන මෙහි සැන්දෑවේ නිසල ජල පෘෂ්ඨය මත අපූරු පිළිබිඹු මැවෙයි.',
        highlights: [
          { label: 'පිටත්වීම', value: 'වාරයේදී දිනපතා පෙ.ව. 06:30' },
          { label: 'උරුමය', value: 'සාම්ප්‍රදායික ඔරු සහ බහුදින යාත්‍රා' },
          { label: 'සැන්දෑ දසුන', value: 'නිසල සාගර පිළිබිඹු' },
        ],
        alt: 'සන්සුන් නිල්වන් ජලයේ නැංගුරම් ලා ඇති මිරිස්ස වරායේ වර්ණවත් ධීවර යාත්‍රා',
      },
      mapLinkLabel: 'Google Maps හි බලන්න',
    },
    whaleWatching: {
      kicker: '07 · සාගර අත්දැකීම',
      title: 'මිරිස්සේ තල්මසුන් නැරඹීම',
      description:
        'ශ්‍රී ලංකාවේ පටු මහාද්වීපික තටකය නිසා ගැඹුරු සාගරය මිරිස්ස වෙරළට ඉතා සමීපව පිහිටයි. නොවැම්බර් සිට අප්‍රේල් දක්වා නිල් තල්මසුන්, ස්පර්ම් තල්මසුන් සහ ඩොල්ෆින් රංචු නැරඹීමට උදෑසන යාත්‍රා පිටත් වේ.',
      details: [
        { label: 'හොඳම කාලය', value: 'නොවැම්බර් – අප්‍රේල්' },
        { label: 'පිටත්වීම', value: 'පෙ.ව. 06:30 · මිරිස්ස වරාය' },
        { label: 'කාල සීමාව', value: 'පැය 3.5 – 5' },
        { label: 'ප්‍රධාන ජීවීන්', value: 'නිල් සහ ස්පර්ම් තල්මසුන්' },
      ],
      ethicsNote:
        'වනජීවී ආරක්ෂක නීති අනුගමනය කරමින් ආරක්ෂිත දුරක් තබා ගන්නා බලපත්‍රලාභී සංචාරක බෝට්ටු සේවා තෝරා ගන්න.',
      ctaLabel: 'සමුද්‍ර ජීවීන් ගවේෂණය',
    },
    marineLife: {
      kicker: '08 · ජීවමාන සාගරය',
      title: 'සමුද්‍ර ජීවීන්',
      description: 'සුන්දර වෙරළ තීරයට අමතරව මිරිස්ස අවට උණුසුම් ඉන්දියන් සාගරය පොහොසත් සමුද්‍ර ජෛව විවිධත්වයක් දරයි.',
      species: [
        {
          id: 'whale',
          name: 'නිල් තල්මසා',
          latin: 'Balaenoptera musculus',
          season: 'නොවැ – අප්‍රේල්',
          summary: 'ලොව විශාලතම සත්ත්වයා වන නිල් තල්මසා මිරිස්සේ ගැඹුරු ජල තීරයේදී දැකගත හැකිය.',
        },
        {
          id: 'turtle',
          name: 'කොළ මුහුදු කැස්බෑවා',
          latin: 'Chelonia mydas',
          season: 'වසර පුරා',
          summary: 'මිරිස්ස සහ අවට ආරක්ෂිත ගල්පර ආශ්‍රිතව නිදහසේ ආහාර සොයන කැස්බෑවන් බහුලව දැකිය හැකිය.',
        },
        {
          id: 'dolphin',
          name: 'ස්පිනර් ඩොල්ෆින්',
          latin: 'Stenella longirostris',
          season: 'නොවැ – අප්‍රේල්',
          summary: 'උදෑසන යාත්‍රා අසලින් ජලයෙන් ඉහළට පැන කරකැවෙමින් සෙල්ලම් කරන ඩොල්ෆින් රංචු අපූරු දසුනකි.',
        },
        {
          id: 'reef',
          name: 'කොරල්පර මසුන්',
          latin: 'Chaetodontidae & Labridae',
          season: 'සන්සුන් උදෑසන',
          summary: 'සීක්‍රට් බීච් කලපුවේ පැහැදිලි ජලයේ වර්ණවත් කුඩා කොරල්පර මසුන් දිදුලයි.',
        },
      ],
    },
    activities: {
      kicker: '09 · වෙරළබඩ ක්‍රියාකාරකම්',
      title: 'වෙරළබඩ අත්දැකීම්',
      description: 'අලුයම රළ මත පිහිනීමේ සිට සැන්දෑ මුහුදු සංචාර දක්වා දවස ඔබට කැමති ලෙස සැලසුම් කරන්න.',
      items: [
        {
          index: '01',
          id: 'surf',
          title: 'සර්ෆින් සහ ලෝන්ග්බෝඩ්',
          timing: 'උදෑසන සහ සැන්දෑව',
          description: 'ආධුනිකයන්ට සුදුසු වැලි පතුලක් සහිත රළ මෙන්ම පළපුරුදු අයට ගැලපෙන කොරල් තීර රළ.',
        },
        {
          index: '02',
          id: 'snorkel',
          title: 'ස්නෝකලින්',
          timing: 'පෙ.ව. 08:00 – 11:00',
          description: 'සීක්‍රට් බීච් සහ අවට පැහැදිලි ජලයේ වර්ණවත් මසුන් හා ගල්පර නැරඹීම.',
        },
        {
          index: '03',
          id: 'kayak',
          title: 'කයාක් සහ පැඩල් බෝඩ්',
          timing: 'සන්සුන් උදම් වේලාව',
          description: 'නිසල උදෑසන මුහුදේ පොල් රුක් කඳු පාමුල ඔස්සේ නිදහසේ පැද යන්න.',
        },
        {
          index: '04',
          id: 'cruise',
          title: 'සැන්දෑ මුහුදු සංචාර',
          timing: 'ප.ව. 16:30 – 18:30',
          description: 'හිරු බැස යන අහස යටින් පොල් ගස් කන්ද පසුකර යාත්‍රා කිරීමේ මිහිරි අත්දැකීම.',
        },
        {
          index: '05',
          id: 'yoga',
          title: 'වෙරළබඩ යෝගා',
          timing: 'හිරු උදාවේදී',
          description: 'මුහුදු රළ හඬට සවන් දෙමින් උදෑසන සිසිල් සුළඟේ යෝගා අභ්‍යාසවල නිරත වන්න.',
        },
      ],
    },
    hotels: {
      kicker: '10 · නවාතැන් පහසුකම්',
      title: 'හෝටල් සහ නිවාඩු නිකේතන',
      description:
        'වෙරළ අද්දර සුඛෝපභෝගී හෝටල්වල සිට සන්සුන් උද්‍යාන නවාතැන් දක්වා ඔබට ගැලපෙන කලාපය තෝරාගෙන සිතියමෙන් පිරික්සන්න.',
      exploreLabel: 'සිතියමේ සොයන්න',
      categories: [
        {
          title: 'වෙරළබඩ බුටික් හෝටල්',
          zone: 'ප්‍රධාන අඩසඳ බොක්ක',
          vibe: 'වෙරළට අඩි කිහිපයක් දුරින්',
          description: 'සාගර සුළඟට විවෘත නවීන කාමර සහ මුහුදු දසුන් සහිත සුවපහසු නවාතැන්.',
          query: 'Boutique beachfront hotels Mirissa Beach Sri Lanka',
        },
        {
          title: 'කඳු මුදුන් විලා',
          zone: 'පොල් ගස් කන්ද ආශ්‍රිතව',
          vibe: 'පුළුල් සාගර දසුන්',
          description: 'පොල් රුක් අතර පිහිටි සුදු පැහැති සන්සුන් විලා සංකීර්ණ සහ නිහඬ නිවාඩු නිකේතන.',
          query: 'Ocean view villas Coconut Tree Hill Mirissa Sri Lanka',
        },
        {
          title: 'කලපු ආශ්‍රිත නිකේතන',
          zone: 'සීක්‍රට් බීච් සහ වරාය අසල',
          vibe: 'නිසල සැඟවුණු පරිසරය',
          description: 'සීක්‍රට් බීච් සහ උදෑසන තල්මසුන් නැරඹුම් යාත්‍රා වෙත පහසුවෙන් ළඟා විය හැකි නවාතැන්.',
          query: 'Resorts near Secret Beach Mirissa Sri Lanka',
        },
        {
          title: 'ගම්බද උද්‍යාන නවාතැන්',
          zone: 'මිරිස්ස ගම්මානය',
          vibe: 'උණුසුම් දේශීය සත්කාරය',
          description: 'හරිත උද්‍යානවලින් වට වූ පවුල් හිතකාමී නිවස්න සහ නැවුම් උදෑසන ආහාර.',
          query: 'Guesthouses Mirissa Sri Lanka',
        },
      ],
    },
    dining: {
      kicker: '11 · දේශීය රස',
      title: 'අවන්හල් සහ දේශීය ආහාර',
      description: 'නැවුම් මුහුදු ආහාර, සුවඳවත් කුළුබඩු සහ පොල් කිරි රසයෙන් අනූන දකුණු ලක ආහාර සංස්කෘතිය විඳගන්න.',
      dishes: [
        {
          name: 'ග්‍රිල් කළ නැවුම් මාළු සහ ඉස්සන්',
          localNote: 'වරායේ දිනපතා අල්ල',
          description: 'දෙහි, සුදුළූණු සහ මිරිස් මිශ්‍ර කර ගිනි අඟුරු මත පිළිස්සූ නැවුම් තෝර, කෙළවල්ලා සහ ඉස්සන්.',
          time: 'රාත්‍රී ආහාර · 18:00 සිට',
        },
        {
          name: 'බත් සහ මාළු ඇඹුල් තියල්',
          localNote: 'දකුණේ උරුමය',
          description: 'ගොරකා මාළු ඇඹුල් තියල්, පරිප්පු, පොල් සම්බෝල සහ නැවුම් ගමේ එළවළු සමඟ උණුසුම් බත්.',
          time: 'දිවා ආහාර · 12:00 – 15:00',
        },
        {
          name: 'රසවත් බිත්තර ආප්ප',
          localNote: 'ලුණු මිරිස් සමඟ',
          description: 'රන්වන් දාර සහිත හැපෙනසුළු ආප්ප සහ කුළුබඩු රසැති ලුණු මිරිස්.',
          time: 'උදෑසන සහ සැන්දෑව',
        },
        {
          name: 'නිවර්තන පළතුරු බෝල්ස්',
          localNote: 'වෙරළබඩ කැෆේ',
          description: 'අඹ, පැෂන් ෆෘට්, ගස්ලබු සහ පොල් සමඟ පිළිගන්වන සිසිල් ස්මූති බෝල්ස්.',
          time: 'උදෑසන · 07:30 – 11:30',
        },
        {
          name: 'රන්වන් තැඹිලි',
          localNote: 'ස්වභාවික සිසිල් පානය',
          description: 'මිරිස්සේ හිරු රැස් මැද පොල් සෙවනේ සිසිල් වීමට අගනා ස්වභාවික පානය.',
          time: 'දවස පුරා',
        },
      ],
    },
    gallery: {
      kicker: '12 · දෘශ්‍ය සටහන්',
      title: 'ඡායාරූප ගැලරිය',
      description: 'මිරිස්සේ වෙරළ, කඳු තුඩු, සාගර ජීවීන් සහ වරායේ අපූර්ව ඡායාරූප වර්ග අනුව නරඹන්න.',
      zoomIn: 'විශාල කරන්න',
      zoomOut: 'සාමාන්‍ය ප්‍රමාණය',
      close: 'ගැලරිය වසන්න',
      prev: 'පෙර ඡායාරූපය',
      next: 'ඊළඟ ඡායාරූපය',
      openPhoto: 'විශාල කර බලන්න:',
      categories: [
        { key: 'all', label: 'සියල්ල' },
        { key: 'aerial', label: 'වෙරළ තීරය' },
        { key: 'landmarks', label: 'වැදගත් ස්ථාන' },
        { key: 'marine', label: 'සමුද්‍ර ජීවීන්' },
        { key: 'harbour', label: 'වරාය සහ කලපු' },
      ],
      items: [
        {
          id: 'g-aerial',
          category: 'aerial',
          title: 'රන්වන් අඩසඳ බොක්ක',
          location: 'මිරිස්ස වෙරළ',
          caption: 'උදෑසන හිරු එළියෙන් දිදුලන මිරිස්සේ නිල්වන් වෙරළ තීරය.',
          alt: 'මිරිස්ස වෙරළ තීරයේ උදෑසන ගුවන් ඡායාරූපය',
          focalClass: 'object-center',
        },
        {
          id: 'g-hill',
          category: 'landmarks',
          title: 'පොල් ගස් කන්ද',
          location: 'නැගෙනහිර තුඩුව',
          caption: 'නිල් අහසට එරෙහිව නැගී සිටින උස් වෙරළබඩ පොල් ගස්.',
          alt: 'මිරිස්සේ පොල් ගස් කන්දේ දසුන',
          focalClass: 'object-center',
        },
        {
          id: 'g-parrot',
          category: 'landmarks',
          title: 'අලුයම ගිරා ගල',
          location: 'නැගෙනහිර වෙරළ',
          caption: 'අඩු උදම් වේලාවේ පැහැදිලි වැලි පරය අසලින් ගිරා ගල.',
          alt: 'අලුයම හිරු උදාවේදී ගිරා ගල',
          focalClass: 'object-center',
        },
        {
          id: 'g-whale',
          category: 'marine',
          title: 'නිල් තල්මසාගේ වලිගය',
          location: 'ගැඹුරු සාගරය',
          caption: 'සන්සුන් උදෑසන මුහුදේදී දැකගත් අපූර්ව නිල් තල්මසා.',
          alt: 'ඉන්දියන් සාගරයේ කිමිදෙන නිල් තල්මසෙක්',
          focalClass: 'object-center',
        },
        {
          id: 'g-secret',
          category: 'harbour',
          title: 'සීක්‍රට් බීච් කලපුව',
          location: 'බටහිර කලපුව',
          caption: 'ගල් පර සහ පොල් ගස් සෙවනේ පිහිටි පළිඟු නිල්වන් ජල තටාකය.',
          alt: 'සීක්‍රට් බීච් කලපුවේ පැහැදිලි ජලය',
          focalClass: 'object-center',
        },
        {
          id: 'g-harbour',
          category: 'harbour',
          title: 'මිරිස්ස වරාය',
          location: 'මිරිස්ස වරාය',
          caption: 'සැන්දෑවේ නිසල ජලය මත විවේක ගන්නා සාම්ප්‍රදායික ධීවර බෝට්ටු.',
          alt: 'මිරිස්ස වරායේ නැංගුරම් ලා ඇති ධීවර යාත්‍රා',
          focalClass: 'object-center',
        },
      ],
    },
    travelGuide: {
      kicker: '13 · සංචාරක සැලැස්ම',
      title: 'සංචාරක මාර්ගෝපදේශය',
      description: 'මාසය අනුව මුහුදු තත්ත්වය පරීක්ෂා කර, ඔබගේ ගමන් මාර්ගය පහසුවෙන් සැලසුම් කරන්න.',
      monthPrompt: 'සංචාරක මාසය තෝරන්න',
      months: [
        'ජන', 'පෙබ', 'මාර්', 'අප්‍රේ', 'මැයි', 'ජූනි',
        'ජූලි', 'අගෝ', 'සැප්', 'ඔක්', 'නොවැ', 'දෙසැ',
      ],
      seasonLabels: {
        peak: {
          title: 'ප්‍රධාන වියළි සමය · හොඳම තත්ත්වය',
          summary: 'සන්සුන් නිල්වන් මුහුද, පැහැදිලි අහස සහ තල්මසුන් නැරඹීමට ඉතාමත් හිතකර කාලගුණය.',
          sea: 'පිහිනීමට සහ ස්නෝකලින් කිරීමට ඉතා පැහැදිලි සන්සුන් ජලය.',
          whale: 'මිරිස්ස වරායෙන් උපරිම ක්‍රියාකාරී සමය.',
        },
        shoulder: {
          title: 'අතරමැදි සමය · සන්සුන් සහ හරිත',
          summary: 'සංචාරකයින් අඩු නිසල පරිසරය, සුන්දර වළාකුළු අහස සහ ඉඳහිට ඇදහැලෙන කෙටි වැසි.',
          sea: 'මධ්‍යම රළ — ඇවිදීමට සහ ඡායාරූපකරණයට කදිමයි.',
          whale: 'දෛනික කාලගුණ තත්ත්වය අනුව සීමිත යාත්‍රා.',
        },
        monsoon: {
          title: 'නිරිතදිග මෝසම · රළු මුහුද සහ හරිත වෙරළ',
          summary: 'ශක්තිමත් සාගර රළ, සිසිල් සුළං සහ ඉතා නිස්කලංක වෙරළබඩ නවාතැන්.',
          sea: 'ප්‍රබල රළ — ආරක්ෂක කොඩි අනුගමනය කර වෙරළට ඉහළින් දසුන් නරඹන්න.',
          whale: 'වාරයෙන් බැහැර කාලයකි; ඔක්තෝබර් අග නැවත ආරම්භ වේ.',
        },
      },
      gettingThereTitle: 'මිරිස්සට ළඟා වන ආකාරය',
      routes: [
        {
          from: 'කොළඹ (E01 අධිවේගී මාර්ගය)',
          duration: 'පැය 2.5 – 3',
          note: 'වැලිගම පිටවීමෙන් මුහුදුබඩ මාර්ගය ඔස්සේ මිනිත්තු 10 කින් මිරිස්සට.',
        },
        {
          from: 'ගාල්ල කොටුව',
          duration: 'මිනි. 45 – 55',
          note: 'වැලිගම බොක්ක හරහා සුන්දර වෙරළබඩ බස් රථයකින් හෝ වාහනයකින්.',
        },
        {
          from: 'මාතර දුම්රිය ස්ථානය',
          duration: 'මිනි. 20 – 25',
          note: 'වෙරළබඩ දුම්රිය දිනපතා මාතර සහ වැලිගම නතර වේ.',
        },
      ],
      essentialsTitle: 'සංචාරක උපදෙස්',
      essentials: [
        { title: 'පරිසර හිතකාමී හිරු ආරක්ෂාව', detail: 'කොරල් හිතකාමී සන්ස්ක්‍රීන්, අව් කණ්ණාඩි සහ සැහැල්ලු ඇඳුම් රැගෙන එන්න.' },
        { title: 'උදම් පරීක්ෂාව', detail: 'ගිරා ගල වෙත ඇවිදීමට පෙර අඩු උදම් වේලාවන් පරීක්ෂා කරන්න.' },
        { title: 'සුදුසු පාවහන්', detail: 'ගල්පර සහ කඳු මාර්ග සඳහා ලිස්සන සුළු නොවන පාවහන් භාවිත කරන්න.' },
        { title: 'වගකිවයුතු සංචාර', detail: 'වෙරළ ප්ලාස්ටික්වලින් තොරව තබාගෙන ආචාරධර්මික බෝට්ටු සේවා තෝරාගන්න.' },
      ],
    },
    map: {
      kicker: '14 · වෙරළබඩ සිතියම',
      title: 'අන්තර්ක්‍රියාකාරී සිතියම',
      description: 'විස්තර, හොඳම වේලාව සහ ගමන් මාර්ග බැලීමට සිතියමේ ඕනෑම ස්ථානයක් තෝරන්න.',
      selectPrompt: 'තෝරාගත් ස්ථානය',
      openInMaps: 'Google Maps මාර්ගය',
      distanceLabel: 'දුර',
      bestTimeLabel: 'හොඳම වේලාව',
      coordinatesLabel: 'ඛණ්ඩාංක',
      landmarks: [
        {
          id: 'harbour',
          name: 'මිරිස්ස වරාය',
          category: 'සාගර ද්වාරය',
          description: 'උදෑසන තල්මසුන් නැරඹුම් යාත්‍රා පිටත්වන සහ ධීවර බෝට්ටු නතර කරන ආරක්ෂිත වරාය.',
          distance: 'බොක්කට 1.2 km බටහිරින්',
          bestTime: '06:00 – 07:30',
          tip: 'බෝට්ටු ගමනට මිනිත්තු 20 කට පෙර වරායට පැමිණෙන්න.',
        },
        {
          id: 'secret',
          name: 'සීක්‍රට් බීච්',
          category: 'සැඟවුණු කලපුව',
          description: 'ගල් පර සහ පොල් ගස් අතර සැඟවුණු නිස්කලංක නිල්වන් ජල තටාකය.',
          distance: '1.8 km නිරිතදිගින්',
          bestTime: '08:00 – 10:30',
          tip: 'බෑවුම් මාර්ගය සඳහා ත්‍රිරෝද රථයක් භාවිත කිරීම පහසුය.',
        },
        {
          id: 'beach',
          name: 'මිරිස්ස ප්‍රධාන වෙරළ',
          category: 'අඩසඳ වෙරළ තීරය',
          description: 'පිහිනීමට, වෙරළබඩ ආහාරවලට සහ හිරු බැසීම නැරඹීමට ප්‍රධාන වෙරළ.',
          distance: 'මධ්‍යම ස්ථානය',
          bestTime: 'දවස පුරා · සැන්දෑව',
          tip: 'බටහිර පැත්ත පිහිනීමට සන්සුන්ය; මැද කොටස සර්ෆින් සඳහාය.',
        },
        {
          id: 'parrot',
          name: 'ගිරා ගල (Parrot Rock)',
          category: 'උදම් දූපත',
          description: 'අඩු උදම් වේලාවට පයින් ළඟා විය හැකි මිරිස්සේ සම්පූර්ණ දසුන ලබා දෙන ගල් පරය.',
          distance: 'වෙරළේ නැගෙනහිර කෙළවර',
          bestTime: 'හිරු උදාව · අඩු උදම්',
          tip: 'තෙත් ගල් මත පරෙස්සමෙන් පියවර තබන්න.',
        },
        {
          id: 'hill',
          name: 'පොල් ගස් කන්ද',
          category: 'වැදගත් දසුන',
          description: 'නිල්වන් ඉන්දියන් සාගරය දෙසට නෙරා ගිය පොල් රුක් පිරි රතු පස් කඳු තුඩුව.',
          distance: '1.1 km නැගෙනහිරින්',
          bestTime: '06:15 – 07:45',
          tip: 'සුළං අධික උදෑසන කඳු ගැටයේ දාරයෙන් ඈත්ව සිටින්න.',
        },
        {
          id: 'whales',
          name: 'තල්මසුන් නැරඹුම් කලාපය',
          category: 'ගැඹුරු සාගරය',
          description: 'නිල් සහ ස්පර්ම් තල්මසුන් සැරිසරන මිරිස්සට දකුණු දිග ගැඹුරු නිල් ජල තීරය.',
          distance: 'වෙරළේ සිට 8 – 18 km',
          bestTime: 'නොවැ – අප්‍රේල් උදෑසන',
          tip: 'හිරු තොප්පියක් සහ සැහැල්ලු ආරක්ෂක ක්‍රම රැගෙන යන්න.',
        },
      ],
    },
    contact: {
      kicker: '15 · සෘජු සම්බන්ධතා',
      title: 'සම්බන්ධ වන්න',
      description: 'මිරිස්ස සංචාරක තොරතුරු, දෘශ්‍ය සහයෝගීතා සහ වෙබ් අඩවි විමසීම් සඳහා සෘජුවම අප අමතන්න.',
      emailLabel: 'විද්‍යුත් තැපෑල',
      whatsappLabel: 'WhatsApp',
      callLabel: 'දුරකථන',
      socialLabel: 'සමාජ මාධ්‍ය',
      openWhatsApp: 'WhatsApp හරහා කතා කරන්න',
      sendEmail: 'Email යවන්න',
      callNow: 'සෘජුවම අමතන්න',
      formTitle: 'පණිවිඩයක් යවන්න',
      formSubtitle: 'ඔබගේ විමසීම මෙහි ලියා WhatsApp හෝ Email හරහා සෘජුවම යොමු කරන්න.',
      nameLabel: 'ඔබගේ නම',
      namePlaceholder: 'නම ඇතුළත් කරන්න',
      emailFieldLabel: 'විද්‍යුත් තැපෑල',
      emailPlaceholder: 'you@example.com',
      monthLabel: 'පැමිණෙන මාසය',
      messageLabel: 'පණිවිඩය',
      messagePlaceholder: 'වෙරළ, නැරඹුම් ස්ථාන හෝ තල්මසුන් නැරඹුම් කාලය ගැන විමසන්න...',
      submitLabel: 'පණිවිඩය සකසන්න',
      resetLabel: 'තවත් පණිවිඩයක් යවන්න',
      validationRequired: 'කරුණාකර මෙම කොටස සම්පූර්ණ කරන්න.',
      validationEmail: 'කරුණාකර නිවැරදි විද්‍යුත් තැපෑලක් ඇතුළත් කරන්න.',
      successTitle: 'ඔබගේ පණිවිඩය යැවීමට සූදානම්',
      successBody: 'පහත WhatsApp හෝ Email බොත්තම ඔබා සෘජුවම පණිවිඩය යවන්න.',
      sendViaWhatsApp: 'WhatsApp හි විවෘත කරන්න',
      sendViaEmail: 'Email ඇප් එකේ විවෘත කරන්න',
    },
    footer: {
      description: 'ශ්‍රී ලංකාවේ දකුණු වෙරළේ මුතු ඇටය — මිරිස්සේ රන්වන් වෙරළ, කඳු තුඩු සහ සාගර උරුමය සඳහා වූ සංචාරක මාර්ගෝපදේශය.',
      exploreHeading: 'ගවේෂණය',
      connectHeading: 'සම්බන්ධ වන්න',
      creditLine: 'DESIGNED & DEVELOPED BY',
      brandLine: 'RUSIRU CREATIVES',
      authorLine: 'RUSIRU THANUJA',
      copyright: '© 2026 MIRISSA BEACH. සියලුම හිමිකම් ඇවිරිණි.',
      backToTop: 'ඉහළට',
    },
  },
};

export const CONTACT_INFO = {
  email: 'rusirucreatives@gmail.com',
  whatsapp: '0707380188',
  call: '0743267208',
} as const;

export const LANDMARK_COORDS = [
  { id: 'harbour', xPercent: 16, yPercent: 33, lat: 5.9482, lng: 80.4494 },
  { id: 'secret', xPercent: 25, yPercent: 56, lat: 5.9445, lng: 80.4519 },
  { id: 'beach', xPercent: 43, yPercent: 39, lat: 5.9447, lng: 80.4591 },
  { id: 'parrot', xPercent: 61, yPercent: 53, lat: 5.9433, lng: 80.4614 },
  { id: 'hill', xPercent: 81, yPercent: 38, lat: 5.9391, lng: 80.4661 },
  { id: 'whales', xPercent: 50, yPercent: 81, lat: 5.875, lng: 80.46 },
] as const;
