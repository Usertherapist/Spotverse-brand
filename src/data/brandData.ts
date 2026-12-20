export interface ColorToken {
  name: string;
  role: string;
  hex: string;
  rgb: string;
  darkText?: boolean;
  border?: boolean;
}

export const VARIATION_A_COLORS: ColorToken[] = [
  {
    name: 'Primary Brand Orange',
    role: 'Signature / Primary Accent',
    hex: '#FF5E3A',
    rgb: '255, 94, 58',
  },
  {
    name: 'Deep Shadow Orange',
    role: '3D Tactile Button Shadow',
    hex: '#D93D1E',
    rgb: '217, 61, 30',
  },
  {
    name: 'Soft Peach Tint',
    role: 'Background Accents & Pills',
    hex: '#FFF1ED',
    rgb: '255, 241, 237',
    darkText: true,
    border: true,
  },
];

export const VARIATION_B_STOPS: ColorToken[] = [
  {
    name: 'Gradient Start',
    role: 'Warm Orange',
    hex: '#FF7A18',
    rgb: '255, 122, 24',
  },
  {
    name: 'Gradient Mid',
    role: 'Vibrant Coral-Red',
    hex: '#FF3D54',
    rgb: '255, 61, 84',
  },
  {
    name: 'Gradient End',
    role: 'Rich Magenta-Rose',
    hex: '#D61F69',
    rgb: '214, 31, 105',
  },
];

export const NEUTRAL_COLORS: ColorToken[] = [
  {
    name: 'Pure Canvas',
    role: 'Cards & Light Surfaces',
    hex: '#FFFFFF',
    rgb: '255, 255, 255',
    darkText: true,
    border: true,
  },
  {
    name: 'Warm Canvas Light',
    role: 'Primary Page Background',
    hex: '#FFF9F7',
    rgb: '255, 249, 247',
    darkText: true,
    border: true,
  },
  {
    name: 'Text Primary',
    role: 'Headlines & Body Copy',
    hex: '#2D1B22',
    rgb: '45, 27, 34',
  },
  {
    name: 'Text Secondary',
    role: 'Captions & Metadata',
    hex: '#6E555E',
    rgb: '110, 85, 94',
  },
  {
    name: 'Surface Dark',
    role: 'High-Contrast Accents',
    hex: '#1F161A',
    rgb: '31, 22, 26',
  },
];

export const GRADIENT_CSS =
  'linear-gradient(135deg, #FF7A18 0%, #FF3D54 50%, #D61F69 100%)';

