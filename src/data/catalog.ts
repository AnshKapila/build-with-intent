export interface ServiceAddon {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface ServiceProduct {
  id: string;
  name: string;
  category: 'web' | 'creative' | 'growth' | 'addon';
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
  image: string;
  usabilityScore: number;
  usabilityLabel: string;
  howItHelps: {
    problem: string;
    solution: string;
    whoNeedsIt: string;
    expectedRoi: string;
  };
}

export interface DiagnosticQuestion {
  id: string;
  category: 'channel' | 'store' | 'brand' | 'content' | 'retention';
  question: string;
  helpText: string;
  type: 'pills' | 'cards' | 'rating' | 'slider';
  isMulti?: boolean;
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
  // ==========================================
  // WEB DESIGN & STOREFRONTS (5 Services)
  // ==========================================
  {
    id: 'srv-shopify-web',
    name: 'Shopify Website Architecture',
    category: 'web',
    categoryNeed: 'conversion',
    priceRange: '₹45,000 – ₹65,000',
    minPrice: 45000,
    maxPrice: 65000,
    turnaround: '2–3 Weeks',
    rating: 4.9,
    reviewsCount: 48,
    badge: 'Bestseller',
    badgeColor: 'amber',
    tagline: 'High-speed Shopify store engineered for mobile 1-click UPI checkout and paid social conversion.',
    businessOutcome: 'Replaces leaky manual DM orders with an automated Shopify store that closes mobile impulse buyers in under 3 clicks.',
    included: [
      'Up to 8 custom responsive conversion sections & landing pages',
      '1-Click UPI (Google Pay, PhonePe, Paytm) & Razorpay/Cashfree gateway',
      'Slide-out mobile cart drawer with instant upsell order bumps',
      'Meta Conversions API (CAPI) & GA4 ecommerce event tracking',
      'Sub-2 second mobile speed guarantee across 4G/5G connections'
    ],
    excluded: [
      'Product photoshoot production (available as add-on)',
      'Copywriting for catalogues exceeding 15 SKUs',
      'Monthly Shopify hosting fees ($39/mo paid directly to Shopify)'
    ],
    dependencies: ['srv-logo-quick'],
    leadSpecialist: 'Ansh Kapila (UI/UX Principal) & Fullstack Shopify Partner',
    addons: [
      { id: 'add-ecom-whatsapp', name: 'Automated Abandoned Cart WhatsApp Flow', price: 4000, description: 'Recovers 8-15% of dropped checkouts automatically via WhatsApp API.' },
      { id: 'add-ecom-quiz', name: 'Custom Product Routine Finder Quiz', price: 6500, description: 'Interactive quiz on the storefront that recommends personalized bundles.' },
      { id: 'add-ecom-reviews', name: 'Verified Photo Reviews & Trust Badge Integration', price: 3000, description: 'Imports and structures visual social proof directly into PDP sections.' }
    ],
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 98,
    usabilityLabel: 'Usability Score',
    howItHelps: {
      problem: 'Founders lose 60%+ of interested Instagram buyers because ordering via DM requires manual chatting, payment screenshots, and manual address collection.',
      solution: 'Deploys a battle-tested Shopify storefront with instant 1-click mobile UPI checkout, automated order confirmations, and in-cart upsells.',
      whoNeedsIt: 'Any brand generating sales through DMs or launching on Meta/TikTok ads that needs automated, instant transactions.',
      expectedRoi: '2.5× to 4× increase in checkout completion rates with zero manual order-taking time.'
    }
  },
  {
    id: 'srv-wordpress-web',
    name: 'WordPress & WooCommerce Website',
    category: 'web',
    categoryNeed: 'conversion',
    priceRange: '₹38,000 – ₹55,000',
    minPrice: 38000,
    maxPrice: 55000,
    turnaround: '2 Weeks',
    rating: 4.8,
    reviewsCount: 36,
    badge: 'Zero Monthly SaaS',
    badgeColor: 'blue',
    tagline: 'Custom WordPress & WooCommerce build with zero platform commission fees and full content control.',
    businessOutcome: 'Provides complete ownership of your website data, custom editorial blog engine, and self-hosted WooCommerce store.',
    included: [
      'Custom Elementor Pro / Gutenberg lightweight block theme',
      'WooCommerce product catalog, cart, and UPI payment gateway setup',
      'Editorial SEO magazine & blog publishing engine',
      'Automated database backups & SSL security hardening',
      'Full administrative ownership with zero recurring platform commissions'
    ],
    excluded: [
      'Web hosting server plan (we recommend Hostinger or Cloudways)',
      'Custom PHP plugin development beyond core WooCommerce'
    ],
    dependencies: ['srv-logo-quick'],
    leadSpecialist: 'Senior WordPress / WooCommerce Architect',
    addons: [
      { id: 'add-wp-multicurrency', name: 'Multi-Currency Auto-Detection Switcher', price: 3500, description: 'Shows prices in USD, EUR, GBP, and INR dynamically by user location.' },
      { id: 'add-wp-lms', name: 'Member Portal / Video Course Add-on', price: 8000, description: 'Gated customer library for brand masterclasses or community content.' }
    ],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 94,
    usabilityLabel: 'Usability Score',
    howItHelps: {
      problem: 'Brands paying high monthly Shopify app subscriptions or locked out of editorial blog storytelling flexibility.',
      solution: 'Custom WordPress/WooCommerce platform tailored for long-form organic content, high SEO ranking, and zero-tax checkout.',
      whoNeedsIt: 'Content-driven D2C brands, organic search leaders, and lifestyle founders who want 100% platform ownership.',
      expectedRoi: 'Eliminates ₹3,000–₹8,000 in monthly Shopify app fees while compounding organic SEO search traffic.'
    }
  },
  {
    id: 'srv-landing-page',
    name: 'High-Converting Landing Page Sprint',
    category: 'web',
    categoryNeed: 'conversion',
    priceRange: '₹24,000 – ₹35,000',
    minPrice: 24000,
    maxPrice: 35000,
    turnaround: '5 Days',
    rating: 4.9,
    reviewsCount: 41,
    badge: 'Fast Delivery',
    badgeColor: 'sage',
    tagline: 'Dedicated single-product landing page built to turn cold ad clicks into verified orders.',
    businessOutcome: 'Increases Meta & Google ad ROAS by removing distracting navigation menus and focusing 100% of visitor attention on the offer.',
    included: [
      'Single long-form direct-response product page (10 modular sections)',
      'A/B test ready layout with sticky mobile buy-now bar',
      'Visual breakdown of ingredients, clinical trials, or materials',
      'Verified social proof review wall & video testimonial carousel',
      'Direct gateway checkout without navigating through collection pages'
    ],
    excluded: [
      'Multi-page site build or catalog browsing',
      'Video ad shooting (purchased separately)'
    ],
    dependencies: [],
    leadSpecialist: 'Direct-Response Conversion Specialist',
    addons: [
      { id: 'add-lander-ab', name: 'Secondary Headline & Hero A/B Variant', price: 4000, description: 'Pre-configured variant in Google Optimize / VWO to test two hooks.' }
    ],
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 96,
    usabilityLabel: 'Brand Fit',
    howItHelps: {
      problem: 'Sending paid traffic to a generic homepage where visitors get confused, browse around, and exit without buying.',
      solution: 'A focused, distraction-free landing page designed strictly to answer objections and close the sale on the first visit.',
      whoNeedsIt: 'Brands spending ₹25,000+ monthly on Meta/Google Ads looking to double their conversion rate.',
      expectedRoi: 'Typically lifts cold traffic conversion from 1.2% to 3.4%+, slashing customer acquisition cost.'
    }
  },
  {
    id: 'srv-speed-upi',
    name: 'Mobile Speed & 1-Click UPI Optimization',
    category: 'web',
    categoryNeed: 'conversion',
    priceRange: '₹18,000 – ₹28,000',
    minPrice: 18000,
    maxPrice: 28000,
    turnaround: '4 Days',
    rating: 5.0,
    reviewsCount: 52,
    badge: 'Instant Uplift',
    badgeColor: 'amber',
    tagline: 'Cuts mobile load times under 1.8 seconds and removes checkout friction for Indian buyers.',
    businessOutcome: 'Reduces mobile drop-offs by optimizing JavaScript payloads, compressing assets, and installing fast native UPI intent.',
    included: [
      'Theme script audit & removal of legacy unused app tags',
      'Next-gen WebP image compression with responsive srcset',
      '1-Click Indian UPI checkout intent flow (Google Pay, PhonePe, Paytm)',
      'Critical CSS rendering & browser caching optimization',
      'Before / after Google PageSpeed Insights & Core Web Vitals audit'
    ],
    excluded: [
      'Full theme redesign or layout restructuring',
      'Third-party hosting server hardware migrations'
    ],
    dependencies: [],
    leadSpecialist: 'Performance Optimization Engineer',
    addons: [
      { id: 'add-speed-audit', name: 'Monthly Speed Monitoring & Cache Guard', price: 2500, description: 'Ensures newly added apps do not degrade your 90+ speed score.' }
    ],
    image: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 99,
    usabilityLabel: 'ROI Impact',
    howItHelps: {
      problem: 'Slow stores lose 53% of mobile visits if a page takes more than 3 seconds to load, burning ad spend.',
      solution: 'Eliminates bloated JavaScript, minifies theme files, and streamlines the checkout steps.',
      whoNeedsIt: 'Existing stores whose Google PageSpeed score is under 60 or whose mobile bounce rate is over 55%.',
      expectedRoi: 'Immediate 20–35% reduction in bounce rate and noticeable drop in ad cost per acquisition.'
    }
  },
  {
    id: 'srv-headless-web',
    name: 'Custom Headless Storefront (Next.js)',
    category: 'web',
    categoryNeed: 'conversion',
    priceRange: '₹85,000 – ₹1,20,000',
    minPrice: 85000,
    maxPrice: 120000,
    turnaround: '4 Weeks',
    rating: 4.9,
    reviewsCount: 19,
    badge: 'Enterprise Tier',
    badgeColor: 'pink',
    tagline: 'Next.js React frontend powered by Shopify Storefront API for millisecond page switches and custom 3D builds.',
    businessOutcome: 'Provides an unmatched app-like shopping experience with instant page transitions and infinite customizability.',
    included: [
      'Next.js 15 App Router architecture hosted on Vercel Edge',
      'Shopify Storefront GraphQL API integration for orders & inventory',
      'Sub-50ms instant client-side route transitions',
      'Interactive 3D product customizer & custom bundle builder',
      'Tailwind CSS design system synchronized to brand design tokens'
    ],
    excluded: [
      'Custom warehouse inventory backend from scratch (uses Shopify admin)',
      'Native iOS/Android App Store release (purchased separately)'
    ],
    dependencies: ['srv-shopify-web'],
    leadSpecialist: 'Principal Frontend Architect & Vercel Partner',
    addons: [
      { id: 'add-headless-global', name: 'Global Geo-IP Edge Localization', price: 12000, description: 'Dynamically routes visitors to regional currencies, tax zones, and languages.' }
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 92,
    usabilityLabel: 'Usability Score',
    howItHelps: {
      problem: 'Liquid template limitations preventing brands from building complex interactive routines, 3D customizers, and app-speed transitions.',
      solution: 'Separates the fast Next.js React frontend from the robust Shopify backend, offering the best of both worlds.',
      whoNeedsIt: 'High-growth D2C scale-ups generating ₹10L+ monthly revenue wanting unmatched brand differentiation.',
      expectedRoi: 'Zero-latency mobile browsing that delivers industry-leading 4.5%+ conversion rates.'
    }
  },

  // ==========================================
  // CREATIVE & PACKAGING LAB (5 Services)
  // ==========================================
  {
    id: 'srv-packaging',
    name: '3D Packaging & Monocarton Dieline Lab',
    category: 'creative',
    categoryNeed: 'zero-to-one',
    priceRange: '₹28,000 – ₹42,000',
    minPrice: 28000,
    maxPrice: 42000,
    turnaround: '10 Days',
    rating: 4.9,
    reviewsCount: 63,
    badge: 'Factory Spec',
    badgeColor: 'peach',
    tagline: 'Print-ready monocarton dielines, bottle wraps, and spot UV foil layers ready for factory production.',
    businessOutcome: 'Ensures your boxes and labels print with razor-sharp alignment, zero bleed errors, and compliant regulatory text.',
    included: [
      'Vector 1:1 scale outer monocarton dieline (.AI, .PDF vector)',
      'Primary container label wrap (bottle, jar, tube, or pouch)',
      'Spot UV foil and embossing layer mask separation',
      'FSSAI / Drug / Legal Metrology barcode & compliance placement',
      'Photorealistic 3D box fold preview for founder sign-off'
    ],
    excluded: [
      'Physical paper sample printing or courier delivery',
      'Custom structural cardboard mold engineering'
    ],
    dependencies: ['srv-logo-quick'],
    leadSpecialist: 'Senior Packaging & Print Production Specialist',
    addons: [
      { id: 'add-pack-variant', name: 'Additional Flavor / Fragrance SKU Dieline', price: 4500, description: 'Adapts approved monocarton dieline to secondary SKU colorways and labels.' }
    ],
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 97,
    usabilityLabel: 'Usability Score',
    howItHelps: {
      problem: 'Sending amateur files to carton printers results in blurred text, misaligned folds, and ₹50,000+ wasted reprint runs.',
      solution: 'We deliver calibrated CMYK 300 DPI vector dielines built to your manufacturer’s exact die-cut tolerances.',
      whoNeedsIt: 'D2C skincare, food, beverage, and wellness brands preparing their first or updated production run.',
      expectedRoi: 'Eliminates 100% of printing alignment errors and saves weeks of factory back-and-forth.'
    }
  },
  {
    id: 'srv-video-ads',
    name: 'High-Hook UGC Ad Reels System',
    category: 'creative',
    categoryNeed: 'creative',
    priceRange: '₹25,000 – ₹40,000',
    minPrice: 25000,
    maxPrice: 40000,
    turnaround: '7 Days',
    rating: 4.9,
    reviewsCount: 71,
    badge: 'Viral Tested',
    badgeColor: 'pink',
    tagline: 'Scripted 9:16 vertical reels designed to stop the scroll and lower customer acquisition costs.',
    businessOutcome: 'Provides 4 tested creative ad assets featuring 3 distinct 0–3 second opening hook variations to beat ad fatigue.',
    included: [
      '4 Scripted vertical UGC videos (9:16 format for Reels & TikTok)',
      '3 Distinct opening hook variations per video (Problem hook, ASMR texture hook, Result hook)',
      'Kinetic caption typography & audio sound design',
      'Platform safe-zone alignment (ensures text isn’t cut off by UI)',
      'High-resolution raw video exports ready for Ads Manager upload'
    ],
    excluded: [
      'Celebrity / Tier-1 influencer licensing fees',
      'Direct ad media budget spend'
    ],
    dependencies: [],
    leadSpecialist: 'Short-Form Ad Creative Director',
    addons: [
      { id: 'add-reel-ugc-creator', name: 'Dedicated Niche Creator Actor Casting', price: 6000, description: 'Sources and manages an on-camera creator matching your target customer demographic.' }
    ],
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 98,
    usabilityLabel: 'Usability Score',
    howItHelps: {
      problem: 'Polished aesthetic product videos that look like television commercials get scrolled past in under 0.8 seconds on Instagram.',
      solution: 'Produces native short-form direct-response UGC hooks that look authentic, hold attention, and drive high CTR.',
      whoNeedsIt: 'Brands struggling with rising Meta CPMs or creative fatigue on their existing ad accounts.',
      expectedRoi: 'Increases click-through-rates (CTR) by 2× to 3× and drops customer acquisition cost significantly.'
    }
  },
  {
    id: 'srv-logo-quick',
    name: 'Visual Identity & Vector Tokens',
    category: 'creative',
    categoryNeed: 'zero-to-one',
    priceRange: '₹22,000 – ₹32,000',
    minPrice: 22000,
    maxPrice: 32000,
    turnaround: '7 Days',
    rating: 4.9,
    reviewsCount: 54,
    badge: 'Quick Launch',
    badgeColor: 'sage',
    tagline: 'Production-ready vector brand marks, favicon assets, and color token bible locked for digital and print.',
    businessOutcome: 'Establishes a cohesive, premium brand mark that looks credible across packaging, web, and social media.',
    included: [
      'Primary wordmark, secondary submark, and mobile favicon marks',
      'Clean vector master files (.SVG, .EPS, .PDF, transparent .PNG)',
      'Color palette specifications (HEX, RGB, CMYK for packaging)',
      'Typography pairing rules and licensing recommendations',
      '1-Page Brand Token Spec Sheet for team and vendor handoffs'
    ],
    excluded: [
      '50-page theoretical brand strategy documents',
      'Packaging dieline creation (purchased separately)'
    ],
    dependencies: [],
    leadSpecialist: 'Brand Identity Principal',
    addons: [
      { id: 'add-logo-animation', name: 'Motion SVG / Lottie Logo Reveal', price: 3500, description: 'Smooth 3-second animated mark for website pre-loaders and video outros.' }
    ],
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 95,
    usabilityLabel: 'Brand Impact',
    howItHelps: {
      problem: 'Using pixelated Canva logos or generic AI vector marks that fail when blown up on packaging boxes or shrunk onto mobile favicons.',
      solution: 'Hand-crafted vector typographic marks designed to scale cleanly from a 16px favicon to a 10-foot outdoor billboard.',
      whoNeedsIt: 'Early-stage founders who need a legitimate visual identity to launch without paying ₹1.5L+ agency retainers.',
      expectedRoi: 'Instant credibility that justifies premium pricing on your very first product batch.'
    }
  },
  {
    id: 'srv-3d-renders',
    name: 'Photorealistic Product 3D Renders',
    category: 'creative',
    categoryNeed: 'creative',
    priceRange: '₹18,000 – ₹30,000',
    minPrice: 18000,
    maxPrice: 30000,
    turnaround: '5 Days',
    rating: 4.8,
    reviewsCount: 39,
    badge: 'Studio Grade',
    badgeColor: 'blue',
    tagline: '4K photorealistic 3D product renders with realistic textures, lighting, and shadow physics.',
    businessOutcome: 'Enables high-converting pre-orders and storefront visuals weeks before physical packaging lands at your warehouse.',
    included: [
      '5 Studio-grade 4K product renders (Front, Angle, Texture, Flatlay, Group)',
      'Accurate container glass/plastic materials and metallic foil reflections',
      'Transparent background PNG cutouts for instant website insertion',
      'Color and lighting calibrated to real-world studio lighting',
      'Revision pass for label text adjustments'
    ],
    excluded: [
      'Physical product sampling or photography studio rental',
      'Full 3D video animation (available as add-on)'
    ],
    dependencies: ['srv-packaging'],
    leadSpecialist: '3D CGI Artist & Lighting Specialist',
    addons: [
      { id: 'add-3d-turntable', name: '360-Degree Interactive Web Turntable', price: 5000, description: 'Interactive 360 drag-to-rotate component embeddable on product pages.' }
    ],
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 94,
    usabilityLabel: 'Usability Score',
    howItHelps: {
      problem: 'Physical photoshoots take weeks, require expensive studio rentals, and look amateur when done on an iPhone.',
      solution: '3D CAD-accurate digital product models with luxury studio lighting, condensation, and crisp labels.',
      whoNeedsIt: 'Brands taking pre-orders or wanting luxury-grade visual assets for their storefront and ad creative.',
      expectedRoi: 'Saves ₹40,000+ in studio photographer costs and launches your marketing 3 weeks earlier.'
    }
  },
  {
    id: 'srv-rebrand',
    name: 'Complete Brand Pivot & Rebranding',
    category: 'creative',
    categoryNeed: 'zero-to-one',
    priceRange: '₹50,000 – ₹75,000',
    minPrice: 50000,
    maxPrice: 75000,
    turnaround: '3 Weeks',
    rating: 5.0,
    reviewsCount: 33,
    badge: 'Founders Choice',
    badgeColor: 'amber',
    tagline: 'When your brand outgrew its amateur beginnings and needs market authority to charge higher prices.',
    businessOutcome: 'Completely re-anchors your brand identity, tone of voice, and visual assets for market leadership.',
    included: [
      'Category positioning & competitor differentiation thesis',
      'Comprehensive primary & secondary logo vector system',
      'Complete typography hierarchy & custom color token palette',
      '35-Page Brand Bible (Voice guidelines, photography art direction, layout standards)',
      'Social media launch announcement kit (10 vector templates)'
    ],
    excluded: [
      'Trademark registration legal fees',
      'Physical signage fabrication'
    ],
    dependencies: [],
    leadSpecialist: 'Ansh Kapila & Brand Strategy Fellow',
    addons: [
      { id: 'add-brand-social', name: '20 Custom Social Media Figma Templates', price: 7000, description: 'Ready-to-use carousel, story, and post templates locked to your new brand.' }
    ],
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 93,
    usabilityLabel: 'Brand Impact',
    howItHelps: {
      problem: 'A brand looking like an unverified Instagram page cannot command ₹1,499+ prices against established competitors.',
      solution: 'Re-engineers your visual and verbal authority so your products look and feel like premium category leaders.',
      whoNeedsIt: 'Growing brands struggling to break out of discount pricing or pivoting to premium customers.',
      expectedRoi: 'Unlocks 2× to 3× average order value (AOV) and customer retention.'
    }
  },

  // ==========================================
  // GROWTH & RETENTION ENGINES (3 Services)
  // ==========================================
  {
    id: 'srv-whatsapp-ret',
    name: 'WhatsApp Retention & COD Recovery Engine',
    category: 'growth',
    categoryNeed: 'retention',
    priceRange: '₹15,000 – ₹24,000',
    minPrice: 15000,
    maxPrice: 24000,
    turnaround: '4 Days',
    rating: 5.0,
    reviewsCount: 67,
    badge: 'High Recovery',
    badgeColor: 'sage',
    tagline: 'Automates order verification, COD RTO courier reduction, and dropped checkout recovery where Indians chat.',
    businessOutcome: 'Recovers dropped carts, confirms cash-on-delivery orders before dispatch, and drives repeat purchases on autopilot.',
    included: [
      'Official WhatsApp Cloud API / Interakt / Wati integration',
      'Instant 1-click abandoned cart recovery sequence with discount code',
      'Automated COD order address & phone verification flow (cuts RTO returns)',
      'Live shipping tracking update messages with re-order incentives',
      'Broadcast template compliance approval with Meta'
    ],
    excluded: [
      'Meta WhatsApp API per-conversation message fees (~₹0.80 per conversation)',
      'Manual live-agent customer support shifts'
    ],
    dependencies: ['srv-shopify-web'],
    leadSpecialist: 'Retention & Conversational AI Strategist',
    addons: [
      { id: 'add-wa-vip', name: 'VIP Post-Purchase Cross-Sell Sequence', price: 3000, description: 'Triggers personalized cross-sells 14 days after delivery when product runs low.' }
    ],
    image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 99,
    usabilityLabel: 'Usability Score',
    howItHelps: {
      problem: 'High Return-to-Origin (RTO) courier costs on COD orders and customers ignoring marketing emails in their promotions tab.',
      solution: 'Automates phone number verification and recovers abandoned carts on WhatsApp where messages have a 92% open rate.',
      whoNeedsIt: 'Any Indian D2C brand shipping COD or looking to recover lost cart revenue without paying more for ad clicks.',
      expectedRoi: 'Typically saves ₹35,000 to ₹1,20,000 monthly in prevented courier RTO waste and recovered orders.'
    }
  },
  {
    id: 'srv-performance-ads',
    name: 'Meta & Instagram Performance Ad System',
    category: 'growth',
    categoryNeed: 'conversion',
    priceRange: '₹30,000 – ₹48,000',
    minPrice: 30000,
    maxPrice: 48000,
    turnaround: '10 Days',
    rating: 4.8,
    reviewsCount: 44,
    badge: 'ROAS Focused',
    badgeColor: 'amber',
    tagline: 'Direct-response Meta Ad account architecture designed for scale, predictable ROAS, and zero wasted ad spend.',
    businessOutcome: 'Configures full-funnel campaign structures, Conversions API server tracking, and creative testing frameworks.',
    included: [
      'Full Meta Business Manager & Ads Manager account audit & restructuring',
      'Server-side Conversions API (CAPI) setup for 100% accurate attribution',
      'Advantage+ shopping campaigns and audience exclusion setup',
      'Creative testing matrix (Dynamic Creative Testing structure)',
      'Automated rule configuration to cut underperforming ad sets'
    ],
    excluded: [
      'Direct ad spend paid to Meta Platforms',
      'Long-term ongoing media buying retainer (available as add-on)'
    ],
    dependencies: ['srv-video-ads'],
    leadSpecialist: 'Senior Growth & Paid Media Partner',
    addons: [
      { id: 'add-meta-dashboard', name: 'Custom Looker Studio ROAS Dashboard', price: 4500, description: 'Live real-time dashboard tracking blended ROAS, CAC, and MER across ad spend.' }
    ],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 95,
    usabilityLabel: 'ROI Impact',
    howItHelps: {
      problem: 'Ad accounts that burn cash by boosting posts randomly or relying on broken browser pixels that miss 30% of conversions.',
      solution: 'A proven algorithmic ad account structure that lets Meta’s AI find your highest-spending customers profitably.',
      whoNeedsIt: 'Founders ready to scale ad spend from ₹1,000/day to ₹10,000+/day without crashing their ROAS.',
      expectedRoi: 'Delivers 2.8× to 4.2× ROAS consistency and eliminates unscientific ad budget waste.'
    }
  },
  {
    id: 'srv-klaviyo-email',
    name: 'Email Automation & Klaviyo Retention Flows',
    category: 'growth',
    categoryNeed: 'retention',
    priceRange: '₹20,000 – ₹32,000',
    minPrice: 20000,
    maxPrice: 32000,
    turnaround: '6 Days',
    rating: 4.9,
    reviewsCount: 38,
    badge: 'Autopilot Revenue',
    badgeColor: 'blue',
    tagline: '7 Automated Klaviyo customer lifecycle flows generating 15–25% incremental revenue on autopilot.',
    businessOutcome: 'Builds an owned customer channel that drives repeat purchases without spending a single rupee on ads.',
    included: [
      'Klaviyo account setup, DNS authentication (SPF, DKIM, DMARC) for primary inbox delivery',
      '7 Automated flows: Welcome Series, Abandoned Cart, Browse Abandonment, Customer Winback, VIP Loyalty',
      'Custom branded HTML/drag-and-drop responsive email templates',
      'Customer segmentation by order value and purchase frequency',
      'A/B tested subject lines for 35%+ open rate performance'
    ],
    excluded: [
      'Klaviyo software monthly plan tier (scales with subscriber count)',
      'Weekly manual newsletter authoring (purchased separately)'
    ],
    dependencies: ['srv-shopify-web'],
    leadSpecialist: 'Lifecycle Marketing & Klaviyo Certified Partner',
    addons: [
      { id: 'add-email-pop', name: 'High-Converting Gamified Email Capture Popup', price: 3000, description: 'Interactive spin-to-win or 10% coupon modal designed to build your list fast.' }
    ],
    image: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 93,
    usabilityLabel: 'Usability Score',
    howItHelps: {
      problem: 'Treating customer email lists as an afterthought and missing out on the cheapest repeat revenue source in e-commerce.',
      solution: 'Automates targeted email messages triggered by customer actions, nurturing them from first click to repeat order.',
      whoNeedsIt: 'Any store with 500+ past orders or actively generating website traffic.',
      expectedRoi: 'Consistently generates 15% to 25% of your total store revenue with zero ongoing ad spend.'
    }
  },

  // ==========================================
  // ADD-ONS & MONTHLY RETAINERS (6 Services)
  // ==========================================
  {
    id: 'srv-addon-extra-page',
    name: 'Extra Custom Page Build (Add-on)',
    category: 'addon',
    categoryNeed: 'conversion',
    priceRange: '₹6,500 – ₹10,000',
    minPrice: 6500,
    maxPrice: 10000,
    turnaround: '3 Days',
    rating: 4.9,
    reviewsCount: 58,
    badge: 'Popular Add-on',
    badgeColor: 'sage',
    tagline: 'Adds a bespoke designed and coded subpage to your existing Shopify or WordPress website.',
    businessOutcome: 'Expands your storefront with rich dedicated brand storytelling, product quizzes, or wholesale inquiry flows.',
    included: [
      '1 Custom-designed and coded responsive subpage (About Us, Sourcing, Quiz, FAQ, or Wholesale)',
      'Layout matched perfectly to your existing theme fonts and color tokens',
      'Mobile speed optimization and interactive form submission routing',
      'Fast 3-day turnaround with 1 review revision round'
    ],
    excluded: [
      'Full store overhaul (only applies to a single subpage)',
      'Custom app backend database logic'
    ],
    dependencies: ['srv-shopify-web'],
    leadSpecialist: 'UI Designer & Frontend Engineer',
    addons: [],
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 91,
    usabilityLabel: 'Usability Score',
    howItHelps: {
      problem: 'Needing an extra custom page (like Sourcing Story or B2B Wholesale) that matches your brand without commissioning a full rebuild.',
      solution: 'Rapid modular page addition built directly inside your active theme codebase.',
      whoNeedsIt: 'Brands with an existing website that need targeted landing pages or dedicated brand storytelling.',
      expectedRoi: 'Adds valuable customer education and wholesale lead capture at minimal cost.'
    }
  },
  {
    id: 'srv-addon-seo-monthly',
    name: 'Monthly SEO Growth & Technical Ranking (Add-on)',
    category: 'addon',
    categoryNeed: 'conversion',
    priceRange: '₹18,000 / month',
    minPrice: 18000,
    maxPrice: 18000,
    turnaround: 'Ongoing Monthly',
    rating: 4.8,
    reviewsCount: 27,
    badge: 'Monthly Retainer',
    badgeColor: 'blue',
    tagline: 'Ongoing technical SEO, structured collection markup, and keyword rank tracking to win organic Google traffic.',
    businessOutcome: 'Systematically grows free, high-intent organic Google visitors who search for your category with intent to buy.',
    included: [
      'Monthly technical health audits (404 errors, broken redirects, Core Web Vitals fixes)',
      'Schema.org structured data injection for Product, FAQ, and Review rich snippets',
      'Collection page title tag, meta description, and H1 keyword optimization',
      'Google Search Console performance analysis and keyword position monitoring',
      'Monthly executive ranking report showing click and impression gains'
    ],
    excluded: [
      'Paid backlink purchasing or black-hat link farming',
      'Content writing beyond on-page meta and header optimization'
    ],
    dependencies: [],
    leadSpecialist: 'Senior Technical SEO Strategist',
    addons: [
      { id: 'add-seo-blog-opt', name: '4 Monthly Blog Post Optimizations', price: 4000, description: 'Optimizes 4 existing blog posts for top-of-funnel informational keyword rankings.' }
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 95,
    usabilityLabel: 'ROI Impact',
    howItHelps: {
      problem: 'Depending 100% on paid ads means sales stop the minute you pause Meta ad spend.',
      solution: 'Continuous technical and semantic optimization to capture customers actively searching on Google for free.',
      whoNeedsIt: 'Established D2C brands looking to lower their blended customer acquisition cost over 3–6 months.',
      expectedRoi: 'Compounds high-converting organic search traffic that delivers sales at 0₹ ad cost.'
    }
  },
  {
    id: 'srv-addon-speed-guard',
    name: 'Monthly Shopify Maintenance & Speed Guard (Add-on)',
    category: 'addon',
    categoryNeed: 'conversion',
    priceRange: '₹12,000 / month',
    minPrice: 12000,
    maxPrice: 12000,
    turnaround: 'Ongoing Monthly',
    rating: 5.0,
    reviewsCount: 31,
    badge: 'Peace of Mind',
    badgeColor: 'amber',
    tagline: 'Proactive theme health monitoring, weekly backups, app code cleanup, and zero-downtime protection.',
    businessOutcome: 'Ensures newly added third-party apps and promotional banners never degrade your store speed or break your checkout.',
    included: [
      'Weekly full store theme backups and rollback protection',
      'Proactive monitoring of checkout uptime and payment gateway functionality',
      'App uninstallation cleanup (removes lingering zombie scripts that slow down liquid)',
      'Up to 3 hours of small monthly front-end tweaks (banner updates, announcement bar updates)',
      'Direct priority WhatsApp access for critical store emergencies'
    ],
    excluded: [
      'Major structural theme redesigns (requires separate sprint)',
      'Custom app backend architecture'
    ],
    dependencies: ['srv-shopify-web'],
    leadSpecialist: 'Dedicated DevOps & Shopify Support Lead',
    addons: [],
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 96,
    usabilityLabel: 'Usability Score',
    howItHelps: {
      problem: 'Store owners installing apps that inject invisible bloated code, slowing down checkouts and causing revenue loss.',
      solution: 'Dedicated technical oversight keeping your store fast, backed up, and functioning flawlessly.',
      whoNeedsIt: 'Busy founders who don’t want to troubleshoot theme bugs or worry about broken checkouts during ad campaigns.',
      expectedRoi: 'Prevents costly store crashes and ensures your website maintains peak speed year-round.'
    }
  },
  {
    id: 'srv-addon-ad-refresh',
    name: 'Monthly Creative Ad Refresh (4 Reels/mo) (Add-on)',
    category: 'addon',
    categoryNeed: 'creative',
    priceRange: '₹22,000 / month',
    minPrice: 22000,
    maxPrice: 22000,
    turnaround: 'Ongoing Monthly',
    rating: 4.9,
    reviewsCount: 46,
    badge: 'Anti-Fatigue',
    badgeColor: 'pink',
    tagline: '4 Freshly scripted and edited vertical video ad assets delivered monthly to beat creative ad fatigue.',
    businessOutcome: 'Maintains steady ad account ROAS by injecting fresh hooks and formats so your audience never gets tired of your ads.',
    included: [
      '4 Fresh vertical video ad assets (9:16 format) delivered every 30 days',
      '3 New hook angles tested each month based on prior performance data',
      'Full post-production editing, motion captions, and sound design',
      'Monthly creative review call analyzing top-performing video hooks',
      'Direct handoff files ready for Meta & TikTok ads'
    ],
    excluded: [
      'Paid ad spend',
      'Celebrity licensing fees'
    ],
    dependencies: ['srv-video-ads'],
    leadSpecialist: 'Senior Video Ad Editor & Strategist',
    addons: [],
    image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 97,
    usabilityLabel: 'ROI Impact',
    howItHelps: {
      problem: 'Even the highest-converting ad reel stops performing after 3–4 weeks as audiences develop banner blindness.',
      solution: 'A consistent monthly pipeline of fresh hook variations that keeps your cost per acquisition low.',
      whoNeedsIt: 'Active advertisers spending ₹30,000+ monthly on Meta or Instagram ads.',
      expectedRoi: 'Sustains a 3×+ ROAS month-over-month and prevents the dreaded ad performance cliff.'
    }
  },
  {
    id: 'srv-addon-app-integration',
    name: 'Custom Third-Party App & ERP Integration (Add-on)',
    category: 'addon',
    categoryNeed: 'conversion',
    priceRange: '₹12,000 – ₹20,000',
    minPrice: 12000,
    maxPrice: 20000,
    turnaround: '4 Days',
    rating: 4.8,
    reviewsCount: 22,
    badge: 'Operations',
    badgeColor: 'peach',
    tagline: 'Connects Shiprocket, Delhivery, Zoho ERP, or custom warehouse webhooks directly into your store flow.',
    businessOutcome: 'Eliminates manual CSV exports by automating real-time order sync and automated airway bill generation.',
    included: [
      'Courier partner API integration (Shiprocket, Delhivery, Bluedart, iThinkLogistics)',
      'Automated AWB generation and shipping label printing flow',
      'ERP or Zoho/Tally accounting software webhook synchronization',
      'Testing sandbox order runs with error logging verification'
    ],
    excluded: [
      'Courier postage and delivery charges',
      'Custom ERP enterprise licensing fees'
    ],
    dependencies: ['srv-shopify-web'],
    leadSpecialist: 'Backend Integration Engineer',
    addons: [],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 90,
    usabilityLabel: 'Usability Score',
    howItHelps: {
      problem: 'Operations teams wasting 2+ hours daily manually copying customer addresses into courier dashboards.',
      solution: 'Direct webhook automation that generates shipping labels and tracks status automatically.',
      whoNeedsIt: 'Stores shipping 20+ packages daily looking to eliminate fulfillment bottlenecks.',
      expectedRoi: 'Saves 15+ hours weekly in operational manual work and reduces shipping address errors to near zero.'
    }
  },
  {
    id: 'srv-addon-blog-hub',
    name: 'Blog & Organic Content Engine Setup (Add-on)',
    category: 'addon',
    categoryNeed: 'conversion',
    priceRange: '₹9,000 – ₹14,000',
    minPrice: 9000,
    maxPrice: 14000,
    turnaround: '4 Days',
    rating: 4.8,
    reviewsCount: 35,
    badge: 'Content Hub',
    badgeColor: 'blue',
    tagline: 'Builds an editorial magazine layout with internal product cards and author bios to capture search traffic.',
    businessOutcome: 'Turns casual blog readers into buyers by embedding buyable product cards directly inside informational articles.',
    included: [
      'Editorial magazine blog home & article post template design',
      'In-article shoppable product card embed components',
      'Author bio boxes, estimated reading time, and social share buttons',
      'Article schema markup for Google Discover and News indexing',
      'Related articles and newsletter capture drawer integration'
    ],
    excluded: [
      'Ghostwriting full-length blog articles (structure & template only)',
      'Custom journalism interviews'
    ],
    dependencies: [],
    leadSpecialist: 'Editorial UI Designer',
    addons: [],
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80',
    usabilityScore: 92,
    usabilityLabel: 'Brand Impact',
    howItHelps: {
      problem: 'Standard e-commerce blogs look like plain text documents with zero conversion prompts or product cross-sells.',
      solution: 'An editorial magazine layout featuring embedded shoppable product cards and author trust signals.',
      whoNeedsIt: 'Brands educating customers on ingredients, routines, or complex product benefits.',
      expectedRoi: 'Converts informational blog visitors into paying customers directly within the article.'
    }
  }
];

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'q-channel',
    category: 'channel',
    question: 'Where is your brand generating orders right now?',
    helpText: 'Select all sales channels where your brand currently sells (choose all that apply).',
    type: 'cards',
    isMulti: true,
    options: [
      { label: 'Shopify / Own Online Store', value: 'own_web', hint: 'Direct-to-consumer store' },
      { label: 'Instagram Direct Messages (DMs)', value: 'dms', hint: 'High manual chat friction' },
      { label: 'Amazon / Flipkart Marketplaces', value: 'marketplaces', hint: 'Third-party platforms' },
      { label: 'Quick Commerce (Blinkit / Zepto)', value: 'qcommerce', hint: '10-minute delivery apps' },
      { label: 'Offline Retail Stores & Pop-ups', value: 'offline', hint: 'Physical retail & exhibitions' },
      { label: 'WhatsApp Business Catalogs', value: 'whatsapp', hint: 'Conversational chat sales' }
    ]
  },
  {
    id: 'q-store',
    category: 'store',
    question: 'What is the current technical state of your storefront?',
    helpText: 'Identifies checkout drop-offs and mobile speed leaks before driving paid traffic.',
    type: 'cards',
    options: [
      { label: 'No website yet (Starting from zero)', value: 'none', hint: 'Phase 1 Build Required' },
      { label: 'Live Shopify / WooCommerce (Converts poorly)', value: 'leaky_site', hint: 'Conversion Optimization Needed' },
      { label: 'High traffic store (Needs speed & 1-click UPI)', value: 'scale_site', hint: 'Performance Engineering' }
    ]
  },
  {
    id: 'q-brand',
    category: 'brand',
    question: 'How developed is your packaging and visual identity?',
    helpText: 'Prevents scope inversion — packaging dielines require final typography and color tokens first.',
    type: 'cards',
    options: [
      { label: 'Need complete branding & packaging from scratch', value: 'scratch_brand', hint: 'Phase 1: Identity & Dielines' },
      { label: 'Have a logo, need factory-ready monocarton dielines', value: 'need_packaging', hint: 'Phase 1: Packaging Lab' },
      { label: 'Branding & packaging are locked and printed', value: 'locked_brand', hint: 'Skip Phase 1' }
    ]
  },
  {
    id: 'q-content',
    category: 'content',
    question: 'What is your current paid ad creative strategy?',
    helpText: 'Traffic without scroll-stopping vertical video hooks leads to high customer acquisition costs.',
    type: 'cards',
    options: [
      { label: 'Zero video ads (Relying only on organic posts)', value: 'zero_ads', hint: 'Phase 3: High-Hook Reels' },
      { label: 'Running ads, but creative fatigue is killing ROAS', value: 'ad_fatigue', hint: 'Phase 3: 0-3s Hook Testing' },
      { label: 'Profitable ad creative already running at scale', value: 'scaling_ads', hint: 'Skip Hook Sprint' }
    ]
  },
  {
    id: 'q-retention',
    category: 'retention',
    question: 'How do you handle dropped checkouts and COD courier returns?',
    helpText: 'In India, 60%+ of sales are COD with 20–35% Return to Origin (RTO) waste if unverified.',
    type: 'cards',
    options: [
      { label: 'No automated recovery (Losing 15%+ sales)', value: 'no_retention', hint: 'Phase 2: WhatsApp Engine' },
      { label: 'Email flows only (Low open rates on mobile)', value: 'email_only', hint: 'Add WhatsApp Verification' },
      { label: 'Automated WhatsApp & Klaviyo flows fully active', value: 'full_retention', hint: 'Skip Retention Build' }
    ]
  }
];

export const STANDIN_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-halcyon',
    author: 'Priya Sundaram',
    handle: '@halcyonskin',
    brand: 'Halcyon Botanicals',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    role: 'Founder & Formulator',
    rating: 5,
    date: '3 weeks ago',
    verifiedService: 'Shopify Website Architecture',
    metricBadge: '+240% Conv Rate',
    metricColor: 'sage',
    headline: 'Eliminated our DM ordering nightmare in 14 days.',
    body: 'We were drowning in 80+ daily WhatsApp DMs asking "price please" and collecting payment screenshots manually. Intent built our Shopify storefront with instant 1-click UPI checkout. Our conversion jumped from 1.1% to 3.8% in week one.',
    likesCount: 142
  },
  {
    id: 'rev-bramble',
    author: 'Kabir Mehta',
    handle: '@bramblecoffee',
    brand: 'Bramble Single Origin',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    role: 'Co-Founder & Head Roaster',
    rating: 5,
    date: '1 month ago',
    verifiedService: '3D Packaging & Monocarton Dieline Lab',
    metricBadge: 'Zero Factory Reprint Errors',
    metricColor: 'peach',
    headline: 'Factory printed our foil pouches without a single millimeter error.',
    body: 'Our previous printer had misaligned spot UV foil and our barcode failed scanner tests. Intent delivered calibrated vector dielines with exact CMYK profiles. The print run came out flawless on the first try.',
    likesCount: 98
  },
  {
    id: 'rev-forma',
    author: 'Natasha Vohra',
    handle: '@formafitness',
    brand: 'Forma Sculptwear',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
    role: 'Managing Director',
    rating: 5,
    date: '2 weeks ago',
    verifiedService: 'High-Hook UGC Ad Reels System',
    metricBadge: '3.8× ROAS on Meta',
    metricColor: 'pink',
    headline: 'The 0–3 second hook testing method is pure performance science.',
    body: 'We tested 3 different opening angles with the exact same garment footage. The macro texture hook variation spent over ₹4 Lakhs profitably at a 3.8× blended ROAS on Meta. Best creative investment we have made.',
    likesCount: 184
  },
  {
    id: 'rev-zeno',
    author: 'Arjun Singhania',
    handle: '@zenoathleisure',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    brand: 'Zeno Performance',
    role: 'Head of Growth',
    rating: 5,
    date: '5 days ago',
    verifiedService: 'WhatsApp Retention & COD Recovery Engine',
    metricBadge: '₹1.8L Carts Recovered',
    metricColor: 'amber',
    headline: 'Cut our COD return losses by 42% on month one.',
    body: 'In India, fake COD orders and customer cancellations at the courier door will bleed your margins dry. Intent’s automated WhatsApp verification flow confirms buyer intent before we even dispatch the box.',
    likesCount: 76
  },
  {
    id: 'rev-juniper',
    author: 'Zoe Deshmukh',
    handle: '@juniperandco',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    brand: 'Juniper & Co Fragrance',
    role: 'Creative Director',
    rating: 5,
    date: '1 week ago',
    verifiedService: 'Visual Identity & Vector Tokens',
    metricBadge: '98/100 Brand Score',
    metricColor: 'blue',
    headline: 'Allowed us to command a ₹3,800 price point with confidence.',
    body: 'Our previous identity looked like a student project. The new typography, color tokens, and packaging hierarchy gave us instant legitimacy with luxury lifestyle department stores.',
    likesCount: 115
  },
  {
    id: 'rev-furrytail',
    author: 'Rhea Sen',
    handle: '@furrytailpet',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
    brand: 'Furrytail Nutrition',
    role: 'Co-Founder',
    rating: 5,
    date: '3 days ago',
    verifiedService: 'Mobile Speed & 1-Click UPI Optimization',
    metricBadge: '1.4s Mobile Load',
    metricColor: 'sage',
    headline: 'Went from 4.8s to 1.4s load time. Conversions spiked immediately.',
    body: 'We had added too many Shopify apps that slowed our mobile store down to a crawl. Intent cleaned out the zombie code and streamlined the 1-click UPI flow. Our cart abandonment dropped by 28% overnight.',
    likesCount: 63
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'scope',
    question: 'What is a "Scope Contract" and why do you use it?',
    answer: 'Traditional agencies quote vague proposals and then hit you with extra hourly bills for out-of-scope work. Our Scope Contract explicitly lists every deliverable included and excluded upfront. You pay the exact fixed price agreed upon with zero surprises.'
  },
  {
    id: 'faq-2',
    category: 'turnaround',
    question: 'How fast do you build and launch?',
    answer: 'Single services like Mobile Speed Optimization or High-Hook Ad Reels take 4 to 7 days. Full flagship builds (like our Shopify Website Architecture) take 2 to 3 weeks. You can follow live progress in your Client Hub with clear "Your Move / Our Move" milestone tracking.'
  },
  {
    id: 'faq-3',
    category: 'payment',
    question: 'How do payments work for productised services?',
    answer: 'We split project billing into milestone tranches: 50% deposit upon Scope Contract lock to schedule production, and 50% upon final deliverable sign-off before handover of live credentials or print vector masters.'
  },
  {
    id: 'faq-4',
    category: 'platform',
    question: 'Do you work exclusively with Shopify or also WordPress?',
    answer: 'We offer dedicated architecture for both! We have a specialized Shopify Website Architecture service for fast 1-click mobile e-commerce, and a WordPress & WooCommerce Website service for brands needing content ownership and zero recurring platform commissions.'
  },
  {
    id: 'faq-5',
    category: 'guarantee',
    question: 'What if we need revisions on our designs or dielines?',
    answer: 'Every single service includes dedicated revision rounds codified into the Scope Contract. If a factory reports any technical dieline alignment issue, our print production specialists resolve it at zero additional charge.'
  }
];

export interface CaseStudy {
  id: string;
  client: string;
  category: string;
  image: string;
  challenge: string;
  outcome: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-halcyon',
    client: 'Halcyon Botanicals',
    category: 'Shopify Storefront & Packaging',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80',
    challenge: 'Lost 65% of potential sales from Instagram DMs due to manual chat payment friction.',
    outcome: '+240% increase in checkout completions and ₹4.2L first-month store revenue.'
  },
  {
    id: 'cs-bramble',
    client: 'Bramble Coffee Roasters',
    category: 'Packaging Dielines & 3D Lab',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    challenge: 'Printing errors and misaligned spot UV layers on initial packaging quotes.',
    outcome: 'Delivered 100% factory-compliant dielines with zero reprint waste on 15,000 units.'
  },
  {
    id: 'cs-forma',
    client: 'Forma Sculptwear',
    category: 'High-Hook Video Ads & Meta Scale',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80',
    challenge: 'Creative fatigue on Meta ads driving customer acquisition costs over ₹950.',
    outcome: '0–3s hook testing dropped CAC by 42% while scaling to ₹8L monthly ad spend profitably.'
  }
];
