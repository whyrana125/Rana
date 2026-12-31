export interface LoveQuestionItem {
  id: string;
  label: string;
  question: string;
  answer: string;
  choices: string[];
  image: string;
  imageAlt: string;
  isCustom?: boolean;
}

export interface LovePhotoItem {
  id: string;
  kicker: string;
  title: string;
  caption: string;
  questionRef: string;
  answerRef: string;
  image: string;
  alt: string;
  aspect: 'wide' | 'featured' | 'standard';
}

export const IMAGES = {
  backdrop: '/src/assets/images/rose_proposal_backdrop_1798723588159.jpg',
  bouquet: '/src/assets/images/velvet_roses_bouquet_1798723587709.jpg',
  candlelight: '/src/assets/images/love_candlelight_dinner_1798723888804.jpg',
  letter: '/src/assets/images/love_letter_seal_1798723888930.jpg',
  hands: '/src/assets/images/love_hands_sunset_1798723889647.jpg',
  lanterns: '/src/assets/images/love_lanterns_night_1798723889509.jpg',
} as const;

export const INITIAL_LOVE_QUESTIONS: LoveQuestionItem[] = [
  {
    id: 'when-knew',
    label: '01 · Beginning',
    question: 'When did I know my heart belonged to you?',
    answer:
      'The very moment your laugh made an ordinary day feel like home. From that quiet second, nothing else ever compared.',
    choices: [
      'The very first time we smiled',
      'On our longest late-night talk',
      'Every quiet moment since day one',
    ],
    image: IMAGES.hands,
    imageAlt: 'Two hands gently intertwined in a warm sunlit rose garden at dusk',
  },
  {
    id: 'dream-evening',
    label: '02 · Evening',
    question: 'What is our dream evening together?',
    answer:
      'Candlelight on a quiet terrace, soft wind through the roses, no clocks watching us, and nowhere else I would rather be than across from you.',
    choices: [
      'A candlelit dinner under string lights',
      'A slow walk by glowing night lanterns',
      'Tea, soft music, and hours of talking',
    ],
    image: IMAGES.candlelight,
    imageAlt: 'Intimate candlelit terrace dinner table with deep crimson roses and warm string lights',
  },
  {
    id: 'love-means',
    label: '03 · Promise',
    question: 'What does true love mean to me?',
    answer:
      'It means protecting your peace, celebrating every small joy with you, listening with patience, and choosing you gently every single morning.',
    choices: [
      'Peace and kindness every day',
      'Standing beside each other always',
      'Turning ordinary days into memories',
    ],
    image: IMAGES.letter,
    imageAlt: 'Handwritten love letters tied with a burgundy ribbon and crimson heart wax seal beside rose petals',
  },
  {
    id: 'favorite-detail',
    label: '04 · Always',
    question: 'What is my favorite thing about you?',
    answer:
      'The warmth you bring into every room without even trying—your smile, your caring heart, and the calm way you make the world feel softer.',
    choices: [
      'Your warm and unforgettable smile',
      'The gentle kindness in your heart',
      'How safe and happy I feel with you',
    ],
    image: IMAGES.bouquet,
    imageAlt: 'Deep crimson and blush velvet garden roses beside an antique gold ring box by candlelight',
  },
  {
    id: 'forever-wish',
    label: '05 · Forever',
    question: 'If I could make one wish beneath the stars, what would it be?',
    answer:
      'A thousand calm mornings, shared dreams, and growing old hand in hand—still looking at you the exact same way I do today.',
    choices: [
      'A lifetime of shared laughter',
      'A peaceful home filled with warmth',
      'Every season side by side forever',
    ],
    image: IMAGES.lanterns,
    imageAlt: 'Warm glowing paper lanterns reflected in a calm courtyard pool lined with crimson roses at twilight',
  },
  {
    id: 'one-question',
    label: '06 · Our Story',
    question: 'Would I choose you all over again in every lifetime?',
    answer:
      'Without a single second of hesitation—in every story, under every sky, my heart would always find its way straight back to you.',
    choices: [
      'Yes, a thousand times over',
      'In every lifetime and every season',
      'Always and forever, my love',
    ],
    image: IMAGES.backdrop,
    imageAlt: 'Atmospheric velvet crimson rose garden illuminated with soft romantic twilight glow',
  },
];

export const LOVE_GALLERY: LovePhotoItem[] = [
  {
    id: 'lanterns-courtyard',
    kicker: '01 · Twilight',
    title: 'Lanterns Beneath the Night Sky',
    caption: 'Quiet wishes glowing across calm water, every single one with your name.',
    questionRef: 'If I could make one wish beneath the stars, what would it be?',
    answerRef: 'A thousand calm mornings and growing old hand in hand, still looking at you the same way.',
    image: IMAGES.lanterns,
    alt: 'Glowing floating paper lanterns reflected in a calm courtyard pool surrounded by blooming crimson roses under a twilight sky',
    aspect: 'wide',
  },
  {
    id: 'velvet-roses',
    kicker: '02 · Devotion',
    title: 'Velvet Roses & a Forever Ring',
    caption: 'Deep crimson blooms kept softly beside a promise meant to last a lifetime.',
    questionRef: 'What is my favorite thing about you?',
    answerRef: 'Your smile, your caring heart, and the calm way you make the world feel softer.',
    image: IMAGES.bouquet,
    alt: 'Deep crimson and blush velvet garden roses beside an antique gold ring box lit by candlelight',
    aspect: 'featured',
  },
  {
    id: 'intertwined-hands',
    kicker: '03 · Golden Hour',
    title: 'Holding On Through Every Season',
    caption: 'Right where my hand belongs—warm, steady, and never letting go.',
    questionRef: 'When did I know my heart belonged to you?',
    answerRef: 'The moment your laugh made an ordinary day feel like home.',
    image: IMAGES.hands,
    alt: 'Two hands gently intertwined in golden hour sunlight surrounded by blooming pink and blush roses',
    aspect: 'standard',
  },
  {
    id: 'candlelight-terrace',
    kicker: '04 · Evenings',
    title: 'A Table for Two at Dusk',
    caption: 'No rush, no noise—just warm candles, gentle laughter, and endless stories.',
    questionRef: 'What is our dream evening together?',
    answerRef: 'Candlelight on a quiet terrace with nowhere else I would rather be than across from you.',
    image: IMAGES.candlelight,
    alt: 'Intimate stone terrace dinner table with flickering taper candles, crimson roses, and golden string lights',
    aspect: 'standard',
  },
  {
    id: 'wax-seal-letters',
    kicker: '05 · Keepsake',
    title: 'Letters Sealed with Love',
    caption: 'Every word written gently so you always remember how deeply you are cherished.',
    questionRef: 'What does true love mean to me?',
    answerRef: 'Protecting your peace, celebrating your joys, and choosing you gently every single morning.',
    image: IMAGES.letter,
    alt: 'Folded cotton paper love letters tied with burgundy silk ribbon, a crimson heart wax seal, and rose petals',
    aspect: 'standard',
  },
  {
    id: 'midnight-rose-garden',
    kicker: '06 · Forever',
    title: 'Where Our Garden Blooms',
    caption: 'A quiet corner made just for you—timeless, tender, and always ours.',
    questionRef: 'Would I choose you all over again in every lifetime?',
    answerRef: 'Without hesitation—in every story, my heart would always find its way back to you.',
    image: IMAGES.backdrop,
    alt: 'Deep burgundy and rose twilight garden backdrop filled with soft atmospheric blooms',
    aspect: 'wide',
  },
];
