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
  priceRange: string;
  minPrice: number;
  maxPrice: number;
  turnaround: string;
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

export const SERVICES: ServiceProduct[] = [
  {
    id: 'srv-ecom-web',
    name: 'D2C E-Commerce Storefront',
    category: 'web',
    priceRange: '₹45,000 – ₹65,000',
    minPrice: 45000,
    maxPrice: 65000,
    turnaround: '3 Weeks',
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
    priceRange: '₹38,000 – ₹55,000',
    minPrice: 38000,
    maxPrice: 55000,
    turnaround: '2.5 Weeks',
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
    priceRange: '₹50,000 – ₹75,000',
    minPrice: 50000,
    maxPrice: 75000,
    turnaround: '3 Weeks',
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
    priceRange: '₹22,000 – ₹32,000',
    minPrice: 22000,
    maxPrice: 32000,
    turnaround: '7 Days',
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
    priceRange: '₹28,000 – ₹42,000',
    minPrice: 28000,
    maxPrice: 42000,
    turnaround: '2 Weeks',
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
    priceRange: '₹18,000 – ₹26,000',
    minPrice: 18000,
    maxPrice: 26000,
    turnaround: '5 Days',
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
    priceRange: '₹45,000 – ₹80,000',
    minPrice: 45000,
    maxPrice: 80000,
    turnaround: '2 Weeks',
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
    priceRange: '₹25,000 – ₹40,000',
    minPrice: 25000,
    maxPrice: 40000,
    turnaround: '10 Days',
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
    priceRange: '₹15,000 – ₹24,000',
    minPrice: 15000,
    maxPrice: 24000,
    turnaround: '4 Days',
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
    client: 'Furrytail',
    category: 'Petcare D2C',
    challenge: 'Amateur WooCommerce template with high cart abandonment and zero trust signals for premium organic pet food.',
    delivered: 'Complete Shopify conversion redesign, 1-click UPI drawer checkout, and ingredient trust cards.',
    outcome: '+34% Mobile Conversion Rate',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'case-petalpro',
    client: 'Petal Pro',
    category: 'Skincare & Beauty',
    challenge: 'Founder spent 4 hours a day taking orders over Instagram DMs with manual UPI screenshot verification.',
    delivered: 'Storefront launch sprint, automated Razorpay integration, and AI texture product library for 12 serums.',
    outcome: 'Eliminated DM chaos • ₹4.2L first-month GMV',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'case-smi',
    client: 'SMI Stone & Tiles',
    category: 'Industrial B2B',
    challenge: 'Traditional 15-year-old catalogue business losing enterprise architects to modern competitors.',
    delivered: 'B2B authority digital headquarters with interactive project filter, specification sheets, and sample request engine.',
    outcome: '4x Qualified Inbound Architect Leads',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
  }
];
