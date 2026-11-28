import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SERVICES, STANDIN_REVIEWS, FAQ_ITEMS } from '../data/catalog';
import { 
  ArrowRight, Compass, Check, ArrowUpRight, Star, Heart, 
  ShoppingBag, CheckCircle2, ChevronDown, ChevronUp, Zap, Sparkles 
} from 'lucide-react';
import { Sparkle } from './taffy/Sparkle';
import { Badge } from './taffy/Badge';
import { Button } from './taffy/Button';
import { PlatformPill } from './taffy/PlatformPill';
import { SectionHeading } from './taffy/SectionHeading';
import { ChatAppDM } from './taffy/ChatAppDM';
import { MediaFan } from './taffy/MediaFan';

export const Storefront: React.FC = () => {
  const { setActiveTab, addToCart, setIsCartOpen } = useApp();
  const [comparisonMode, setComparisonMode] = useState<'alone' | 'intent'>('intent');
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');
  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});

  const toggleReviewLike = (id: string) => {
    setLikedReviews(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const clientLogos = [
    { name: 'HALCYON', style: 'tracking-widest font-serif font-bold text-lg' },
    { name: 'BRAMBLE COFFEE', style: 'tracking-wider font-sans font-black text-sm' },
    { name: 'FORMA ACTIVE', style: 'tracking-widest font-sans font-extrabold text-base' },
    { name: 'JUNIPER & CO', style: 'tracking-wide taffy-serif-accent italic text-xl' },
    { name: 'VELA STUDIO', style: 'tracking-widest font-sans font-bold text-sm' },
    { name: 'ZENO', style: 'tracking-widest font-sans font-black text-lg' }
  ];

  return (
    <div className="space-y-32 pb-24 overflow-x-hidden">
      {/* =========================================================================
          01 — HERO SECTION (EXACT TAFFY PROPORTIONS & AMBIENT WATERMARK)
          ========================================================================= */}
      <section className="relative pt-12 sm:pt-20 pb-8 text-center">
        {/* Giant Faded Watermark in background matching Taffy */}
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[140px] sm:text-[220px] md:text-[280px] font-black tracking-tighter text-black/[0.025] select-none pointer-events-none uppercase -z-10"
          aria-hidden="true"
        >
          Growth
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          {/* Eyebrow Platform Pill */}
          <div className="flex justify-center mb-6">
            <PlatformPill 
              platform="Shopify & Headless D2C"
              statusText="Accepting Q2/Q3 Cohort Sprints"
            />
          </div>

          {/* Main H1 Headline with authentic Serif Accent */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#111111] tracking-tight leading-[1.08] max-w-4xl mx-auto">
            D2C brand architecture that{' '}
            <span className="taffy-serif-accent font-normal italic">
              gets you seen
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#6f6f6f] max-w-2xl mx-auto leading-relaxed font-light">
            Intent is a productised storefront architecture studio. We design high-converting Shopify stores, 3D packaging, and high-hook creator ads, then report on every view, follower, and sale.
          </p>

          {/* Social Proof + Reactions + Primary CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            {/* Rating Pill */}
            <div className="flex items-center gap-2 bg-white/90 border border-black/8 px-4 py-2 rounded-full shadow-xs text-xs">
              <div className="flex -space-x-1.5 overflow-hidden">
                <img className="inline-block h-5 w-5 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="Founder 1" />
                <img className="inline-block h-5 w-5 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="Founder 2" />
                <img className="inline-block h-5 w-5 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=80&q=80" alt="Founder 3" />
              </div>
              <span className="font-semibold text-[#111111]">4.9 from 140+ brands</span>
            </div>

            {/* Reaction Bubble matching Taffy */}
            <div className="flex items-center gap-2 bg-white/90 border border-black/8 px-3.5 py-2 rounded-full shadow-xs text-xs">
              <span className="flex -space-x-1">
                <span>👍</span>
                <span>❤️</span>
                <span>😂</span>
                <span>🥰</span>
                <span>😮</span>
              </span>
              <span className="text-[11px] font-bold text-[#1b4332]">+12.4K</span>
            </div>
          </div>

          {/* Dual Tactile CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              variant="dark"
              size="lg"
              onClick={() => setActiveTab('diagnostic')}
              icon={<ArrowRight className="w-4 h-4 text-[#f28c38]" />}
            >
              Analyze Business & Build My Package
            </Button>

            <Button
              variant="light"
              size="lg"
              onClick={() => setActiveTab('services')}
            >
              Explore All 19 Services
            </Button>
          </div>
        </div>

        {/* Centerpiece 5-Card Media Fan */}
        <div className="mt-8">
          <MediaFan />
        </div>
      </section>

      {/* =========================================================================
          02 — CLIENT LOGOS STRIP (BRANDS THAT STOPPED THE SCROLL)
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6">
          <p className="text-xs text-[#9a9a9a] uppercase tracking-widest font-semibold">
            Trusted by 140+ high-growth D2C founders & category leaders
          </p>
        </div>

        <div className="taffy-card p-6 shadow-xs flex flex-wrap items-center justify-around gap-8 text-[#555555] opacity-80 hover:opacity-100 transition-opacity">
          {clientLogos.map((logo, idx) => (
            <div key={idx} className={`${logo.style} text-[#222222] select-none hover:text-[#f28c38] transition-colors cursor-default`}>
              {logo.name}
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          03 — RESULTS (GROWTH YOU CAN MEASURE, NOT JUST LIKES)
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Results"
          titlePrimary="Growth you can measure,"
          titleSerifAccent="not just likes"
          description="Every metric comes from a live D2C brand storefront and lands in your transparent operational report each sprint."
          showSparkle
        />

        {/* 4 Large Result Metric Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="taffy-card p-7 text-center taffy-card-hover">
            <span className="block font-black text-4xl sm:text-5xl text-[#111111] tracking-tight">2.4B</span>
            <span className="text-xs text-[#111111] font-bold uppercase mt-2.5 block tracking-wider">organic views</span>
            <span className="text-[11px] text-[#6f6f6f] mt-1 block">across client storefronts in 2025</span>
          </div>

          <div className="taffy-card p-7 text-center taffy-card-hover">
            <span className="block font-black text-4xl sm:text-5xl text-[#f28c38] tracking-tight">+140</span>
            <span className="text-xs text-[#111111] font-bold uppercase mt-2.5 block tracking-wider">brands launched</span>
            <span className="text-[11px] text-[#6f6f6f] mt-1 block">zero scope creep or hidden fees</span>
          </div>

          <div className="taffy-card p-7 text-center taffy-card-hover">
            <span className="block font-black text-4xl sm:text-5xl text-[#1b4332] tracking-tight">3.1×</span>
            <span className="text-xs text-[#111111] font-bold uppercase mt-2.5 block tracking-wider">average ROAS</span>
            <span className="text-[11px] text-[#6f6f6f] mt-1 block">on Meta Reels & paid creator ads</span>
          </div>

          <div className="taffy-card p-7 text-center taffy-card-hover">
            <span className="block font-black text-4xl sm:text-5xl text-[#111111] tracking-tight">100%</span>
            <span className="text-xs text-[#111111] font-bold uppercase mt-2.5 block tracking-wider">Scope Contracts</span>
            <span className="text-[11px] text-[#6f6f6f] mt-1 block">locked in writing before starting</span>
          </div>
        </div>

        {/* Result Chips Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 text-xs">
          <Badge variant="mint">+212K followers gained</Badge>
          <Badge variant="peach">3.1× ROAS on Reels</Badge>
          <Badge variant="sky">+38% sales from mobile</Badge>
          <Badge variant="lilac">Zero factory reprint errors</Badge>
          <Badge variant="amber">41M video views @halcyonskin</Badge>
        </div>
      </section>

      {/* =========================================================================
          04 — SERVICES BENTO GRID (EVERYTHING YOUR FEED NEEDS, UNDER ONE ROOF)
          ========================================================================= */}
      <section id="services" className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Services"
          titlePrimary="Everything your brand needs,"
          titleSerifAccent="under one roof"
          description="Architecture, 3D packaging, storefront engineering, creator ads, and retention from one team that answers for the numbers."
          showSparkle
        />

        {/* Bento Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Bento Card 1: Large Featured Storefront (Col Span 2) */}
          <div className="taffy-card p-7 sm:p-9 md:col-span-2 flex flex-col justify-between taffy-card-hover bg-gradient-to-br from-white to-[#faf8f5]">
            <div>
              <div className="flex items-center justify-between mb-4">
                <Badge variant="peach">Flagship Architecture</Badge>
                <span className="text-xs font-semibold text-[#6f6f6f]">Turnaround: 14–21 Days</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
                Shopify D2C E-Commerce Storefront
              </h3>
              <p className="text-xs sm:text-sm text-[#6f6f6f] mt-2.5 max-w-xl leading-relaxed font-light">
                Replaces leaky DM ordering with a high-speed Shopify storefront engineered to capture 1-click UPI impulse checkouts in under 3 clicks.
              </p>

              {/* Service Visual Preview / Deliverable Chips */}
              <div className="mt-6 flex flex-wrap gap-2 text-xs">
                <span className="bg-white border border-black/8 px-3 py-1 rounded-full text-[#111111] font-medium shadow-2xs">✓ 1-Click Mobile UPI Checkout</span>
                <span className="bg-white border border-black/8 px-3 py-1 rounded-full text-[#111111] font-medium shadow-2xs">✓ Sub-2s Mobile Speed Guarantee</span>
                <span className="bg-white border border-black/8 px-3 py-1 rounded-full text-[#111111] font-medium shadow-2xs">✓ In-Cart Upsell Drawer</span>
                <span className="bg-white border border-black/8 px-3 py-1 rounded-full text-[#111111] font-medium shadow-2xs">✓ Meta CAPI & GA4 Analytics</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-black/6 flex items-center justify-between">
              <div>
                <span className="text-xs text-[#9a9a9a] block">Scope Contract Price:</span>
                <span className="text-lg font-bold text-[#111111]">₹45,000 – ₹65,000</span>
              </div>

              <Button
                variant="dark"
                size="md"
                onClick={() => {
                  const s = SERVICES.find(srv => srv.id === 'srv-shopify-web');
                  if (s) {
                    addToCart(s);
                    setIsCartOpen(true);
                  }
                }}
                icon={<ShoppingBag className="w-3.5 h-3.5 text-[#f28c38]" />}
              >
                Add to Bag
              </Button>
            </div>
          </div>

          {/* Bento Card 2: High-Hook UGC Ad Reels with Chat App DM Component */}
          <div className="taffy-card p-6 flex flex-col justify-between taffy-card-hover">
            <div>
              <div className="flex items-center justify-between mb-3">
                <Badge variant="mint">Creator Ad Strategy</Badge>
                <span className="text-[11px] font-semibold text-[#1b4332]">+4.8% CTR</span>
              </div>

              <div className="my-3">
                <ChatAppDM
                  senderName="Ananya (Creative Lead)"
                  avatarUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80"
                  role="Intent Creative DM"
                  timestamp="11:42 AM"
                  hookHeadline="Hook A · Macro Texture Pour"
                  roasMetric="4.8x ROAS"
                  conversionLift="34% lower CAC on Meta"
                  messageBody="Just tested the winning cut for @halcyonskin on Instagram Reels. View-through rate up 42%!"
                />
              </div>

              <h3 className="text-lg font-bold text-[#111111] mt-3">High-Hook UGC Ad Reels</h3>
              <p className="text-xs text-[#6f6f6f] mt-1 font-light leading-relaxed">
                Scripted 9:16 vertical reels built specifically to stop the scroll, lower customer acquisition cost on Meta, and validate creative before scaling ad budget.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-black/6 flex items-center justify-between">
              <span className="text-sm font-bold text-[#111111]">₹25,000 – ₹40,000</span>
              <Button
                variant="dark"
                size="sm"
                onClick={() => {
                  const s = SERVICES.find(srv => srv.id === 'srv-video-ads');
                  if (s) {
                    addToCart(s);
                    setIsCartOpen(true);
                  }
                }}
              >
                + Add to Bag
              </Button>
            </div>
          </div>

          {/* Bento Card 3: 3D Packaging & Label Dieline System */}
          <div className="taffy-card p-7 flex flex-col justify-between taffy-card-hover">
            <div>
              <div className="mb-4">
                <Badge variant="pink">Packaging & Print</Badge>
              </div>

              <h3 className="text-xl font-bold text-[#111111]">Packaging & 3D Texture Lab</h3>
              <p className="text-xs text-[#6f6f6f] mt-2 leading-relaxed font-light">
                Print-ready CMYK carton dielines, bottle wraps, spot UV foil layer masks, and photorealistic AI bottle flatlays.
              </p>

              <div className="mt-4 space-y-1.5 text-xs text-[#333333]">
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#3bb273]" /> Outer monocarton dielines</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#3bb273]" /> Bottle & jar container wraps</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#3bb273]" /> Spot UV & metallic foil layers</div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-black/6 flex items-center justify-between">
              <span className="text-sm font-bold text-[#111111]">₹28,000 – ₹42,000</span>
              <Button
                variant="dark"
                size="sm"
                onClick={() => {
                  const s = SERVICES.find(srv => srv.id === 'srv-packaging');
                  if (s) {
                    addToCart(s);
                    setIsCartOpen(true);
                  }
                }}
              >
                + Add to Bag
              </Button>
            </div>
          </div>

          {/* Bento Card 4: WhatsApp Retention Engine */}
          <div className="taffy-card p-7 flex flex-col justify-between taffy-card-hover">
            <div>
              <div className="mb-4">
                <Badge variant="sky">Retention Systems</Badge>
              </div>

              <h3 className="text-xl font-bold text-[#111111]">WhatsApp Retention Engine</h3>
              <p className="text-xs text-[#6f6f6f] mt-2 leading-relaxed font-light">
                Automate order verification, COD RTO courier reduction, and abandoned cart recovery where Indian customers actually chat.
              </p>

              <div className="mt-4 p-3 bg-[#f5f3ef] rounded-2xl text-xs text-[#1b4332] font-medium">
                ✓ Recovered ₹1.8L dropped carts in month one for @zeno
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-black/6 flex items-center justify-between">
              <span className="text-sm font-bold text-[#111111]">₹15,000 – ₹24,000</span>
              <Button
                variant="dark"
                size="sm"
                onClick={() => {
                  const s = SERVICES.find(srv => srv.id === 'srv-whatsapp-ret');
                  if (s) {
                    addToCart(s);
                    setIsCartOpen(true);
                  }
                }}
              >
                + Add to Bag
              </Button>
            </div>
          </div>

          {/* Bento Card 5: Brand Identity Sprint & Vector Tokens */}
          <div className="taffy-card p-7 flex flex-col justify-between taffy-card-hover">
            <div>
              <div className="mb-4">
                <Badge variant="lilac">Visual Identity</Badge>
              </div>

              <h3 className="text-xl font-bold text-[#111111]">Identity Sprint & Vector Tokens</h3>
              <p className="text-xs text-[#6f6f6f] mt-2 leading-relaxed font-light">
                Clean, production-ready vector wordmarks, favicon assets, and color token bible locked for print and digital.
              </p>

              <div className="mt-4 space-y-1.5 text-xs text-[#333333]">
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#3bb273]" /> Primary mark, submark, favicon</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#3bb273]" /> Clean vector master files (.SVG, .PDF)</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#3bb273]" /> Full HEX, RGB & CMYK specifications</div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-black/6 flex items-center justify-between">
              <span className="text-sm font-bold text-[#111111]">₹22,000 – ₹32,000</span>
              <Button
                variant="dark"
                size="sm"
                onClick={() => {
                  const s = SERVICES.find(srv => srv.id === 'srv-logo-quick');
                  if (s) {
                    addToCart(s);
                    setIsCartOpen(true);
                  }
                }}
              >
                + Add to Bag
              </Button>
            </div>
          </div>
        </div>

        {/* Explore all services button */}
        <div className="text-center mt-10">
          <Button
            variant="light"
            size="md"
            onClick={() => setActiveTab('services')}
            icon={<ArrowRight className="w-4 h-4 text-[#f28c38]" />}
          >
            Explore all 19 services & add-ons
          </Button>
        </div>
      </section>

      {/* =========================================================================
          05 — WHY BRANDS SWITCH TO INTENT (TAFFY SWITCH MATRIX)
          ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Comparison"
          titlePrimary="Why brands switch"
          titleSerifAccent="to Intent"
          description="The difference between endless agency scope creep and deterministic, sequenced storefront engineering."
        />

        {/* Switcher Toggle in Taffy Style */}
        <div className="flex justify-center mb-8">
          <div className="taffy-nav-pill inline-flex p-1">
            <button
              onClick={() => setComparisonMode('alone')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition ${
                comparisonMode === 'alone' 
                  ? 'pill-pink shadow-xs font-bold' 
                  : 'text-[#6f6f6f] hover:text-[#111111]'
              }`}
            >
              The Traditional Agency Trap
            </button>
            <button
              onClick={() => setComparisonMode('intent')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition ${
                comparisonMode === 'intent' 
                  ? 'pill-mint shadow-xs font-bold' 
                  : 'text-[#6f6f6f] hover:text-[#111111]'
              }`}
            >
              The Build with Intent Way
            </button>
          </div>
        </div>

        {/* Comparison Content in Taffy Light Cards */}
        <div className="taffy-card p-6 sm:p-8">
          {comparisonMode === 'alone' ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 pill-pink rounded-2xl">
                <span className="text-[#692231] font-bold text-base leading-none">✕</span>
                <div>
                  <h4 className="text-sm font-semibold text-[#111111]">Vague proposals that change after 3 weeks</h4>
                  <p className="text-xs text-[#555555] mt-0.5">Agencies pitch loose deliverables, then hit you with unexpected invoices for "out of scope" adjustments.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 pill-pink rounded-2xl">
                <span className="text-[#692231] font-bold text-base leading-none">✕</span>
                <div>
                  <h4 className="text-sm font-semibold text-[#111111]">Scope Inversion: Buying in the wrong order</h4>
                  <p className="text-xs text-[#555555] mt-0.5">Printing bottle packaging before brand fonts exist, or coding Shopify themes before shooting photos.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 pill-pink rounded-2xl">
                <span className="text-[#692231] font-bold text-base leading-none">✕</span>
                <div>
                  <h4 className="text-sm font-semibold text-[#111111]">The "Where are we on this?" Communication Void</h4>
                  <p className="text-xs text-[#555555] mt-0.5">Founders waste hours chasing WhatsApp messages and email threads just to find out whose move it is.</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 pill-mint rounded-2xl">
                <span className="text-[#1b4332] font-bold text-base leading-none">✓</span>
                <div>
                  <h4 className="text-sm font-semibold text-[#111111]">The Scope Contract on every single service</h4>
                  <p className="text-xs text-[#1b4332] mt-0.5">What is explicitly included and excluded is written upfront before you spend a single rupee.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 pill-mint rounded-2xl">
                <span className="text-[#1b4332] font-bold text-base leading-none">✓</span>
                <div>
                  <h4 className="text-sm font-semibold text-[#111111]">Strict Dependency-Sequenced Launch Roadmap</h4>
                  <p className="text-xs text-[#1b4332] mt-0.5">Phase 1 (Brand & Packaging) ➔ Phase 2 (Commerce Engine) ➔ Phase 3 (Scale Velocity). Zero wasted rework.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 pill-mint rounded-2xl">
                <span className="text-[#1b4332] font-bold text-base leading-none">✓</span>
                <div>
                  <h4 className="text-sm font-semibold text-[#111111]">The "Your Move / Our Move" Client Operations Hub</h4>
                  <p className="text-xs text-[#1b4332] mt-0.5">A live status bar showing exactly what we need from you, with 1-click deliverable sign-offs on mobile.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          06 — BRANDS THAT STOPPED THE SCROLL (TAFFY REVIEW CARDS)
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Reviews"
          titlePrimary="Brands that stopped"
          titleSerifAccent="the scroll"
          description="Real founders who launched and scaled with our deterministic productised architecture."
          showSparkle
        />

        {/* Review Cards Grid in Taffy Light Mode */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STANDIN_REVIEWS.map(rev => {
            const isLiked = likedReviews[rev.id];
            
            const badgeVariant = {
              sage: 'mint',
              amber: 'amber',
              blue: 'sky',
              pink: 'pink',
              peach: 'peach'
            }[rev.metricColor] as 'mint' | 'amber' | 'sky' | 'pink' | 'peach';

            return (
              <div 
                key={rev.id}
                className="taffy-card p-6 flex flex-col justify-between taffy-card-hover"
              >
                <div>
                  {/* Stars & Metric Pill */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-0.5 text-[#f28c38]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#f28c38]" />
                      ))}
                    </div>
                    <Badge variant={badgeVariant}>
                      {rev.metricBadge}
                    </Badge>
                  </div>

                  {/* Headline & Body */}
                  <h4 className="font-bold text-[#111111] text-sm leading-snug">
                    "{rev.headline}"
                  </h4>
                  <p className="text-xs text-[#6f6f6f] mt-2.5 leading-relaxed font-light">
                    {rev.body}
                  </p>
                </div>

                {/* Author Info */}
                <div className="mt-6 pt-4 border-t border-black/6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img 
                      src={rev.avatar} 
                      alt={rev.author} 
                      className="w-10 h-10 rounded-full object-cover border border-black/8 shadow-2xs" 
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-[#111111]">{rev.author}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#3bb273]" />
                      </div>
                      <span className="text-[11px] text-[#9a9a9a] block">
                        {rev.role} • {rev.handle}
                      </span>
                    </div>
                  </div>

                  {/* Like Button */}
                  <button
                    onClick={() => toggleReviewLike(rev.id)}
                    className={`flex items-center gap-1 text-[11px] px-3 py-1 rounded-full border transition cursor-pointer ${
                      isLiked 
                        ? 'pill-peach font-bold' 
                        : 'bg-white text-[#6f6f6f] border-black/8 hover:text-[#111111]'
                    }`}
                  >
                    <Heart className={`w-3 h-3 ${isLiked ? 'fill-[#f28c38] text-[#f28c38]' : ''}`} />
                    <span>{rev.likesCount + (isLiked ? 1 : 0)}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          07 — QUESTIONS, ANSWERED (TAFFY FAQ SECTION)
          ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="FAQ"
          titlePrimary="Questions,"
          titleSerifAccent="answered"
          description="Everything you need to know about our Scope Contracts, timelines, and deliverables."
        />

        <div className="space-y-3">
          {FAQ_ITEMS.map(faq => {
            const isOpen = openFaq === faq.id;
            return (
              <div 
                key={faq.id}
                className="taffy-card overflow-hidden transition-all !rounded-2xl"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 text-[#111111] hover:text-[#f28c38] transition font-semibold text-sm sm:text-base cursor-pointer"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#f28c38] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#888] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#6f6f6f] leading-relaxed border-t border-black/6 font-light">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          08 — CLOSING CTA SECTION (YOUR NEXT LAUNCH COULD BE THE ONE THEY STOP FOR)
          ========================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="taffy-card p-8 sm:p-14 text-center bg-gradient-to-b from-white via-[#faf8f4] to-[#f7f5ef] relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex justify-center">
              <Badge variant="peach">Get Started</Badge>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111111] tracking-tight leading-tight">
              Your next launch could be the one <br />
              <span className="taffy-serif-accent font-normal italic">
                they stop for.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#6f6f6f] font-light leading-relaxed">
              Analyze your brand channels and build your tailored sprint package. We'll sequence the exact deliverables you need to launch profitably.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                variant="dark"
                size="lg"
                onClick={() => setActiveTab('diagnostic')}
                icon={<ArrowRight className="w-4 h-4 text-[#f28c38]" />}
              >
                Analyze Business & Build My Package
              </Button>

              <Button
                variant="light"
                size="lg"
                onClick={() => setActiveTab('services')}
              >
                Explore All 19 Services
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
