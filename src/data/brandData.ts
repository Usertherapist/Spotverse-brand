export type Lang = 'en' | 'fa';

export interface ColorToken {
  name: { en: string; fa: string };
  role: { en: string; fa: string };
  hex: string;
  rgb: string;
  darkText?: boolean;
  border?: boolean;
}

export const VARIATION_A_COLORS: ColorToken[] = [
  {
    name: { en: 'Primary Brand Orange', fa: 'نارنجی اصلی برند' },
    role: { en: 'Signature / Primary Accent', fa: 'رنگ امضا / اصلی' },
    hex: '#FF5E3A',
    rgb: '255, 94, 58',
  },
  {
    name: { en: 'Deep Shadow Orange', fa: 'نارنجی سایه عمیق' },
    role: { en: '3D Tactile Button Shadow', fa: 'سایه دکمه‌های لمسی سه‌بعدی' },
    hex: '#D93D1E',
    rgb: '217, 61, 30',
  },
  {
    name: { en: 'Soft Peach Tint', fa: 'ته‌رنگ هلویی ملایم' },
    role: { en: 'Background Accents & Pills', fa: 'پس‌زمینه لطیف و برچسب‌ها' },
    hex: '#FFF1ED',
    rgb: '255, 241, 237',
    darkText: true,
    border: true,
  },
];

export const VARIATION_B_STOPS: ColorToken[] = [
  {
    name: { en: 'Gradient Start', fa: 'شروع گرادینت' },
    role: { en: 'Warm Orange', fa: 'نارنجی گرم' },
    hex: '#FF7A18',
    rgb: '255, 122, 24',
  },
  {
    name: { en: 'Gradient Mid', fa: 'میانه گرادینت' },
    role: { en: 'Vibrant Coral-Red', fa: 'مرجانی-قرمز پرانرژی' },
    hex: '#FF3D54',
    rgb: '255, 61, 84',
  },
  {
    name: { en: 'Gradient End', fa: 'پایان گرادینت' },
    role: { en: 'Rich Magenta-Rose', fa: 'سرخابی-رز عمیق' },
    hex: '#D61F69',
    rgb: '214, 31, 105',
  },
];

export const NEUTRAL_COLORS: ColorToken[] = [
  {
    name: { en: 'Pure Canvas', fa: 'بوم سفید خالص' },
    role: { en: 'Cards & Light Surfaces', fa: 'کارت‌ها و سطوح روشن' },
    hex: '#FFFFFF',
    rgb: '255, 255, 255',
    darkText: true,
    border: true,
  },
  {
    name: { en: 'Warm Canvas Light', fa: 'بوم روشن گرم' },
    role: { en: 'Primary Page Background', fa: 'پس‌زمینه اصلی صفحات' },
    hex: '#FFF9F7',
    rgb: '255, 249, 247',
    darkText: true,
    border: true,
  },
  {
    name: { en: 'Text Primary', fa: 'متن اصلی' },
    role: { en: 'Headlines & Body Copy', fa: 'تیترها و متن اصلی' },
    hex: '#2D1B22',
    rgb: '45, 27, 34',
  },
  {
    name: { en: 'Text Secondary', fa: 'متن فرعی' },
    role: { en: 'Captions & Metadata', fa: 'توضیحات و زیرنویس‌ها' },
    hex: '#6E555E',
    rgb: '110, 85, 94',
  },
  {
    name: { en: 'Surface Dark', fa: 'سطح تیره اسپرسو' },
    role: { en: 'High-Contrast Accents', fa: 'بخش‌های با کنتراست بالا' },
    hex: '#1F161A',
    rgb: '31, 22, 26',
  },
];

export const GRADIENT_CSS =
  'linear-gradient(135deg, #FF7A18 0%, #FF3D54 50%, #D61F69 100%)';

