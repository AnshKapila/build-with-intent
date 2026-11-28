export interface ServiceAddon {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface ServiceProduct {
  id: string;
  name: string;
  category: 'web' | 'brand' | 'media' | 'retention';
  categoryNeed: 'zero-to-one' | 'conversion' | 'retention' | 'creative';
  priceRange: string;
  minPrice: number;
  maxPrice: number;
  turnaround: string;
  rating: number;
  reviewsCount: number;
  badge?: string;
  badgeColor?: 'amber' | 'sage' | 'peach' | 'blue' | 'pink';
  tagline: string;
  businessOutcome: string;
  included: string[];
  excluded: string[];
  dependencies: string[];
  leadSpecialist: string;
  addons: ServiceAddon[];
}

export interface DiagnosticQuestion {
  id: string;
  category: 'channel' | 'store' | 'brand' | 'content' | 'retention';
  question: string;
  helpText: string;
  type: 'pills' | 'cards' | 'rating' | 'slider';
  options: { label: string; value: string; hint?: string }[];
}

export interface RoadmapRecommendation {
  serviceId: string;
  tier: 'BUY_NOW' | 'BUY_LATER' | 'SKIP';
  phase: 1 | 2 | 3;
  reason: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  handle: string;
  brand: string;
  avatar: string;
  role: string;
  rating: number;
  date: string;
  verifiedService: string;
  metricBadge: string;
  metricColor: 'sage' | 'amber' | 'blue' | 'pink' | 'peach';
  headline: string;
  body: string;
  likesCount: number;
}

export interface BundleRoutine {
  id: string;
  title: string;
  subtitle: string;
  savings: string;
  totalRegularPrice: number;
  bundlePrice: number;
  steps: {
    step: number;
    title: string;
    serviceId: string;
    description: string;
    turnaround: string;
  }[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const SERVICES: ServiceProduct[] = [
  {
    id: 'srv-ecom-web',
    name: 'D2C E-Commerce Storefront',
    category: 'web',
    categoryNeed: 'conversion',
    priceRange: '₹45,000 – ₹65,000',
    minPrice: 45000,
    maxPrice: 65000,
    turnaround: '3 Weeks',
    rating: 4.9,
    reviewsCount: 42,
    badge: 'Bestseller',
    badgeColor: 'amber',
    tagline: 'Engineered for mobile 1-click checkouts and paid social conversion.',
    businessOutcome: 'Replaces leaky DM ordering with a high-speed Shopify storefront built to capture UPI impulse buys in under 3 clicks.',
    included: [
      'Up to 8 custom responsive conversion sections',
      '1-Click UPI & Razorpay/Cashfree gateway integration',
      'Mobile drawer cart with in-cart order bumps & upsells',
      'Meta Pixel CAPI & GA4 analytics configuration',
      'Speed score optimization (under 2s mobile load)'
    ],
    excluded: [
      'Product photography (requires studio/AI photography pack)',
      'Copywriting for catalogues > 10 SKUs',
      'Custom headless React or mobile native app build'
    ],
    dependencies: ['srv-logo-quick', 'srv-rebrand'],
    leadSpecialist: 'Ansh Kapila (UI/UX Principal) & Senior Fullstack Partner',
    addons: [
      { id: 'add-ecom-whatsapp', name: 'Automated Abandoned Cart WhatsApp Flow', price: 4000, description: 'Recovers 8-15% of dropped checkouts automatically via WhatsApp API.' },
      { id: 'add-ecom-quiz', name: 'Custom Skincare/Product Routine Finder Quiz', price: 6500, description: 'Interactive decision tree on the storefront that recommends products.' },
      { id: 'add-ecom-reviews', name: 'Verified Photo Reviews & Trust Badge Integration', price: 3000, description: 'Imports and structures visual social proof directly into PDP sections.' }
    ]
  },
  {
    id: 'srv-b2b-web',
    name: 'B2B Authority Website & Lead Engine',
    category: 'web',
    categoryNeed: 'zero-to-one',
    priceRange: '₹38,000 – ₹55,000',
    minPrice: 38000,
    maxPrice: 55000,
    turnaround: '2.5 Weeks',
    rating: 4.8,
    reviewsCount: 29,
    badge: 'High Impact',
    badgeColor: 'blue',
    tagline: 'A credible digital headquarters that turns institutional skeptics into inbound inquiries.',
    businessOutcome: 'Positions manufacturer, agency, or B2B enterprise with case-study proof, clear positioning, and automated meeting booking.',
    included: [
      '6 Structured conversion pages (Home, About/Thesis, 3x Services, Case Studies, Contact)',
      'Interactive Case Study breakdown template',
      'Calendly / CRM webhook routing',
      'Core Web Vitals 90+ performance guarantee'
    ],
    excluded: [
      'Custom customer portal/dashboard backend',
      'Multi-language localization and translation'
    ],
    dependencies: ['srv-logo-quick'],
    leadSpecialist: 'Ansh Kapila (Strategy & Design Lead)',
    addons: [
      { id: 'add-b2b-deck', name: 'Interactive Web Pitch Deck Embed', price: 5000, description: 'Turn your PDF credentials into an interactive password-protected link.' }
    ]
  },
  {
    id: 'srv-rebrand',
    name: 'Complete Brand Pivot & Rebranding',
    category: 'brand',
    categoryNeed: 'zero-to-one',
    priceRange: '₹50,000 – ₹75,000',
    minPrice: 50000,
    maxPrice: 75000,
    turnaround: '3 Weeks',
    rating: 5.0,
    reviewsCount: 34,
    badge: 'Founders Pick',
    badgeColor: 'pink',
    tagline: 'When your product outgrew its amateur freelancer logo and needs market authority.',
    businessOutcome: 'Establishes visual distinction and category positioning that justifies premium price points.',
    included: [
      'Market positioning & differentiator thesis',
      'Full typography system & custom color token kit',
      '3 Distinct primary/secondary logo concept explorations',
      '40-Page Brand Bible (Tone of voice, photo rules, layout standards)'
    ],
    excluded: [
      'Physical factory exterior signage fabrication',
      'Trademark filing & government legal fees'
    ],
    dependencies: [],
    leadSpecialist: 'Ansh Kapila & Brand Strategy Fellow',
    addons: [
      { id: 'add-brand-social', name: '20 Custom Social Media Vector Templates (Figma)', price: 7000, description: 'Ready-to-use carousel, story, and post templates locked to your new brand.' }
    ]
  },
  {
    id: 'srv-logo-quick',
    name: 'Identity Sprint & Vector Logo System',
    category: 'brand',
    categoryNeed: 'zero-to-one',
    priceRange: '₹22,000 – ₹32,000',
    minPrice: 22000,
    maxPrice: 32000,
    turnaround: '7 Days',
    rating: 4.9,
    reviewsCount: 51,
    badge: 'Fast Turnaround',
    badgeColor: 'sage',
    tagline: 'Clean, production-ready vector marks and typography for founders moving fast.',
    businessOutcome: 'Gives your brand a legitimate, scalable vector identity ready for packaging and storefront without a 6-week agency wait.',
    included: [
      'Primary wordmark, submark, and mobile favicon marks',
      'Clean vector master exports (.SVG, .EPS, .PDF, .PNG)',
      'Color palette specifications (HEX, RGB, CMYK for print)',
      'Web-safe & font pairing recommendations'
    ],
    excluded: [
      'Extensive 50-page brand strategy documentation',
      'Packaging dieline creation (purchased separately)'
    ],
    dependencies: [],
    leadSpecialist: 'Senior Brand Designer',
    addons: [
      { id: 'add-logo-animation', name: 'Motion SVG / Lottie Logo Reveal', price: 3500, description: 'Smooth 3-second animated mark for website pre-loaders and video outros.' }
    ]
  },
  {
    id: 'srv-packaging',
    name: 'Packaging & Label Dieline System',
    category: 'brand',
    categoryNeed: 'zero-to-one',
    priceRange: '₹28,000 – ₹42,000',
    minPrice: 28000,
    maxPrice: 42000,
    turnaround: '2 Weeks',
    rating: 4.9,
    reviewsCount: 38,
    badge: 'Shelf Ready',
    badgeColor: 'peach',
    tagline: 'Print-ready carton dielines and bottle wraps that look like luxury retail on the shelf.',
    businessOutcome: 'Bridges graphic identity and factory manufacturing specs without costly reprint blunders.',
    included: [
      'Outer monocarton dieline layout (top, bottom, sides)',
      'Primary container label / jar wrap specification',
      'Mandatory regulatory text layout (MRP, Net Wt, FSSAI/Cosmetic, Batch)',
      'Print-ready CMYK PDF exports with spot UV / foil layer masks'
    ],
    excluded: [
      'Physical paperboard fabrication and printing',
      'Custom 3D CAD bottle mold engineering'
    ],
    dependencies: ['srv-logo-quick', 'srv-rebrand'],
    leadSpecialist: 'Industrial Packaging Specialist & Art Director',
    addons: [
      { id: 'add-pack-unboxing', name: 'Unboxing Thank You Card & Product Guide Insert', price: 4000, description: 'Creates an emotional unboxing experience with usage instructions.' }
    ]
  },
  {
    id: 'srv-photo-ai',
    name: 'AI Product Creative & Texture Lab',
    category: 'media',
    categoryNeed: 'creative',
    priceRange: '₹18,000 – ₹26,000',
    minPrice: 18000,
    maxPrice: 26000,
    turnaround: '5 Days',
    rating: 4.8,
    reviewsCount: 64,
    badge: 'Popular',
    badgeColor: 'sage',
    tagline: 'High-end aesthetic bottle flatlays and ingredient textures at 80% lower cost than physical shoots.',
    businessOutcome: 'Fills your website and ad pipeline with rich, consistent visual assets without scheduling models or studio rentals.',
    included: [
      '20 High-resolution commercial product visuals',
      'Consistent studio lighting, marble, water and bathroom environments',
      'Ingredient callout and texture macro closeups',
      'Multi-ratio exports (1:1, 4:5, 16:9) ready for Shopify & Meta ads'
    ],
    excluded: [
      'Physical product return logistics',
      'Real celebrity human face modeling'
    ],
    dependencies: [],
    leadSpecialist: 'AI Creative Director & Retoucher',
    addons: [
      { id: 'add-photo-extra10', name: '+10 Additional Creative Concept Environments', price: 5000, description: 'Expands library with seasonal holiday and outdoor themes.' }
    ]
  },
  {
    id: 'srv-photo-real',
    name: 'Real Production Studio Shoot',
    category: 'media',
    categoryNeed: 'creative',
    priceRange: '₹45,000 – ₹80,000',
    minPrice: 45000,
    maxPrice: 80000,
    turnaround: '2 Weeks',
    rating: 5.0,
    reviewsCount: 22,
    badge: 'Editorial',
    badgeColor: 'amber',
    tagline: 'Physical studio lighting, real hand models, and crisp product macro photography.',
    businessOutcome: 'Essential when your product texture, glass refraction, and physical weight demand undeniable authenticity.',
    included: [
      'Studio rental, lighting, and dedicated art direction',
      '15 Curated, retouched commercial lifestyle & packshot images',
      'Hand model styling for product application shots',
      'Complete color-graded master exports'
    ],
    excluded: [
      'Celebrity / top-tier model appearance fees',
      'Travel and location shoots outside the studio studio'
    ],
    dependencies: ['srv-packaging'],
    leadSpecialist: 'Commercial Photographer & Studio Team',
    addons: [
      { id: 'add-real-reels', name: 'Raw Behind-The-Scenes 4K B-Roll Pack', price: 6000, description: '30+ short raw video snippets of the shoot for gritty founder social content.' }
    ]
  },
  {
    id: 'srv-video-ads',
    name: 'High-Hook UGC & Short-Form Ad Reels',
    category: 'media',
    categoryNeed: 'creative',
    priceRange: '₹25,000 – ₹40,000',
    minPrice: 25000,
    maxPrice: 40000,
    turnaround: '10 Days',
    rating: 4.9,
    reviewsCount: 47,
    badge: 'Viral Hook',
    badgeColor: 'pink',
    tagline: 'Video ads with 0-3 second scroll-stopping hooks built specifically for Meta & TikTok feeds.',
    businessOutcome: 'Combats creative fatigue with fast-paced, high-retention vertical reels designed to lower your CAC.',
    included: [
      '4 Scripted high-hook ad reels (15-30s duration)',
      'Motion graphics callouts, kinetic typography, and audio soundbeds',
      '9:16 Vertical format optimized for Instagram Reels and Meta Ads',
      'Tested angle variations (Problem-Solution, Us vs Them, Unboxing)'
    ],
    excluded: [
      'Ongoing Meta ad spend / media buying management',
      'Managing comments or organic community engagement'
    ],
    dependencies: ['srv-photo-ai', 'srv-photo-real'],
    leadSpecialist: 'Performance Video Editor & Creative Strategist',
    addons: [
      { id: 'add-video-hookpack', name: '+8 Additional 3-Second Hook Variations', price: 4500, description: 'Test 8 different intro hooks with the same body to double ad testing velocity.' }
    ]
  },
  {
    id: 'srv-whatsapp-ret',
    name: 'WhatsApp Commerce & Retention Engine',
    category: 'retention',
    categoryNeed: 'retention',
    priceRange: '₹15,000 – ₹24,000',
    minPrice: 15000,
    maxPrice: 24000,
    turnaround: '4 Days',
    rating: 4.9,
    reviewsCount: 56,
    badge: 'High ROI',
    badgeColor: 'sage',
    tagline: 'Automate order verification, COD RTO reduction, and cart recovery where Indians actually chat.',
    businessOutcome: 'Reduces Return-To-Origin (RTO) courier losses and recaptures 10%+ dropped cart revenue automatically.',
    included: [
      'Automated Abandoned Cart WhatsApp 2-step nudge sequence',
      '1-Click WhatsApp Cash on Delivery (COD) order verification',
      'Automated shipping tracking updates with tracking URLs',
      'Meta-approved HSM message template setups'
    ],
    excluded: [
      'Monthly message credit costs charged directly by Meta/WhatsApp',
      'Manual live customer support chat staffing'
    ],
    dependencies: ['srv-ecom-web'],
    leadSpecialist: 'Retention & Automation Engineer',
    addons: [
      { id: 'add-wa-broadcast', name: 'Festive Broadcast Campaign Flow & Audience Slicing', price: 3500, description: 'Segment your past customer base for high-conversion seasonal launches.' }
    ]
  }
];

export const STANDIN_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-halcyon',
    author: 'Priya Sharma',
    handle: '@halcyonskin',
    brand: 'Halcyon Botanical Skincare',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    role: 'Founder & CEO',
    rating: 5,
    date: '2 weeks ago',
    verifiedService: 'D2C E-Commerce Storefront',
    metricBadge: '+3.8× Conversion Rate',
    metricColor: 'sage',
    headline: 'Eliminated our DM ordering chaos. First month GMV did ₹28 Lakhs.',
    body: 'Before Intent, we were literally taking orders via Instagram DMs and verifying UPI screenshots at 1 AM. The 1-click drawer checkout and WhatsApp recovery they built changed our lives. The Scope Contract made it completely transparent.',
    likesCount: 38
  },
  {
    id: 'rev-bramble',
    author: 'Kabir Mehta',
    handle: '@bramblecoffee',
    brand: 'Bramble Single Origin Coffee',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    role: 'Co-Founder',
    rating: 5,
    date: '1 month ago',
    verifiedService: 'Packaging & Label Dielines',
    metricBadge: 'Zero Factory Reprint Errors',
    metricColor: 'amber',
    headline: 'Our coffee bags look like luxury retail in Blue Tokai stores.',
    body: 'Most freelance designers gave us RGB files that printed muddy. Intent delivered production-ready CMYK dielines with spot UV layers that the Mumbai printing press approved on the very first proof.',
    likesCount: 29
  },
  {
    id: 'rev-forma',
    author: 'Natasha Chawla',
    handle: '@formafitness',
    brand: 'Forma Sculpt Activewear',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    role: 'Head of Growth',
    rating: 5,
    date: '3 weeks ago',
    verifiedService: 'High-Hook UGC Ad Reels',
    metricBadge: '3.1× ROAS on Meta Reels',
    metricColor: 'pink',
    headline: 'Our cost per acquisition dropped from ₹940 to ₹390.',
    body: 'The 0-3 second hook testing method is pure performance science. We tested 4 different opening angles with the same garment footage and found an ad variation that has spent over ₹4 Lakhs profitably.',
    likesCount: 44
  },
  {
    id: 'rev-juniper',
    author: 'Rohan Varma',
    handle: '@juniperandco',
    brand: 'Juniper Home Botanicals',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    role: 'Founder & Chemist',
    rating: 5,
    date: 'Just recently',
    verifiedService: 'AI Product Creative Lab',
    metricBadge: '₹1.8L Saved on Studio Rent',
    metricColor: 'blue',
    headline: 'Customers thought we rented a luxury Mumbai studio.',
    body: 'We needed 20 high-end texture shots for our diffuser oils before the Diwali rush. Intent generated photorealistic marble and moisture droplets in 5 days. Zero logistics, zero broken glass bottles in courier.',
    likesCount: 52
  },
  {
    id: 'rev-vela',
    author: 'Samira Sen',
    handle: '@velastudio',
    brand: 'Vela Ceramic Lighting',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    role: 'Creative Director',
    rating: 5,
    date: 'Last month',
    verifiedService: 'Identity Sprint & Logo System',
    metricBadge: 'Turnaround in 6 Days',
    metricColor: 'peach',
    headline: 'The Your Move / Our Move dashboard made this completely frictionless.',
    body: 'Never once had to ask "where are we on this?". The Client Hub had our day-by-day deliverables and 1-click mobile approval. The Scope Contract is how all agencies should work.',
    likesCount: 21
  },
  {
    id: 'rev-zeno',
    author: 'Devansh Kulkarni',
    handle: '@zenoathleisure',
    brand: 'Zeno Athletic Essentials',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80',
    role: 'Operations Lead',
    rating: 5,
    date: '2 months ago',
    verifiedService: 'WhatsApp Retention Engine',
    metricBadge: '-24% COD RTO Courier Losses',
    metricColor: 'sage',
    headline: 'Recovered ₹1.8 Lakhs in dropped carts in month one alone.',
    body: 'In India, 65% of orders are COD and half get rejected at delivery. Intent set up automated 1-click WhatsApp order confirmation and address verification that slashed our fake order returns immediately.',
    likesCount: 63
  }
];

export const THE_GLOW_ROUTINE: BundleRoutine = {
  id: 'bundle-launch-stack',
  title: 'The D2C Launch Stack',
  subtitle: 'Three steps, 21 days, zero guesswork. Bundle all three and save ₹25,000.',
  savings: 'Save ₹25,000 Bundle Discount',
  totalRegularPrice: 95000,
  bundlePrice: 70000,
  steps: [
    {
      step: 1,
      title: 'Identity & Vector Mark',
      serviceId: 'srv-logo-quick',
      description: 'Clean typography, vector logos, and color tokens locked for print and digital.',
      turnaround: 'Days 1–7'
    },
    {
      step: 2,
      title: '1-Click UPI Storefront',
      serviceId: 'srv-ecom-web',
      description: 'High-speed Shopify store with mobile drawer cart, Razorpay, and Meta Pixel.',
      turnaround: 'Days 8–18'
    },
    {
      step: 3,
      title: 'WhatsApp Retention Engine',
      serviceId: 'srv-whatsapp-ret',
      description: 'Automated COD verification and abandoned cart recovery on WhatsApp.',
      turnaround: 'Days 19–21'
    }
  ]
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Contracts & Pricing',
    question: 'What is a "Scope Contract" and how does it prevent billing surprises?',
    answer: 'Every service on Build with Intent comes with an explicit list of what is included and what is excluded. Before we write a single line of code or design a Figma frame, the scope is locked. If something is not on the list, you will never receive a surprise invoice—you simply select an optional pre-priced add-on or keep it lean.'
  },
  {
    id: 'faq-2',
    category: 'Process & Turnaround',
    question: 'How fast will my project launch, and what do you need from me?',
    answer: 'Our standard launch sprints run between 7 and 21 days. In our Client Hub ("The Workspace"), we use a "Your Move / Our Move" live status banner. On Day 1, you upload your assets to the Asset Vault. After that, we handle 100% of the heavy lifting with daily Loom walkthroughs.'
  },
  {
    id: 'faq-3',
    category: 'E-Commerce Tech',
    question: 'Do you build on Shopify, custom Next.js, or WooCommerce?',
    answer: 'For 95% of consumer D2C brands, we recommend and build on Shopify because of its rock-solid checkout reliability, Indian payment gateway stability (Razorpay, Cashfree), and fast hosting. For high-growth or custom tech brands, we also offer custom headless Next.js frontends.'
  },
  {
    id: 'faq-4',
    category: 'Indian D2C Nuances',
    question: 'How do you handle Indian payment habits like UPI and Cash on Delivery (COD)?',
    answer: 'We specifically engineer our storefronts with 1-click mobile UPI drawer checkouts so customers never bounce at card detail screens. For COD, our WhatsApp retention engine triggers automated 1-click address confirmations to slash Return-to-Origin (RTO) courier losses.'
  },
  {
    id: 'faq-5',
    category: 'Deliverables & Ownership',
    question: 'Do I get 100% full ownership of the Figma source files and code?',
    answer: 'Yes, absolutely. The moment final milestone approval is completed in the Client Hub, you receive full edit access to the master Figma file, vector assets, and GitHub repository or Shopify theme ownership. We believe in zero vendor lock-in.'
  }
];

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'q-channel',
    category: 'channel',
    question: 'Where is your brand generating orders right now?',
    helpText: 'Helps us diagnose transaction friction and determine if you are losing sales to manual DMs.',
    type: 'pills',
    options: [
      { label: 'Instagram DMs Only', value: 'dms', hint: 'High manual friction' },
      { label: 'Shopify / Own Website', value: 'own_web', hint: 'Owned channel' },
      { label: 'Amazon / Marketplaces', value: 'marketplaces', hint: 'Third-party' },
      { label: 'Offline / Pop-ups', value: 'offline', hint: 'Physical retail' },
      { label: 'Pre-launch (Zero orders yet)', value: 'unlaunched', hint: 'Starting clean' }
    ]
  },
  {
    id: 'q-store',
    category: 'store',
    question: 'What is the current health of your digital storefront?',
    helpText: 'Visitors decide whether to trust a brand in under 3 seconds. Let us diagnose your conversion state.',
    type: 'cards',
    options: [
      { label: 'No website exists', value: 'none', hint: 'Need complete zero-to-one build' },
      { label: 'Live, but conversion is low', value: 'leaky', hint: 'Visitors bounce without buying' },
      { label: 'Outdated amateur DIY template', value: 'diy', hint: 'Hurting brand credibility' },
      { label: 'Healthy sales, ready for scale', value: 'scaling', hint: 'Need speed & retention optimization' }
    ]
  },
  {
    id: 'q-brand',
    category: 'brand',
    question: 'How locked-in is your physical and visual identity?',
    helpText: 'Printing packaging before locking vector tokens is the #1 costly mistake new D2C founders make.',
    type: 'cards',
    options: [
      { label: 'Zero identity (Need name & logo)', value: 'none', hint: 'Starting from scratch' },
      { label: 'Just a basic freelancer logo', value: 'logo_only', hint: 'No packaging rules or vector kit' },
      { label: 'Ready for packaging dielines', value: 'need_pack', hint: 'Need print-ready manufacturing files' },
      { label: 'Fully locked & already printed', value: 'locked', hint: 'Ready for photography & store' }
    ]
  },
  {
    id: 'q-content',
    category: 'content',
    question: 'What is your current product imagery and ad creative status?',
    helpText: 'E-commerce lives and dies by visual emotion. You cannot launch a store with raw phone photos.',
    type: 'pills',
    options: [
      { label: 'Zero photos taken yet', value: 'none', hint: 'Need full creative pipeline' },
      { label: 'Only raw phone photos', value: 'phone_only', hint: 'Needs high-end AI or studio polish' },
      { label: 'Have packshots, need video ads', value: 'need_video', hint: 'Need scroll-stopping 9:16 reels' },
      { label: 'Complete library ready', value: 'ready', hint: 'Ready to plug into storefront' }
    ]
  },
  {
    id: 'q-budget',
    category: 'retention',
    question: 'What is your approximate runway budget for this launch sprint?',
    helpText: 'We use this to eliminate unnecessary bloated services so you never run out of inventory capital.',
    type: 'cards',
    options: [
      { label: 'Bootstrap MVP (₹25k – ₹45k)', value: 'tier_starter', hint: 'Focus on essentials only' },
      { label: 'Growth Launch (₹50k – ₹95k)', value: 'tier_growth', hint: 'Most balanced launch stack' },
      { label: 'Category Dominance (₹1L – ₹2L+)', value: 'tier_scale', hint: 'Full-court press across all channels' }
    ]
  }
];

export const CASE_STUDIES = [
  {
    id: 'case-furrytail',
    client: 'Furrytail Nutrition',
    category: 'Petcare D2C',
    challenge: 'Amateur WooCommerce template with high cart abandonment and zero trust signals for premium organic pet food.',
    delivered: 'Complete Shopify conversion redesign, 1-click UPI drawer checkout, and ingredient trust cards.',
    outcome: '+34% Mobile Conversion Rate',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'case-petalpro',
    client: 'Petal Pro Botanics',
    category: 'Skincare & Beauty',
    challenge: 'Founder spent 4 hours a day taking orders over Instagram DMs with manual UPI screenshot verification.',
    delivered: 'Storefront launch sprint, automated Razorpay integration, and AI texture product library for 12 serums.',
    outcome: 'Eliminated DM chaos • ₹4.2L first-month GMV',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'case-smi',
    client: 'SMI Architectural Surfaces',
    category: 'Industrial B2B',
    challenge: 'Traditional 15-year-old catalogue business losing enterprise architects to modern competitors.',
    delivered: 'B2B authority digital headquarters with interactive project filter, specification sheets, and sample request engine.',
    outcome: '4x Qualified Inbound Architect Leads',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
  }
];