export const COPY = {
  nav: {
    philosophy: 'Philosophy',
    logo: 'Logo',
    colors: 'Colors',
    uiType: 'Type & UI',
    photography: 'Photography',
    assets: 'Assets',
    badge: 'Brand Book',
  },
  hero: {
    eyebrow: '2023 Visual Identity Guidelines',
    titleLine1: 'The App That Takes',
    titleHighlight: 'the Guesswork',
    titleLine2: 'Out of Dating.',
    subtitle:
      'A warm, playful, and tactile brand system built around removing distance — bringing people together for dates, hangouts, and spontaneous real-world connections.',
    ctaPrimary: 'Explore the Brand',
    ctaSecondary: 'Logo Anatomy',
    switchHint: 'Tap icon to switch Variation A / B',
    varA: 'Variation A · Solid Orange',
    varB: 'Variation B · Luxe Gradient',
  },
  philosophy: {
    eyebrow: '01 · Brand Overview & Philosophy',
    title: 'Eliminating distance, restoring the fun.',
    description:
      'Spotverse is a social and dating platform designed to take the guesswork out of dating and make meeting new people fun again. It is not limited strictly to romantic dating; it embraces friendly hangouts, spontaneous meetups, and meaningful human connections.',
    coreTaglineLabel: 'Core Tagline',
    coreTagline: '“The App That Takes the Guesswork Out of Dating.”',
    secondaryTaglineLabel: 'Secondary Tagline',
    secondaryTagline: '“The dating app that makes dating fun again.”',
    originLabel: 'Origin Year',
    originValue: '2023',
    conceptLabel: 'Core Concept',
    conceptText:
      'Removing the barrier of distance and location. Regardless of where two people start, Spotverse brings them together at the right spot at the right time.',
    featuresHeading: 'Product Storytelling Pillars',
    features: [
      {
        id: 'tap',
        title: 'Tap-to-Date',
        desc: 'Set up a real-world date or hangout in just a few effortless taps.',
      },
      {
        id: 'surprise',
        title: 'Surprise Locations',
        desc: 'Choose from curated date ideas or let Spotverse surprise you with an amazing spot.',
      },
      {
        id: 'intent',
        title: 'Intent Matching',
        desc: 'Connect with people who are genuinely looking for the same vibe — romantic or friendly.',
      },
      {
        id: 'chat',
        title: 'Pre-Meet Chat',
        desc: 'Chat with your matches and get to know each other comfortably before meeting up.',
      },
      {
        id: 'safe',
        title: 'Safe & Public',
        desc: 'Meet up with confidence in safe, verified, and lively public spaces.',
      },
    ],
  },
  logo: {
    eyebrow: '02 · Logo Anatomy & Portal Concept',
    title: 'A teleport portal where two paths converge.',
    description:
      'The Spotverse mark merges two intuitive visual metaphors into a single bold silhouette: a location pin acting as a teleportation portal, and two dynamic arrows moving from opposite directions to meet at the exact center.',
    tabs: {
      solid: 'Variation A · Solid',
      gradient: 'Variation B · Gradient',
      grid: 'Construction Grid',
      anatomy: 'Portal Anatomy',
    },
    downloadSvg: 'Download SVG',
    metaphor1Title: '1. Location Pin / Teleport Portal',
    metaphor1Desc:
      'The bold outer silhouette forms a map pin that acts as a teleportation portal, dissolving geographical constraints.',
    metaphor2Title: '2. Two Converging Arrows',
    metaphor2Desc:
      'Two mirrored arrows travel from opposite sides toward the center — symbolizing two people meeting at the exact same spot.',
    surfacesTitle: 'Surface Applications',
    surfaces: [
      { label: 'On Pure White', bg: '#FFFFFF' },
      { label: 'On Soft Peach', bg: '#FFF1ED' },
      { label: 'On Brand Orange', bg: '#FF5E3A' },
      { label: 'On Espresso Dark', bg: '#1F161A' },
    ],
  },
  colors: {
    eyebrow: '03 · Color System',
    title: 'Warmth, intimacy, passion, and energy.',
    description:
      'Spotverse operates on two calibrated color variations sharing the same high-saturation warm DNA. Click any swatch or gradient token to copy its value.',
    varATitle: 'Variation A · Solid Warm Orange',
    varASubtitle: 'Signature / Primary UI & Tactile Surfaces',
    varBTitle: 'Variation B · Modern Luxe Gradient',
    varBSubtitle: 'Campaign, App Icon & Photo Overlays',
    neutralsTitle: 'Neutrals & Light Surfaces',
    neutralsSubtitle: 'Warm off-whites and espresso ink for airy readability',
    copyGradient: 'Copy CSS Gradient',
    copied: 'Copied to clipboard',
  },
  uiType: {
    eyebrow: '04 · Typography & Tactile UI Kit',
    title: 'Friendly geometry meets tactile depth.',
    description:
      'Rounded, approachable typefaces pair with oversized 64px Duolingo-inspired tactile buttons and cushioned cards to make every interaction feel joyful and physical.',
    displayFontName: 'Nunito',
    displayFontRole: 'Display & Headings · Weights 700 / 800 / 900',
    displaySpecimen: 'Make dating fun again.',
    bodyFontName: 'Plus Jakarta Sans',
    bodyFontRole: 'Interface & Body Copy · Weights 500 / 600 / 700',
    bodySpecimen: 'Take the guesswork out of meeting up.',
    tactileTitle: 'Mandatory 64px Tactile Buttons',
    tactileHint: 'Press and hold any button to feel the 6px physical depress state.',
    btnPrimary: 'Set Up a Date',
    btnGradient: 'Surprise Me',
    btnPeach: 'View Matches',
    btnLight: 'Safe Spots',
    specsLabel: 'Component Specs',
    specs: [
      'Height: min 64px',
      'Radius: 18px–24px',
      'Shadow: 0 8px 0 #D93D1E',
      'Active: translateY(6px) · 2px shadow',
    ],
    cardDemoTag: 'Tonight · 7:30 PM',
    cardDemoTitle: 'Golden Hour Espresso Walk',
    cardDemoDesc: 'Curated public spot · 0.4 km from both of you',
    cardDemoCta: 'I’m In!',
  },
  photography: {
    eyebrow: '05 · Photography & Blend Mode Gallery',
    title: 'Warm city moments with a unified glow.',
    description:
      'Real-world lifestyle photography depicting dating, friendly hangouts, and coffee meetups. Every photograph carries a Variation B gradient overlay at 10%–20% opacity for cohesive brand warmth.',
    blendLabel: 'Blend Mode',
    opacityLabel: 'Overlay Opacity',
    stickersLabel: 'Corner Stickers',
    on: 'On',
    off: 'Off',
    photos: [
      {
        src: '/images/photo-coffee-date.jpg',
        title: 'Sunlit Coffee Date',
        caption: 'Warm natural daylight · Casual first meet',
        sticker: 'Good Vibes',
      },
      {
        src: '/images/photo-city-hangout.jpg',
        title: 'Spontaneous City Hangout',
        caption: 'Friendly group energy · Golden hour stroll',
        sticker: 'BFF',
      },
      {
        src: '/images/photo-rooftop-meet.jpg',
        title: 'Evening Rooftop Meetup',
        caption: 'Public social venue · Warm ambient light',
        sticker: 'NEW!',
      },
      {
        src: '/images/photo-golden-walk.jpg',
        title: 'Golden Hour Connection',
        caption: 'Authentic joy · Removing the guesswork',
        sticker: 'LOVE',
      },
    ],
  },
  assets: {
    eyebrow: '06 · Stickers, 2D Shapes & Retro-Pop Patterns',
    title: 'Playful graphic objects with tactile charm.',
    description:
      'Derived from the 2023 source assets, Spotverse layers scalloped badges, crisp 2D organic shapes, and retro-pop motifs sparingly over clean light canvases.',
    badgesTitle: '4.1 · Tactile Badges & Stickers',
    badgesDesc:
      'Scalloped circles, starbursts, serrated tags, pills, speech bubbles, and hexagons with solid offset shadows.',
    shapesTitle: '4.2 · Geometric & Organic 2D Shapes',
    shapesDesc:
      'Scatter across light backgrounds at 5%–12% opacity or display in warm brand tints.',
    tintWarm: 'Warm Coral',
    tintPeach: 'Subtle 10%',
    tintInk: 'Espresso Outline',
    patternTitle: '4.3 · Retro-Pop Illustrative Pattern',
    patternDesc:
      'High-energy display motifs for subtle 8% backdrops or full-bleed decorative banners.',
    patternSubtle: '8% Backdrop Mode',
    patternFull: '100% Showcase Mode',
  },
  footer: {
    tagline: 'Spotverse Brand Book · 2023 Visual Identity',
    top: 'Back to top',
  },
} as const;