export const COPY = {
  en: {
    nav: {
      philosophy: 'Philosophy',
      logo: 'Logo',
      colors: 'Colors',
      uiType: 'Type & UI',
      photography: 'Photography',
      assets: 'Assets',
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
      typeTitle: 'Bilingual Type System',
      enFontName: 'Nunito & Plus Jakarta Sans',
      enFontRole: 'English · Weights 700 / 800 for headings',
      enSpecimen: 'Make dating fun again.',
      faFontName: 'Vazirmatn / Peyda / Yekan Bakh',
      faFontRole: 'Persian · Bold & ExtraBold for headings',
      faSpecimen: 'ملاقات را دوباره سرگرم‌کننده کنید.',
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
      badgesDesc: 'Scalloped circles, starbursts, serrated tags, pills, speech bubbles, and hexagons with solid offset shadows.',
      shapesTitle: '4.2 · Geometric & Organic 2D Shapes',
      shapesDesc: 'Scatter across light backgrounds at 5%–12% opacity or display in warm brand tints.',
      tintWarm: 'Warm Coral',
      tintPeach: 'Subtle 10%',
      tintInk: 'Espresso Outline',
      patternTitle: '4.3 · Retro-Pop Illustrative Pattern',
      patternDesc: 'High-energy display motifs for subtle 8% backdrops or full-bleed decorative banners.',
      patternSubtle: '8% Backdrop Mode',
      patternFull: '100% Showcase Mode',
    },
    footer: {
      tagline: 'Spotverse Brand Book · 2023 Visual Identity',
      top: 'Back to top',
    },
  },
  fa: {
    nav: {
      philosophy: 'فلسفه برند',
      logo: 'لوگو',
      colors: 'رنگ‌ها',
      uiType: 'تایپوگرافی و UI',
      photography: 'عکاسی',
      assets: 'استیکر و پترن',
    },
    hero: {
      eyebrow: 'راهنمای هویت بصری ۲۰۲۳',
      titleLine1: 'اپلیکیشنی که',
      titleHighlight: 'حدس و گمان',
      titleLine2: 'را از قرارها حذف می‌کند.',
      subtitle:
        'سیستم هویت بصری گرم، بازیگوش و لمسی با محوریت برداشتن قید فاصله — برای قرارهای عاشقانه، دورهمی‌های دوستانه و ملاقات‌های واقعی و بی‌دغدغه.',
      ctaPrimary: 'کاوش در برندبوک',
      ctaSecondary: 'آناتومی لوگو',
      switchHint: 'برای تغییر وریشن A و B روی آیکون بزنید',
      varA: 'وریشن A · نارنجی یکدست',
      varB: 'وریشن B · گرادینت مدرن',
    },
    philosophy: {
      eyebrow: '۰۱ · معرفی برند و فلسفه',
      title: 'حذف فاصله‌ها، بازگشت هیجان به ملاقات‌ها.',
      description:
        'اسپات‌ورس (Spotverse) یک پلتفرم اجتماعی و دیتینگ است که با هدف از بین بردن حدس و گمان در قرارهای ملاقات و برگرداندن هیجان و سرگرمی به ملاقات‌های حضوری طراحی شده است. این اپلیکیشن صرفاً محدود به قرارهای عاشقانه نیست و ملاقات‌های دوستانه، دورهمی‌ها و آشنایی‌های جدید را نیز در بر می‌گیرد.',
      coreTaglineLabel: 'شعار اصلی',
      coreTagline: '«اپلیکیشنی که حدس و گمان را از قرارهای ملاقات حذف می‌کند.»',
      secondaryTaglineLabel: 'شعار فرعی',
      secondaryTagline: '«اپلیکیشن دیتینگی که ملاقات را دوباره سرگرم‌کننده می‌کند.»',
      originLabel: 'سال طراحی',
      originValue: '۲۰۲۳',
      conceptLabel: 'مفهوم محوری',
      conceptText:
        'برداشتن قید مکان و فاصله. مهم نیست دو نفر در چه موقعیت جغرافیایی باشند؛ اسپات‌ورس آن‌ها را در یک نقطه مشترک و در زمان مناسب به هم می‌رساند.',
      featuresHeading: 'ارکان داستان‌سرایی محصول',
      features: [
        {
          id: 'tap',
          title: 'قرار با چند لمس',
          desc: 'تنظیم یک قرار ملاقات یا دورهمی واقعی تنها با چند لمس ساده.',
        },
        {
          id: 'surprise',
          title: 'مکان‌های غافلگیرکننده',
          desc: 'انتخاب از ایده‌های دست‌چین‌شده یا سپردن انتخاب یک مکان شگفت‌انگیز به اسپات‌ورس.',
        },
        {
          id: 'intent',
          title: 'هم‌سویی هدف و فضا',
          desc: 'اتصال به افرادی که دقیقاً به دنبال همان فضا هستند — چه عاشقانه و چه دوستانه.',
        },
        {
          id: 'chat',
          title: 'گفت‌وگو پیش از ملاقات',
          desc: 'گپ‌وگفت با افراد هم‌مسیر و آشنایی بیشتر قبل از دیدار حضوری.',
        },
        {
          id: 'safe',
          title: 'امن و در فضاهای عمومی',
          desc: 'ملاقات با خیال راحت در مکان‌های عمومی، امن و تاییدشده.',
        },
      ],
    },
    logo: {
      eyebrow: '۰۲ · آناتومی لوگو و کانسپت تلپورت',
      title: 'دریچه‌ای برای تلاقی دو مسیر در یک نقطه.',
      description:
        'لوگوی اسپات‌ورس دو استعاره بصری قدرتمند را در یک فرم یکپارچه ترکیب می‌کند: پین لوکیشن به عنوان دریچه تلپورت برای حذف فاصله، و دو فلش همگرا که از دو جهت مخالف به مرکز می‌رسند.',
      tabs: {
        solid: 'وریشن A · نارنجی',
        gradient: 'وریشن B · گرادینت',
        grid: 'گرید هندسی',
        anatomy: 'آناتومی دریچه',
      },
      downloadSvg: 'دانلود SVG لوگو',
      metaphor1Title: '۱. پین لوکیشن / دریچه تلپورت',
      metaphor1Desc:
        'فرم اصلی و برجسته لوگو شبیه به پین مکان‌یاب است و همچون دریچه تلپورت قید مکان و فاصله را از بین می‌برد.',
      metaphor2Title: '۲. دو فلش همگرا به مرکز',
      metaphor2Desc:
        'دو فلش متقارن که از دو جهت متفاوت به سمت مرکز حرکت می‌کنند؛ نماد دو انسان که در یک نقطه مشترک ملاقات می‌کنند.',
      surfacesTitle: 'کاربرد روی سطوح مختلف',
      surfaces: [
        { label: 'روی سفید خالص', bg: '#FFFFFF' },
        { label: 'روی هلویی ملایم', bg: '#FFF1ED' },
        { label: 'روی نارنجی برند', bg: '#FF5E3A' },
        { label: 'روی تیره اسپرسو', bg: '#1F161A' },
      ],
    },
    colors: {
      eyebrow: '۰۳ · سیستم رنگی',
      title: 'گرما، صمیمیت، اشتیاق و انرژی.',
      description:
        'اسپات‌ورس بر پایه دو وریشن رنگی کالیبره‌شده با یک DNA گرم و پرانرژی بنا شده است. برای کپی کردن کد هر رنگ روی آن کلیک کنید.',
      varATitle: 'وریشن A · نارنجی گرم یکدست',
      varASubtitle: 'رنگ امضا / رابط کاربری اصلی و سطوح لمسی',
      varBTitle: 'وریشن B · گرادینت لوکس و مدرن',
      varBSubtitle: 'کمپین‌ها، آیکون اپلیکیشن و اوورلی تصاویر',
      neutralsTitle: 'رنگ‌های خنثی و سطوح روشن',
      neutralsSubtitle: 'سفید گرم و متن اسپرسویی برای خوانایی مینیمال و روشن',
      copyGradient: 'کپی کد CSS گرادینت',
      copied: 'در حافظه کپی شد',
    },
    uiType: {
      eyebrow: '۰۴ · تایپوگرافی و کیت رابط کاربری لمسی',
      title: 'هندسه صمیمی در کنار عمق لمسی.',
      description:
        'فونت‌های نرم و گرد در کنار دکمه‌های بلند ۶۴ پیکسلی به سبک دولینگو و کارت‌های نرم، حس زنده، گرم و بازیگوشی به هر تعامل می‌بخشند.',
      typeTitle: 'سیستم تایپوگرافی دوزبانه',
      enFontName: 'Nunito & Plus Jakarta Sans',
      enFontRole: 'انگلیسی · وزن ۷۰۰ و ۸۰۰ برای تیترها',
      enSpecimen: 'Make dating fun again.',
      faFontName: 'وزیرمتن / پیدا / یکان بخ',
      faFontRole: 'فارسی · بولد و اکسترابولد برای تیترها',
      faSpecimen: 'ملاقات را دوباره سرگرم‌کننده کنید.',
      tactileTitle: 'دکمه‌های لمسی الزامی ۶۴ پیکسلی',
      tactileHint: 'هر دکمه را فشار دهید تا جابه‌جایی ۶ پیکسلی و حس لمسی آن را تجربه کنید.',
      btnPrimary: 'تنظیم قرار جدید',
      btnGradient: 'غافلگیرم کن',
      btnPeach: 'مشاهده مچ‌ها',
      btnLight: 'مکان‌های امن',
      specsLabel: 'مشخصات کامپوننت',
      specs: [
        'ارتفاع: حداقل 64px',
        'شعاع گوشه: 18px تا 24px',
        'سایه: 0 8px 0 #D93D1E',
        'حالت فشار: translateY(6px) · سایه 2px',
      ],
      cardDemoTag: 'امشب · ساعت ۱۹:۳۰',
      cardDemoTitle: 'پیاده‌روی و قهوه در ساعت طلایی',
      cardDemoDesc: 'مکان عمومی تاییدشده · ۴۰۰ متر فاصله از هر دو نفر',
      cardDemoCta: 'پایه‌ام!',
    },
    photography: {
      eyebrow: '۰۵ · گالری عکاسی و گرادینت اوورلی',
      title: 'لحظات گرم شهری با درخشش یکپارچه.',
      description:
        'عکاسی واقعی از قرارهای کافه‌ای، دورهمی‌های دوستانه و لحظات گرم شهری. تمامی تصاویر با اوورلی گرادینت وریشن B با شفافیت ۱۰٪ تا ۲۰٪ هماهنگ می‌شوند.',
      blendLabel: 'حالت ترکیب (Blend Mode)',
      opacityLabel: 'شفافیت اوورلی',
      stickersLabel: 'استیکر گوشه',
      on: 'روشن',
      off: 'خاموش',
      photos: [
        {
          src: '/images/photo-coffee-date.jpg',
          title: 'قرار قهوه‌ای آفتابی',
          caption: 'نور طبیعی گرم · اولین دیدار صمیمی',
          sticker: 'Good Vibes',
        },
        {
          src: '/images/photo-city-hangout.jpg',
          title: 'دورهمی خودمانی شهری',
          caption: 'انرژی دوستانه · قدم‌زدن در غروب',
          sticker: 'BFF',
        },
        {
          src: '/images/photo-rooftop-meet.jpg',
          title: 'ملاقات عصرگاهی در روف‌تاپ',
          caption: 'فضای اجتماعی عمومی · نورپردازی گرم',
          sticker: 'NEW!',
        },
        {
          src: '/images/photo-golden-walk.jpg',
          title: 'لحظه طلایی آشنایی',
          caption: 'شادی واقعی · بدون حدس و گمان',
          sticker: 'LOVE',
        },
      ],
    },
    assets: {
      eyebrow: '۰۶ · استیکرها، شیپ‌های دوبعدی و پترن رترو-پاپ',
      title: 'آبجکت‌های گرافیکی بازیگوش با حس لمسی.',
      description:
        'برگرفته از فایل‌های مرجع ۲۰۲۳؛ اسپات‌ورس از بج‌های دندانه‌دار، شیپ‌های دوبعدی ساده و پترن‌های رترو-پاپ با ظرافت روی سطوح روشن استفاده می‌کند.',
      badgesTitle: '۴.۱ · بج‌ها و استیکرهای لمسی',
      badgesDesc: 'دایره‌های کنگره‌دار، ستاره‌ها، لیبل‌ها، حباب‌های گفتگو و شش‌ضلعی‌ها با سایه سخت افست.',
      shapesTitle: '۴.۲ · شیپ‌های هندسی و ارگانیک دوبعدی',
      shapesDesc: 'قابل استفاده در پس‌زمینه با شفافیت ۵٪ تا ۱۲٪ یا با رنگ‌های گرم برند.',
      tintWarm: 'مرجانی گرم',
      tintPeach: 'لطیف ۱۰٪',
      tintInk: 'خطوط اسپرسو',
      patternTitle: '۴.۳ · پترن تصویری رترو-پاپ',
      patternDesc: 'موتیف‌های پرانرژی برای پس‌زمینه‌های لطیف ۸٪ یا بنرهای تزئینی تمام‌عرض.',
      patternSubtle: 'حالت پس‌زمینه ۸٪',
      patternFull: 'حالت نمایش ۱۰۰٪',
    },
    footer: {
      tagline: 'برندبوک اسپات‌ورس · هویت بصری ۲۰۲۳',
      top: 'بازگشت به بالا',
    },
  },
} as const;
