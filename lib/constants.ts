export type CourseStatus = "COMING_SOON" | "DEMO_OPEN" | "PUBLISHED" | "ARCHIVED";

export interface PublicCourseModule {
  id: string;
  title: string;
  description: string;
  durationSec: number;
  isFreePreview: boolean;
  sortOrder: number;
}

export interface CourseSeed {
  id: string;
  slug: string;
  romanIndex: string;
  title: string;
  subtitle?: string;
  category:
    | "Divination & Cards"
    | "Energy Healing"
    | "Numerology & Codes"
    | "Angelic & Intuitive"
    | "Moon & Cleansing"
    | "Mind, Yoga & Manifestation";
  shortDesc: string;
  fullDesc: string;
  status: CourseStatus;
  isBiology: boolean;
  validityType: "LIFETIME";
  priceInr: number | null;
  demoAvailable: boolean;
  tiers: { label: string; priceInr: number | null; description: string }[];
  modules: PublicCourseModule[];
  highlights: string[];
  sortOrder: number;
}

export const BRAND = {
  name: "The Empress Healing n Lifestyle",
  displayShort: "The Empress",
  tagline: "Where Human Physiology Meets Sacred Serenity.",
  phoneDisplay: "9007145812",
  phoneHref: "tel:+919007145812",
  whatsappNumber: "919007145812",
  email: "chandrima2091@gmail.com",
  facebookUrl: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
  youtubeUrl: process.env.NEXT_PUBLIC_YOUTUBE_URL || "",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;

export const FOUNDER = {
  name: "Dr. Chandrima Lodh",
  education: [
    "MSc in Human Physiology",
    "BEd",
    "PhD",
  ],
  universities: [
    "Calcutta University",
    "Presidency University",
    "Burdwan University",
  ],
  formerRole: {
    label: "Former",
    title: "Academic Researcher",
    organization: "Royal Research Center",
  },
  presentRole: {
    label: "At Present",
    title: "Lecturer",
    organization: "Murshidabad Maharaja Krishnanath University",
  },
  spiritualExperience: [
    {
      title: "Holistic & Alternative Therapist",
      desc: "Compassionate, non-invasive wellness sessions honoring mind, body, and energetic harmony.",
    },
    {
      title: "Spiritual & Energy Healer",
      desc: "Restorative energy work designed to soothe emotional heaviness and invite inner calm.",
    },
    {
      title: "Tarot Card Reader",
      desc: "Reflective, grounded readings offering clarity across relationships, career, and life crossroads.",
    },
    {
      title: "Rune Reader",
      desc: "Ancient symbolic guidance to illuminate patterns, inner strengths, and mindful next steps.",
    },
    {
      title: "Numerologist",
      desc: "Insightful number-based analysis for life path alignment, personal cycles, and harmonious choices.",
    },
    {
      title: "Reiki Healer",
      desc: "Gentle universal life-force energy balancing to support deep rest and parasympathetic calm.",
    },
    {
      title: "Lama Fera Master Healer",
      desc: "Traditional Tibetan Buddhist energy modality for deep clearing, protection, and renewal.",
    },
    {
      title: "Angel Therapist (Master Teacher)",
      desc: "Guided angelic healing sessions and structured practitioner mentorship.",
    },
    {
      title: "Marriage Matching Specialist",
      desc: "Thoughtful compatibility guidance blending numerological harmony and emotional alignment.",
    },
  ],
} as const;

export const COURSE_CATEGORIES = [
  "All",
  "Energy Healing",
  "Divination & Cards",
  "Numerology & Codes",
  "Angelic & Intuitive",
  "Moon & Cleansing",
  "Mind, Yoga & Manifestation",
] as const;

export const COURSES_CATALOG: CourseSeed[] = [
  {
    id: "crs-01",
    slug: "basic-and-advance-numerology",
    romanIndex: "i",
    title: "Basic & Advance Numerology",
    category: "Numerology & Codes",
    shortDesc:
      "Understand life-path numbers, destiny vibrations, name alignment, and personal year cycles through a grounded, structured curriculum.",
    fullDesc:
      "Explore the calm clarity of numbers across both foundational and advanced modules. Learn how birth charts, name frequencies, and predictive cycles offer thoughtful insight into personal growth, relationships, and mindful decision-making.",
    status: "COMING_SOON",
    isBiology: false,
    validityType: "LIFETIME",
    priceInr: null,
    demoAvailable: true,
    tiers: [
      { label: "Basic Level", priceInr: null, description: "Core numbers, Lo Shu / birth grid basics, and personal reading framework." },
      { label: "Advance Level", priceInr: null, description: "Name correction, compatibility analysis, and predictive timing cycles." },
    ],
    modules: [
      { id: "m-01-1", title: "Orientation & Sacred Number Foundations", description: "Calm introduction to numerological principles and ethics.", durationSec: 900, isFreePreview: true, sortOrder: 1 },
      { id: "m-01-2", title: "Life Path, Destiny & Soul Urge Numbers", description: "Calculating and synthesizing core personal vibrations.", durationSec: 1800, isFreePreview: false, sortOrder: 2 },
      { id: "m-01-3", title: "Name Harmony & Advanced Year Cycles", description: "Structured remedies and annual forecasting practices.", durationSec: 2100, isFreePreview: false, sortOrder: 3 },
    ],
    highlights: ["Basic & Advanced tracks", "Lifetime video validity", "Certificate on completion"],
    sortOrder: 1,
  },
  {
    id: "crs-02",
    slug: "basic-and-advance-angel-therapy",
    romanIndex: "ii",
    title: "Basic & Advance Angel Therapy",
    category: "Angelic & Intuitive",
    shortDesc:
      "Gentle angelic invocations, intuitive listening, healing meditations, and practitioner-level guidance taught by an Angel Therapist (Master Teacher).",
    fullDesc:
      "A soothing immersion into angelic guidance and heart-centered healing. Designed for both personal peace and aspiring practitioners seeking structured, compassionate protocols.",
    status: "COMING_SOON",
    isBiology: false,
    validityType: "LIFETIME",
    priceInr: null,
    demoAvailable: true,
    tiers: [
      { label: "Basic Level", priceInr: null, description: "Connecting with guardian angels, signs, and gentle daily meditations." },
      { label: "Advance Level", priceInr: null, description: "Archangel healing rituals, energy clearing, and guided session structure." },
    ],
    modules: [
      { id: "m-02-1", title: "Creating a Quiet Sacred Space", description: "Breath-led grounding before angelic invocation.", durationSec: 780, isFreePreview: true, sortOrder: 1 },
      { id: "m-02-2", title: "Working with Archangel Frequencies", description: "Calm meditation and compassionate guidance frameworks.", durationSec: 1920, isFreePreview: false, sortOrder: 2 },
      { id: "m-02-3", title: "Holding Space for Others", description: "Ethical practice and integration notes.", durationSec: 1680, isFreePreview: false, sortOrder: 3 },
    ],
    highlights: ["Taught by Master Teacher", "Guided audio meditations", "Lifetime video validity"],
    sortOrder: 2,
  },
  {
    id: "crs-03",
    slug: "lama-fera",
    romanIndex: "iii",
    title: "Lama Fera",
    category: "Energy Healing",
    shortDesc:
      "Traditional Tibetan Buddhist energy healing modality focused on deep energetic release, grounding, and inner stillness.",
    fullDesc:
      "Guided by a Lama Fera Master Healer, this sacred discipline blends breath, presence, and traditional symbols to clear stagnant energies and restore calm clarity.",
    status: "COMING_SOON",
    isBiology: false,
    validityType: "LIFETIME",
    priceInr: null,
    demoAvailable: true,
    tiers: [{ label: "Complete Curriculum", priceInr: null, description: "Foundational theory, symbols, and mindful practice." }],
    modules: [
      { id: "m-03-1", title: "Lineage & Gentle Preparation", description: "Understanding Lama Fera roots and respectful practice.", durationSec: 840, isFreePreview: true, sortOrder: 1 },
      { id: "m-03-2", title: "Core Symbols & Energetic Hygiene", description: "Step-by-step practice sequence and grounding.", durationSec: 2040, isFreePreview: false, sortOrder: 2 },
    ],
    highlights: ["Master Healer instruction", "Deep clearing & protection", "Certificate on completion"],
    sortOrder: 3,
  },
  {
    id: "crs-04",
    slug: "reiki-healing",
    romanIndex: "iv",
    title: "Reiki Healing",
    category: "Energy Healing",
    shortDesc:
      "Channel restorative universal life-force energy for self-healing, stress regulation, and deep nervous-system relaxation.",
    fullDesc:
      "A calm, physiology-informed approach to Reiki energy healing. Learn hand positions, intention, energy hygiene, and quiet self-practice protocols that calm mind and body.",
    status: "COMING_SOON",
    isBiology: false,
    validityType: "LIFETIME",
    priceInr: null,
    demoAvailable: true,
    tiers: [{ label: "Reiki Foundation", priceInr: null, description: "Curriculum tiers being finalized in discussion." }],
    modules: [
      { id: "m-04-1", title: "Breath, Hands & Presence", description: "How Reiki pairs gently with parasympathetic calm.", durationSec: 960, isFreePreview: true, sortOrder: 1 },
      { id: "m-04-2", title: "Full Self-Healing Sequence", description: "Calm guided placement for daily balance.", durationSec: 1860, isFreePreview: false, sortOrder: 2 },
    ],
    highlights: ["Physiology-aware framing", "Daily self-healing guide", "Lifetime access"],
    sortOrder: 4,
  },
  {
    id: "crs-05",
    slug: "emotional-empowerment-technique",
    romanIndex: "v",
    title: "Emotional Empowerment Technique",
    category: "Mind, Yoga & Manifestation",
    shortDesc:
      "Gentle, practical tools to acknowledge emotional heaviness, regulate nervous-system stress responses, and cultivate steady inner resilience.",
    fullDesc:
      "Bridging human physiology insights with compassionate mindfulness, Emotional Empowerment Technique gives you repeatable everyday practices to move from overwhelm back into grounded calm.",
    status: "COMING_SOON",
    isBiology: false,
    validityType: "LIFETIME",
    priceInr: null,
    demoAvailable: true,
    tiers: [{ label: "Complete Program", priceInr: null, description: "Self-regulation rituals and guided integration sheets." }],
    modules: [
      { id: "m-05-1", title: "Understanding Stress & Emotional Loops", description: "Plain-language physiology of calm and overwhelm.", durationSec: 1020, isFreePreview: true, sortOrder: 1 },
      { id: "m-05-2", title: "Release & Grounding Protocols", description: "Practical breath, somatic, and reflective methods.", durationSec: 1740, isFreePreview: false, sortOrder: 2 },
    ],
    highlights: ["Science-informed emotional care", "Daily calm exercises", "Lifetime access"],
    sortOrder: 5,
  },
  {
    id: "crs-06",
    slug: "switch-words-zibu-symbol-divine-healing-code",
    romanIndex: "vi",
    title: "Switch Words, Zibu Symbol, Divine Healing Code",
    category: "Numerology & Codes",
    shortDesc:
      "Focused affirmations, sacred Zibu symbols, and restorative healing codes crafted to reframe intention and invite peaceful focus.",
    fullDesc:
      "Discover how intentional language and calm visual symbols anchor daily mindfulness. Includes curated reference guides on Switch Words, Zibu symbols, and Divine Healing Codes.",
    status: "COMING_SOON",
    isBiology: false,
    validityType: "LIFETIME",
    priceInr: null,
    demoAvailable: true,
    tiers: [{ label: "Complete Bundle", priceInr: null, description: "All three sacred code systems in one calm course." }],
    modules: [
      { id: "m-06-1", title: "The Psychology of Intentional Words", description: "Why gentle repetition quiets anxious mental loops.", durationSec: 900, isFreePreview: true, sortOrder: 1 },
      { id: "m-06-2", title: "Working with Zibu Symbols & Codes", description: "Drawing, meditating, and journaling safely.", durationSec: 1980, isFreePreview: false, sortOrder: 2 },
    ],
    highlights: ["Three modalities combined", "Printable symbol journal", "Lifetime access"],
    sortOrder: 6,
  },
  {
    id: "crs-07",
    slug: "special-full-moon-rituals",
    romanIndex: "vii",
    title: "Special Full Moon Rituals",
    category: "Moon & Cleansing",
    shortDesc:
      "Monthly lunar release, gratitude journaling, breathwork, and energetic renewal ceremonies aligned with calm natural cycles.",
    fullDesc:
      "Honor quiet monthly pauses under the full moon. Learn restorative rituals for letting go of stagnation, resetting boundaries, and renewing clarity without spectacle or clutter.",
    status: "COMING_SOON",
    isBiology: false,
    validityType: "LIFETIME",
    priceInr: null,
    demoAvailable: false,
    tiers: [{ label: "Ritual Guide", priceInr: null, description: "Seasonal & monthly guided lunar practices." }],
    modules: [
      { id: "m-07-1", title: "Preparing a Calm Moon Altar", description: "Simple, grounded elements for peaceful reflection.", durationSec: 720, isFreePreview: true, sortOrder: 1 },
      { id: "m-07-2", title: "Release & Gratitude Full Moon Ceremony", description: "Guided lunar journaling and restorative breathing.", durationSec: 1620, isFreePreview: false, sortOrder: 2 },
    ],
    highlights: ["Gentle lunar rhythm", "Downloadable ritual prompts", "Lifetime access"],
    sortOrder: 7,
  },
  {
    id: "crs-08",
    slug: "black-magic-removal",
    romanIndex: "viii",
    title: "Black Magic Removal",
    subtitle: "Energetic Cleansing & Spiritual Protection",
    category: "Moon & Cleansing",
    shortDesc:
      "Calm, grounded energetic cleansing, aura shielding, and spiritual protection practices designed to restore peace of mind and clarity.",
    fullDesc:
      "Approached without fear or sensationalism, this practice teaches compassionate spiritual cleansing, home/space clearing rituals, and healthy energetic boundaries to help seekers feel safe, centered, and protected.",
    status: "COMING_SOON",
    isBiology: false,
    validityType: "LIFETIME",
    priceInr: null,
    demoAvailable: false,
    tiers: [{ label: "Cleansing & Protection", priceInr: null, description: "Restorative energetic hygiene & shielding methods." }],
    modules: [
      { id: "m-08-1", title: "Calm Discernment & Grounding First", description: "Replacing fear with steady awareness and protection.", durationSec: 840, isFreePreview: true, sortOrder: 1 },
      { id: "m-08-2", title: "Aura & Space Cleansing Protocols", description: "Traditional cleansing, salt/smoke-free options, and shielding.", durationSec: 1800, isFreePreview: false, sortOrder: 2 },
    ],
    highlights: ["Non-alarming calm framing", "Personal & home clearing", "Safe boundary practices"],
    sortOrder: 8,
  },
  {
    id: "crs-09",
    slug: "ancestral-healing",
    romanIndex: "ix",
    title: "Ancestral Healing",
    category: "Moon & Cleansing",
    shortDesc:
      "Compassionate healing of inherited emotional patterns, limiting narratives, and lineage energy through forgiveness and gratitude.",
    fullDesc:
      "A gentle, reverent practice dedicated to honoring your roots while peacefully releasing generational stress patterns. Includes guided journaling, meditation, and restorative closure rituals.",
    status: "COMING_SOON",
    isBiology: false,
    validityType: "LIFETIME",
    priceInr: null,
    demoAvailable: false,
    tiers: [{ label: "Lineage Healing", priceInr: null, description: "Gentle forgiveness & pattern-release modules." }],
    modules: [
      { id: "m-09-1", title: "Honoring Roots with Compassion", description: "Understanding inherited narratives calmly.", durationSec: 900, isFreePreview: true, sortOrder: 1 },
      { id: "m-09-2", title: "Guided Lineage Release Meditation", description: "Slow restorative ritual for peace and closure.", durationSec: 1740, isFreePreview: false, sortOrder: 2 },
    ],
    highlights: ["Gentle forgiveness work", "Reflective lineage journal", "Lifetime access"],
    sortOrder: 9,
  },
  {
    id: "crs-10",
    slug: "know-your-soul-animal",
    romanIndex: "x",
    title: "Know Your Soul Animal",
    category: "Angelic & Intuitive",
    shortDesc:
      "Discover your personal animal archetype and symbolic guide to cultivate grounded intuition, quiet strength, and self-understanding.",
    fullDesc:
      "An imaginative yet grounding reflective journey exploring nature's archetypes. Learn meditative practices to connect with your intuitive compass and draw steady lessons from your soul animal guide.",
    status: "COMING_SOON",
    isBiology: false,
    validityType: "LIFETIME",
    priceInr: null,
    demoAvailable: false,
    tiers: [{ label: "Discovery Workshop", priceInr: null, description: "Archetype guide + guided visualization audio." }],
    modules: [
      { id: "m-10-1", title: "Nature Archetypes & Intuition", description: "Introducing symbolic guides with clarity.", durationSec: 660, isFreePreview: true, sortOrder: 1 },
      { id: "m-10-2", title: "Guided Soul Animal Visualization", description: "Restorative meditation and reflection sheet.", durationSec: 1500, isFreePreview: false, sortOrder: 2 },
    ],
    highlights: ["Guided visualization audio", "Self-discovery journal", "Lifetime access"],
    sortOrder: 10,
  },
  {
    id: "crs-11",
    slug: "tarot-card-reading",
    romanIndex: "xi",
    title: "Tarot Card Reading",
    category: "Divination & Cards",
    shortDesc:
      "Master Major & Minor Arcana symbolism, calm ethical spreads, and intuitive storytelling for thoughtful personal and client readings.",
    fullDesc:
      "Move beyond rote memorization into clear, empathetic Tarot reading. Learn card architecture, elemental balances, compassionate phrasing, and how to hold grounded reading spaces.",
    status: "COMING_SOON",
    isBiology: false,
    validityType: "LIFETIME",
    priceInr: null,
    demoAvailable: true,
    tiers: [{ label: "Full Tarot Course", priceInr: null, description: "Major & Minor Arcana, spreads, and reading ethics." }],
    modules: [
      { id: "m-11-1", title: "Deck Care & Calm Intuitive Framing", description: "Preparing your space and reading without fear.", durationSec: 960, isFreePreview: true, sortOrder: 1 },
      { id: "m-11-2", title: "Major Arcana Journey", description: "Deep symbolic walkthrough of the 22 archetypes.", durationSec: 2400, isFreePreview: false, sortOrder: 2 },
      { id: "m-11-3", title: "Minor Arcana & Compassionate Spreads", description: "3-card, relationship, and crossroads layouts.", durationSec: 2280, isFreePreview: false, sortOrder: 3 },
    ],
    highlights: ["Major & Minor Arcana", "Ethical reading framework", "Certificate on completion"],
    sortOrder: 11,
  },
  {
    id: "crs-12",
    slug: "angel-oracle-card-reading",
    romanIndex: "xii",
    title: "Angel Oracle Card Reading",
    category: "Divination & Cards",
    shortDesc:
      "Interpret soothing Angel Oracle decks for daily clarity, emotional reassurance, and gentle spiritual reflection.",
    fullDesc:
      "Ideal for beginners and healers alike, this course teaches intuitive card pulls, quiet reflection habits, and pairing Angel Oracle spreads with compassionate guidance.",
    status: "COMING_SOON",
    isBiology: false,
    validityType: "LIFETIME",
    priceInr: null,
    demoAvailable: true,
    tiers: [{ label: "Oracle Reader Track", priceInr: null, description: "Deck fluency, daily guidance, and combined spreads." }],
    modules: [
      { id: "m-12-1", title: "Attuning to Your Oracle Deck", description: "Calm opening rituals and gentle daily pulls.", durationSec: 780, isFreePreview: true, sortOrder: 1 },
      { id: "m-12-2", title: "Intuitive Spreads & Message Journaling", description: "Translating imagery into grounded insight.", durationSec: 1620, isFreePreview: false, sortOrder: 2 },
    ],
    highlights: ["Beginner-friendly approach", "Daily reflection ritual", "Lifetime access"],
    sortOrder: 12,
  },
  {
    id: "crs-13",
    slug: "rune-reading",
    romanIndex: "xiii",
    title: "Rune Reading",
    category: "Divination & Cards",
    shortDesc:
      "Explore Elder Futhark rune meanings, mindful casting rituals, and grounded guidance practices for clarity at life crossroads.",
    fullDesc:
      "Study the timeless symbolism of the runes with calm precision. Learn individual rune insights, ethical casting cloths, and thoughtful synthesis for self-reflection and client guidance.",
    status: "COMING_SOON",
    isBiology: false,
    validityType: "LIFETIME",
    priceInr: null,
    demoAvailable: true,
    tiers: [{ label: "Rune Mastery", priceInr: null, description: "Elder Futhark symbolism, casts, and ethics." }],
    modules: [
      { id: "m-13-1", title: "Origins & Respectful Casting", description: "Setting calm intention before every rune draw.", durationSec: 900, isFreePreview: true, sortOrder: 1 },
      { id: "m-13-2", title: "The Three Aetts & Rune Spreads", description: "Deep study of rune meanings and combinations.", durationSec: 2160, isFreePreview: false, sortOrder: 2 },
    ],
    highlights: ["Traditional Elder Futhark", "Casting practice sheets", "Certificate on completion"],
    sortOrder: 13,
  },
  {
    id: "crs-14",
    slug: "chakra-healing",
    romanIndex: "xiv",
    title: "Chakra Healing",
    category: "Energy Healing",
    shortDesc:
      "Balance the seven energy centers with calming breathwork, sound awareness, and thoughtful links to human physiology.",
    fullDesc:
      "A signature bridge between Dr. Chandrima Lodh's PhD in Human Physiology and holistic energy wisdom. Explore each of the seven chakras alongside nervous-system balance, posture, and guided stillness.",
    status: "COMING_SOON",
    isBiology: false,
    validityType: "LIFETIME",
    priceInr: null,
    demoAvailable: true,
    tiers: [{ label: "Seven Chakras Course", priceInr: null, description: "Breath, awareness, and holistic alignment guide." }],
    modules: [
      { id: "m-14-1", title: "Energy Centers & Autonomic Calm", description: "Connecting subtle anatomy with everyday stress.", durationSec: 1080, isFreePreview: true, sortOrder: 1 },
      { id: "m-14-2", title: "Grounding Through Heart & Crown", description: "Guided chakra meditation sequence.", durationSec: 2100, isFreePreview: false, sortOrder: 2 },
    ],
    highlights: ["Science × Spirit signature", "Guided 7-chakra audio", "Lifetime access"],
    sortOrder: 14,
  },
  {
    id: "crs-15",
    slug: "meditation-and-yoga",
    romanIndex: "xv",
    title: "Meditation & Yoga",
    category: "Mind, Yoga & Manifestation",
    shortDesc:
      "Restorative yoga sequences, slow pranayama breathwork, and mindfulness rituals created to calm nerves and nourish daily vitality.",
    fullDesc:
      "Rooted in physiological breath awareness and gentle movement, this course helps busy minds unwind, improve sleep quality, and build a sustainable calm morning or evening practice.",
    status: "COMING_SOON",
    isBiology: false,
    validityType: "LIFETIME",
    priceInr: null,
    demoAvailable: true,
    tiers: [{ label: "Calm Lifestyle Practice", priceInr: null, description: "Restorative postures, pranayama & guided stillness." }],
    modules: [
      { id: "m-15-1", title: "The Physiology of Slow Breathing", description: "Why extended exhales settle the nervous system.", durationSec: 900, isFreePreview: true, sortOrder: 1 },
      { id: "m-15-2", title: "Gentle Restorative Evening Flow", description: "Unwinding tension before restful sleep.", durationSec: 1980, isFreePreview: false, sortOrder: 2 },
    ],
    highlights: ["Nervous-system friendly", "Beginner accessible", "Lifetime access"],
    sortOrder: 15,
  },
  {
    id: "crs-16",
    slug: "different-manifestation-techniques",
    romanIndex: "xvi",
    title: "Different Manifestation Techniques",
    category: "Mind, Yoga & Manifestation",
    shortDesc:
      "Calm, structured intention-setting, visualization, gratitude habits, and aligned action frameworks free from toxic positivity.",
    fullDesc:
      "Learn practical manifestation frameworks grounded in emotional regulation, focused attention, and consistent habit design — helping you invite growth peacefully and sustainably.",
    status: "COMING_SOON",
    isBiology: false,
    validityType: "LIFETIME",
    priceInr: null,
    demoAvailable: true,
    tiers: [{ label: "Complete Toolkit", priceInr: null, description: "Guided journals, scripts & practical routines." }],
    modules: [
      { id: "m-16-1", title: "Clarity Before Wishing", description: "Aligning nervous system safety with your goals.", durationSec: 840, isFreePreview: true, sortOrder: 1 },
      { id: "m-16-2", title: "Visualization, Scripting & Action", description: "Multiple calm techniques tailored to your rhythm.", durationSec: 1860, isFreePreview: false, sortOrder: 2 },
    ],
    highlights: ["Grounded, non-pushy methods", "Printable intention workbook", "Lifetime access"],
    sortOrder: 16,
  },
];

export const BIOLOGY_COURSE_SEED: CourseSeed = {
  id: "crs-bio",
  slug: "biology-classes",
  romanIndex: "Bio",
  title: "Biology & Human Physiology Classes",
  category: "Mind, Yoga & Manifestation",
  shortDesc:
    "Concept-clear Biology and Human Physiology classes taught calmly by Dr. Chandrima Lodh (MSc, BEd, PhD; University Lecturer).",
  fullDesc:
    "Currently in discussion and thoughtfully being shaped into structured, calm learning modules for Class 11–12, competitive exam aspirants, and undergraduate physiology learners. Join the priority waitlist to receive syllabus updates and launch dates first.",
  status: "COMING_SOON",
  isBiology: true,
  validityType: "LIFETIME",
  priceInr: null,
  demoAvailable: false,
  tiers: [],
  modules: [
    { id: "m-bio-1", title: "Human Physiology Foundations", description: "Cardiovascular, respiratory, endocrine & neural systems explained calmly.", durationSec: 1800, isFreePreview: false, sortOrder: 1 },
    { id: "m-bio-2", title: "Cellular & Molecular Biology", description: "Visual diagrams and conceptual mastery without rote panic.", durationSec: 1800, isFreePreview: false, sortOrder: 2 },
    { id: "m-bio-3", title: "Exam Readiness & Revision Notes", description: "Structured board and entrance preparation (syllabus in discussion).", durationSec: 1800, isFreePreview: false, sortOrder: 3 },
  ],
  highlights: ["Taught by a PhD Lecturer", "Calm visual concept mastery", "Syllabus currently in discussion"],
  sortOrder: 100,
};

export const CONSULTATION_SERVICES = [
  { id: "con-tarot", name: "Tarot Card Reading", duration: "30–45 min", desc: "Grounded clarity for crossroads, career, and emotional insight." },
  { id: "con-rune", name: "Rune Reading", duration: "30–40 min", desc: "Symbolic Elder Futhark guidance for mindful decision-making." },
  { id: "con-numerology", name: "Numerology Consultation", duration: "45 min", desc: "Life path, name alignment, and personal year cycle review." },
  { id: "con-marriage", name: "Marriage Matching Specialist", duration: "45–60 min", desc: "Thoughtful compatibility guidance for couples and families." },
  { id: "con-reiki", name: "Reiki Healing Session", duration: "45 min", desc: "Restorative distance or guided energy balancing for deep calm." },
  { id: "con-lama", name: "Lama Fera Healing Session", duration: "45 min", desc: "Deep clearing, energetic renewal, and protective balance." },
  { id: "con-angel", name: "Angel Therapy Guidance", duration: "45 min", desc: "Compassionate angelic healing and intuitive reassurance." },
  { id: "con-holistic", name: "Holistic & Alternative Therapy", duration: "45–60 min", desc: "Tailored mind-body wellness & lifestyle calm session." },
  { id: "con-energy", name: "Spiritual & Energy Healing", duration: "45 min", desc: "Gentle support for emotional release and grounding." },
] as const;

export const YOGA_GALLERY_ITEMS = [
  {
    id: "gal-1",
    title: "Morning Pranayama Stillness",
    category: "Breathwork & Calm",
    caption: "Gentle alternate-nostril breathing to welcome parasympathetic balance at sunrise.",
    tone: "sage" as const,
    aspect: "tall" as const,
  },
  {
    id: "gal-2",
    title: "Sacred Restorative Space",
    category: "Yoga & Movement",
    caption: "Warm moonlight linen textures, soft daylight, and unhurried floor posture alignment.",
    tone: "linen" as const,
    aspect: "wide" as const,
  },
  {
    id: "gal-3",
    title: "Full Moon Meditation Circle",
    category: "Meditation",
    caption: "Quiet monthly release, gratitude journaling, and calm collective stillness.",
    tone: "lavender" as const,
    aspect: "square" as const,
  },
  {
    id: "gal-4",
    title: "Heart-Centered Yin Posture",
    category: "Yoga & Movement",
    caption: "Long, gentle stretches supporting nervous-system unwinding after busy weeks.",
    tone: "gold" as const,
    aspect: "tall" as const,
  },
  {
    id: "gal-5",
    title: "Evening Candlelight Grounding",
    category: "Meditation",
    caption: "Low-glare sanctuary moments to settle thoughts before restful sleep.",
    tone: "blush" as const,
    aspect: "wide" as const,
  },
  {
    id: "gal-6",
    title: "Mind-Body Physiology Workshop",
    category: "Workshops",
    caption: "Exploring how slow exhales signal safety along the vagus nerve pathway.",
    tone: "sage" as const,
    aspect: "square" as const,
  },
];

export const BLOG_COMING_SOON_TOPICS = [
  {
    category: "Nervous System & Science",
    title: "How Slow Exhales Quiet the Stress Response: A Physiology Perspective",
    readTime: "Coming Soon",
  },
  {
    category: "Energy Healing",
    title: "Creating a Nervous-System-Friendly Evening Ritual Before Sleep",
    readTime: "Coming Soon",
  },
  {
    category: "Moon & Lifestyle",
    title: "Why Quiet Monthly Pauses Help Us Release Emotional Clutter",
    readTime: "Coming Soon",
  },
];

export const SHOP_COMING_SOON_COLLECTIONS = [
  {
    category: "Mindful Tools",
    title: "Curated Crystals & Grounding Stones",
    desc: "Responsibly chosen calming pieces paired with simple intention guides.",
  },
  {
    category: "Divination & Reflection",
    title: "Tarot, Angel Oracle & Rune Sets",
    desc: "Heirloom-feel decks and carved rune pouches selected by Dr. Lodh.",
  },
  {
    category: "Sanctuary Living",
    title: "Botanical Candles & Guided Journals",
    desc: "Low-scent evening candles and linen reflection notebooks for quiet rituals.",
  },
];

export const HOLISTIC_DISCLAIMER_SHORT =
  "Holistic spiritual practices (Reiki, Lama Fera, Angel Therapy, Numerology, Tarot, Runes, and Lifestyle Guidance) complement personal wellbeing and do not replace licensed medical, psychiatric, or legal care.";
