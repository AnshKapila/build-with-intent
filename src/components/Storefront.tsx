import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SERVICES, STANDIN_REVIEWS, FAQ_ITEMS } from '../data/catalog';
import { 
  ArrowRight, Compass, ShieldCheck, Check, Sparkles, 
  ArrowUpRight, Star, Heart, ShoppingBag, CheckCircle2, 
  ChevronDown, ChevronUp, Clock, PackageCheck, Flame, Play
} from 'lucide-react';

export const Storefront: React.FC = () => {
  const { setActiveTab, setSelectedServiceForModal, addToCart, cart, setIsCartOpen, calculateTotal } = useApp();
  const [comparisonMode, setComparisonMode] = useState<'agency' | 'intent'>('intent');
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');
  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});

  const total = calculateTotal();

  const toggleReviewLike = (id: string) => {
    setLikedReviews(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const clientLogos = [
    { name: 'HALCYON', font: 'font-serif tracking-widest' },
    { name: 'BRAMBLE', font: 'font-sans font-bold tracking-wider' },
    { name: 'FORMA', font: 'font-sans font-black tracking-widest' },
    { name: 'JUNIPER & CO', font: 'font-serif italic tracking-wide' },
    { name: 'VELA STUDIO', font: 'font-sans font-semibold tracking-widest' },
    { name: 'ZENO', font: 'font-sans font-black tracking-widest' },
    { name: 'FURRYTAIL', font: 'font-sans font-bold tracking-tight' }
  ];

  const heroCards = [
    {
      handle: '@halcyonskin',
      views: '41M views',
      metric: '▶ 2.1M',
      tag: 'Live',
      rotation: '-rotate-12 hover:-rotate-6',
      img: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=400&q=80',
      category: 'Botanical Skincare'
    },
    {
      handle: '@bramblecoffee',
      views: '18.6M views',
      metric: 'Live',
      tag: 'Live',
      rotation: '-rotate-6 hover:-rotate-2',
      img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80',
      category: 'Single Origin Roast'
    },
    {
      handle: '@formafitness',
      views: '62M views',
      metric: '▶ 3.8M',
      tag: 'Featured',
      rotation: 'rotate-0 hover:scale-105',
      img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=400&q=80',
      category: 'Sculpt Activewear'
    },
    {
      handle: '@juniperandco',
      views: '3.1M views',
      metric: '▶ 980K',
      tag: 'Live',
      rotation: 'rotate-6 hover:rotate-2',
      img: 'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=400&q=80',
      category: 'Extrait De Parfum'
    },
    {
      handle: '@velastudio',
      views: '864K views',
      metric: '▶ 1.2M',
      tag: 'Live',
      rotation: 'rotate-12 hover:rotate-6',
      img: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=400&q=80',
      category: 'Ceramic Living'
    }
  ];

  return (
    <div className="space-y-32 pb-32">
      {/* =========================================================================
          01 — HERO SECTION (EXACT TAFFY LAYOUT)
          ========================================================================= */}
      <section className="relative pt-12 sm:pt-20 pb-16 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          
          {/* Eyebrow in Taffy Pill Style */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 bg-white border border-[rgba(17,17,17,0.08)] px-4 py-1.5 rounded-full text-xs shadow-sm">
              <span className="font-semibold text-[#111111]">D2C Brand Growth</span>
              <span className="text-[#ccc]">·</span>
              <span className="text-[#6f6f6f]">Shopify · 3D Packaging · Meta Reels · WhatsApp</span>
            </div>
          </div>

          {/* Main Headline */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl text-[#111111] tracking-tight leading-[1.08] font-sans font-bold">
              D2C brand architecture <br />
              that gets you <span className="text-[#f28c38]">seen & ordered</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#555555] max-w-2xl mx-auto leading-relaxed font-light">
              Intent is a productised D2C launch agency. We design, sequence and code high-converting storefronts, 3D packaging and creator ads, then report on every view, follower and sale.
            </p>

            {/* Rating pill + Reaction Bubble + Primary CTA Button */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* Rating Pill */}
              <div className="flex items-center gap-2 bg-white border border-[rgba(17,17,17,0.08)] px-4 py-2 rounded-full shadow-sm text-xs">
                <div className="flex -space-x-1.5 overflow-hidden">
                  <img className="inline-block h-5 w-5 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="Founder 1" />
                  <img className="inline-block h-5 w-5 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" alt="Founder 2" />
                  <img className="inline-block h-5 w-5 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=80&q=80" alt="Founder 3" />
                </div>
                <span className="font-medium text-[#111111]">4.9 from 140+ brands</span>
              </div>

              {/* Taffy Reaction Bubble */}
              <div className="flex items-center gap-2 bg-white border border-[rgba(17,17,17,0.08)] px-3.5 py-2 rounded-full shadow-sm text-xs">
                <span className="flex -space-x-1">
                  <span>👍</span>
                  <span>❤️</span>
                  <span>😂</span>
                  <span>🥰</span>
                  <span>😮</span>
                </span>
                <span className="text-[11px] font-semibold text-[#1e3a29]">+12.4K</span>
              </div>
            </div>

            {/* Primary Hero CTA Button */}
            <div className="mt-6 flex justify-center">
              <button
                onClick={() => setActiveTab('diagnostic')}
                className="taffy-btn-dark px-8 py-4 text-xs font-semibold uppercase tracking-wider flex items-center gap-2 shadow-[0px_10px_24px_rgba(0,0,0,0.18)]"
              >
                <span>Analyze & Build Package</span>
                <ArrowRight className="w-4 h-4 text-[#f28c38]" />
              </button>
            </div>
          </div>

          {/* =========================================================================
              TAFFY'S SIGNATURE 5-CARD HERO MEDIA FAN
              ========================================================================= */}
          <div className="mt-16 pt-4 max-w-5xl mx-auto relative select-none">
            <div className="flex items-center justify-center -space-x-4 sm:-space-x-8 overflow-x-auto sm:overflow-visible pb-6 px-4">
              {heroCards.map((card, idx) => (
                <div
                  key={idx}
                  className={`relative w-44 sm:w-56 shrink-0 aspect-[9/15] rounded-[24px] overflow-hidden bg-white border border-[rgba(17,17,17,0.09)] shadow-[0px_20px_40px_rgba(0,0,0,0.1)] transition-all duration-300 transform ${card.rotation}`}
                >
                  <img 
                    src={card.img} 
                    alt={card.handle} 
                    className="w-full h-full object-cover" 
                  />
                  
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>

                  {/* Top Pill on Card */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between text-[10px] font-bold text-white">
                    <span className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                      {card.metric}
                    </span>
                    <span className="bg-[#3bb273] text-white px-2 py-0.5 rounded-full uppercase text-[9px]">
                      {card.tag}
                    </span>
                  </div>

                  {/* Bottom Handle & Views on Card */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] uppercase text-[#f28c38] font-semibold block tracking-wider">
                      {card.category}
                    </span>
                    <div className="text-sm font-bold truncate mt-0.5">{card.handle}</div>
                    <div className="text-xs text-white/80 mt-0.5">{card.views}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-6">
              <button 
                onClick={() => setActiveTab('proof')}
                className="text-xs font-semibold text-[#111111] hover:text-[#f28c38] underline transition"
              >
                See the results →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          02 — LOGOS ROW (CLIENT BRANDS THAT STOPPED THE SCROLL)
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6">
          <p className="text-xs text-[#888888] uppercase tracking-widest font-semibold">
            Trusted by 140+ high-growth D2C founders & category leaders
          </p>
        </div>

        <div className="bg-white border border-[rgba(17,17,17,0.06)] rounded-3xl p-6 shadow-sm flex flex-wrap items-center justify-around gap-8 text-[#555555] opacity-75 grayscale hover:grayscale-0 transition-all">
          {clientLogos.map((logo, idx) => (
            <div key={idx} className={`text-base sm:text-lg ${logo.font} text-[#222222] select-none hover:text-[#f28c38] transition-colors cursor-default`}>
              {logo.name}
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          04 — RESULTS (GROWTH YOU CAN MEASURE, NOT JUST LIKES)
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase pill-mint px-3 py-1 rounded-full font-bold mb-3 inline-block">
            Growth
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#111111] tracking-tight">
            Growth you can measure, <br />
            <span className="text-[#f28c38]">not just likes</span>
          </h2>
          <p className="text-sm text-[#555555] mt-3 font-light leading-relaxed">
            Every number comes from a real client account and lands in your report each month.
          </p>
        </div>

        {/* 4 Large Result Metric Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="taffy-card p-6 text-center">
            <span className="block font-bold text-4xl sm:text-5xl text-[#111111]">2.4B</span>
            <span className="text-xs text-[#111111] font-bold uppercase mt-2 block">organic views</span>
            <span className="text-[11px] text-[#6f6f6f] mt-1 block">across client accounts in 2025</span>
          </div>

          <div className="taffy-card p-6 text-center">
            <span className="block font-bold text-4xl sm:text-5xl text-[#f28c38]">+140</span>
            <span className="text-xs text-[#111111] font-bold uppercase mt-2 block">brands launched</span>
            <span className="text-[11px] text-[#6f6f6f] mt-1 block">zero scope creep or disputes</span>
          </div>

          <div className="taffy-card p-6 text-center">
            <span className="block font-bold text-4xl sm:text-5xl text-[#1e3a29]">3.1×</span>
            <span className="text-xs text-[#111111] font-bold uppercase mt-2 block">average ROAS</span>
            <span className="text-[11px] text-[#6f6f6f] mt-1 block">on Meta Reels & paid creator ads</span>
          </div>

          <div className="taffy-card p-6 text-center">
            <span className="block font-bold text-4xl sm:text-5xl text-[#111111]">100%</span>
            <span className="text-xs text-[#111111] font-bold uppercase mt-2 block">Scope Contracts</span>
            <span className="text-[11px] text-[#6f6f6f] mt-1 block">locked in writing before starting</span>
          </div>
        </div>

        {/* Result Chips Strip (Taffy Result Chips) */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="pill-mint px-3.5 py-1.5 rounded-full font-semibold">+212K followers gained</span>
          <span className="pill-peach px-3.5 py-1.5 rounded-full font-semibold">3.1× ROAS on Reels</span>
          <span className="pill-blue px-3.5 py-1.5 rounded-full font-semibold">+38% sales from social</span>
          <span className="pill-lavender px-3.5 py-1.5 rounded-full font-semibold">Zero factory reprint errors</span>
          <span className="pill-amber px-3.5 py-1.5 rounded-full font-semibold">41M video views @halcyonskin</span>
        </div>
      </section>

      {/* =========================================================================
          05 — SERVICES BENTO GRID (EVERYTHING YOUR BRAND NEEDS, UNDER ONE ROOF)
          ========================================================================= */}
      <section id="services" className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs uppercase pill-peach px-3 py-1 rounded-full font-bold mb-3 inline-block">
              Services
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#111111] tracking-tight">
              Everything your brand needs, <br />
              <span className="text-[#f28c38]">under one roof</span>
            </h2>
            <p className="text-sm text-[#555555] max-w-xl mt-3 font-light leading-relaxed">
              Strategy, 3D packaging, storefront engineering, creator ads and retention from one team that answers for the numbers.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('services')}
            className="taffy-btn-light px-5 py-2.5 text-xs font-semibold self-start md:self-auto flex items-center gap-1.5"
          >
            <span>Explore all 9 services</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#f28c38]" />
          </button>
        </div>

        {/* Taffy Bento Grid for Services */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Bento Card 1: Large Featured Storefront (Col Span 2) */}
          <div className="taffy-card p-6 sm:p-8 md:col-span-2 flex flex-col justify-between taffy-card-hover bg-gradient-to-br from-white to-[#faf8f5]">
            <div>
              <div className="mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6f6f6f]">
                  Flagship Architecture
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#111111]">
                D2C E-Commerce Storefront
              </h3>
              <p className="text-xs sm:text-sm text-[#555555] mt-2 max-w-xl leading-relaxed font-light">
                Replaces leaky DM ordering with a high-speed Shopify storefront built to capture 1-click UPI impulse checkouts in under 3 clicks.
              </p>

              {/* Service Visual Preview / Deliverable Chips */}
              <div className="mt-6 flex flex-wrap gap-2 text-xs">
                <span className="bg-[#fafaf8] border border-[rgba(17,17,17,0.08)] px-3 py-1 rounded-full text-[#111111] font-medium">✓ 1-Click Mobile UPI Checkout</span>
                <span className="bg-[#fafaf8] border border-[rgba(17,17,17,0.08)] px-3 py-1 rounded-full text-[#111111] font-medium">✓ Sub-2s Mobile Speed Guarantee</span>
                <span className="bg-[#fafaf8] border border-[rgba(17,17,17,0.08)] px-3 py-1 rounded-full text-[#111111] font-medium">✓ In-Cart Upsell Drawer</span>
                <span className="bg-[#fafaf8] border border-[rgba(17,17,17,0.08)] px-3 py-1 rounded-full text-[#111111] font-medium">✓ Meta CAPI & GA4 Analytics</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[rgba(17,17,17,0.06)] flex items-center justify-between">
              <div>
                <span className="text-xs text-[#888888] block">Scope Contract Price:</span>
                <span className="text-base font-bold text-[#111111]">₹45,000 – ₹65,000</span>
              </div>

              <button
                onClick={() => {
                  const s = SERVICES.find(srv => srv.id === 'srv-shopify-web');
                  if (s) {
                    addToCart(s);
                    setIsCartOpen(true);
                  }
                }}
                className="taffy-btn-dark px-5 py-2.5 text-xs font-semibold flex items-center gap-1.5"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#f28c38]" />
                <span>Add to Bag</span>
              </button>
            </div>
          </div>

          {/* Bento Card 2: High-Hook UGC Ad Reels (Chat App Message Component Design) */}
          <div className="taffy-card p-6 flex flex-col justify-between taffy-card-hover bg-[#ffffff]">
            <div>
              {/* Chat App Header Bar (like WhatsApp / Instagram DM) */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[rgba(17,17,17,0.06)]">
                <div className="flex items-center gap-2.5">
                  <div className="relative">
                    <img 
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" 
                      alt="Creative Strategist" 
                      className="w-8 h-8 rounded-full object-cover ring-1 ring-[rgba(17,17,17,0.1)]" 
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#3bb273] rounded-full ring-2 ring-white"></span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#111111] leading-tight">Ananya (Creative Lead)</div>
                    <div className="text-[10px] text-[#6f6f6f] flex items-center gap-1">
                      <span>Intent Creative DM</span> · <span className="text-[#3bb273] font-medium">Active now</span>
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-semibold bg-[#faf8f5] border border-[rgba(17,17,17,0.07)] px-2.5 py-0.5 rounded-full text-[#555555]">
                  Meta Ad DM
                </span>
              </div>

              {/* Chat Message Bubble UI */}
              <div className="space-y-2.5 mb-4">
                {/* Incoming Message Bubble */}
                <div className="relative bg-[#f5f4ef] border border-[rgba(17,17,17,0.06)] rounded-2xl rounded-tl-xs p-3 text-xs shadow-xs">
                  <p className="text-[#111111] leading-relaxed">
                    Hey team! Just wrapped the 0–3s hook tests on Meta for <span className="font-semibold text-[#111111]">@halcyonskin</span>. Hook 1 crushed it with a 4.8% CTR — here’s the winning cut 👇
                  </p>

                  {/* Embedded Ad Video Thumbnail inside the message bubble */}
                  <div className="mt-2.5 relative rounded-xl overflow-hidden aspect-[16/10] bg-black/5 border border-black/5 group cursor-pointer">
                    <img 
                      src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=500&q=80" 
                      alt="Hook video preview" 
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-white/95 text-[#111111] flex items-center justify-center shadow-md group-hover:scale-110 transition">
                        <span className="text-xs font-bold pl-0.5">▶</span>
                      </div>
                    </div>
                    <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-white text-[10px]">
                      <span className="font-medium bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded-full">Hook A · Macro Pour</span>
                      <span className="bg-[#3bb273] text-white px-2 py-0.5 rounded-full font-bold">4.8% CTR</span>
                    </div>
                  </div>

                  {/* Timestamp and Delivery Checkmarks */}
                  <div className="flex items-center justify-end gap-1 mt-2 text-[10px] text-[#888888]">
                    <span>11:42 AM</span>
                    <span className="text-[#3b82f6] font-bold">✓✓</span>
                  </div>

                  {/* Reaction badge on bubble */}
                  <div className="absolute -bottom-2 -right-1 bg-white border border-[rgba(17,17,17,0.08)] rounded-full px-1.5 py-0.5 shadow-xs flex items-center gap-0.5 text-[10px]">
                    <span>❤️</span>
                    <span className="font-bold text-[#111111] text-[9px]">1</span>
                  </div>
                </div>

                {/* Outgoing Founder Message Bubble */}
                <div className="bg-[#111111] text-white rounded-2xl rounded-tr-xs p-2.5 text-xs ml-auto max-w-[90%] shadow-xs">
                  <p className="leading-snug">
                    Insane CTR. That cuts our acquisition cost by 34%! Let's scale budget on Hook A today 🚀
                  </p>
                  <div className="flex items-center justify-end gap-1 mt-1 text-[9px] text-white/60">
                    <span>11:43 AM</span>
                    <span className="text-[#3b82f6] font-bold">✓✓</span>
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-[#111111]">High-Hook UGC Ad Reels</h3>
              <p className="text-xs text-[#555555] mt-1 font-light leading-relaxed">
                Scripted 9:16 vertical reels built specifically to stop the scroll, lower customer acquisition cost on Meta, and prove winning creative before scaling budget.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[rgba(17,17,17,0.06)] flex items-center justify-between">
              <span className="text-sm font-bold text-[#f28c38]">₹25,000 – ₹40,000</span>
              <button
                onClick={() => {
                  const s = SERVICES.find(srv => srv.id === 'srv-video-ads');
                  if (s) {
                    addToCart(s);
                    setIsCartOpen(true);
                  }
                }}
                className="taffy-btn-dark px-4 py-2 text-xs font-semibold"
              >
                + Add to Bag
              </button>
            </div>
          </div>

          {/* Bento Card 3: 3D Packaging & Label Dieline System */}
          <div className="taffy-card p-6 flex flex-col justify-between taffy-card-hover">
            <div>
              <div className="mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6f6f6f]">
                  Packaging & Print
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#111111]">Packaging & 3D Texture Lab</h3>
              <p className="text-xs text-[#555555] mt-2 leading-relaxed font-light">
                Print-ready CMYK carton dielines, bottle wraps, spot UV foil layer masks, and photorealistic AI bottle flatlays.
              </p>

              <div className="mt-4 space-y-1.5 text-xs text-[#333333]">
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#3bb273]" /> Outer monocarton dielines</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#3bb273]" /> Bottle & jar container wraps</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#3bb273]" /> Spot UV & metallic foil layers</div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[rgba(17,17,17,0.06)] flex items-center justify-between">
              <span className="text-sm font-bold text-[#111111]">₹28,000 – ₹42,000</span>
              <button
                onClick={() => {
                  const s = SERVICES.find(srv => srv.id === 'srv-packaging');
                  if (s) {
                    addToCart(s);
                    setIsCartOpen(true);
                  }
                }}
                className="taffy-btn-dark px-4 py-2 text-xs font-semibold"
              >
                + Add to Bag
              </button>
            </div>
          </div>

          {/* Bento Card 4: WhatsApp Retention & COD Recovery */}
          <div className="taffy-card p-6 flex flex-col justify-between taffy-card-hover">
            <div>
              <div className="mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6f6f6f]">
                  Retention Systems
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#111111]">WhatsApp Retention Engine</h3>
              <p className="text-xs text-[#555555] mt-2 leading-relaxed font-light">
                Automate order verification, COD RTO courier reduction, and abandoned cart recovery where Indians actually chat.
              </p>

              <div className="mt-4 p-3 bg-[#fafaf8] border border-[rgba(17,17,17,0.06)] rounded-xl text-xs text-[#1e3a29]">
                ✓ Recovered ₹1.8L dropped carts in month one for @zenoathleisure
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[rgba(17,17,17,0.06)] flex items-center justify-between">
              <span className="text-sm font-bold text-[#f28c38]">₹15,000 – ₹24,000</span>
              <button
                onClick={() => {
                  const s = SERVICES.find(srv => srv.id === 'srv-whatsapp-ret');
                  if (s) {
                    addToCart(s);
                    setIsCartOpen(true);
                  }
                }}
                className="taffy-btn-dark px-4 py-2 text-xs font-semibold"
              >
                + Add to Bag
              </button>
            </div>
          </div>

          {/* Bento Card 5: Brand Pivot & Vector Mark Sprint */}
          <div className="taffy-card p-6 flex flex-col justify-between taffy-card-hover">
            <div>
              <div className="mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6f6f6f]">
                  Visual Identity
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#111111]">Identity Sprint & Vector Tokens</h3>
              <p className="text-xs text-[#555555] mt-2 leading-relaxed font-light">
                Clean, production-ready vector wordmarks, favicon assets, and color token bible locked for print and digital.
              </p>

              <div className="mt-4 space-y-1.5 text-xs text-[#333333]">
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#3bb273]" /> Primary mark, submark, favicon</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#3bb273]" /> Clean vector master files (.SVG, .PDF)</div>
                <div className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#3bb273]" /> Full HEX, RGB & CMYK specifications</div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[rgba(17,17,17,0.06)] flex items-center justify-between">
              <span className="text-sm font-bold text-[#111111]">₹22,000 – ₹32,000</span>
              <button
                onClick={() => {
                  const s = SERVICES.find(srv => srv.id === 'srv-logo-quick');
                  if (s) {
                    addToCart(s);
                    setIsCartOpen(true);
                  }
                }}
                className="taffy-btn-dark px-4 py-2 text-xs font-semibold"
              >
                + Add to Bag
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          WHY BRANDS SWITCH TO INTENT (TAFFY SWITCH MATRIX)
          ========================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="text-xs uppercase text-[#f28c38] tracking-widest font-semibold block mb-1">
            ✦ Comparison
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#111111] tracking-tight">
            Why brands switch <br />
            <span className="text-[#f28c38]">to Intent</span>
          </h2>
        </div>

        {/* Switcher Toggle in Taffy Light Mode */}
        <div className="flex justify-center mb-6">
          <div className="bg-white border border-[rgba(17,17,17,0.08)] p-1 rounded-full inline-flex shadow-sm">
            <button
              onClick={() => setComparisonMode('agency')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition ${
                comparisonMode === 'agency' 
                  ? 'pill-pink shadow-sm font-bold' 
                  : 'text-[#6f6f6f] hover:text-[#111111]'
              }`}
            >
              The Traditional Agency Trap
            </button>
            <button
              onClick={() => setComparisonMode('intent')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition ${
                comparisonMode === 'intent' 
                  ? 'pill-mint shadow-sm font-bold' 
                  : 'text-[#6f6f6f] hover:text-[#111111]'
              }`}
            >
              The Build with Intent Way
            </button>
          </div>
        </div>

        {/* Comparison Content in Taffy Light Cards */}
        <div className="taffy-card p-6 sm:p-8">
          {comparisonMode === 'agency' ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-[#fde7ea] border border-[#f8ccd3] rounded-2xl">
                <span className="text-[#c92a2a] font-bold text-base leading-none">✕</span>
                <div>
                  <h4 className="text-sm font-semibold text-[#111111]">Vague proposals that change after 3 weeks</h4>
                  <p className="text-xs text-[#555555] mt-0.5">Agencies pitch loose deliverables, then hit you with unexpected invoices for "out of scope" adjustments.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-[#fde7ea] border border-[#f8ccd3] rounded-2xl">
                <span className="text-[#c92a2a] font-bold text-base leading-none">✕</span>
                <div>
                  <h4 className="text-sm font-semibold text-[#111111]">Scope Inversion: Buying in the wrong order</h4>
                  <p className="text-xs text-[#555555] mt-0.5">Printing bottle packaging before brand fonts exist, or coding Shopify themes before shooting photos.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-[#fde7ea] border border-[#f8ccd3] rounded-2xl">
                <span className="text-[#c92a2a] font-bold text-base leading-none">✕</span>
                <div>
                  <h4 className="text-sm font-semibold text-[#111111]">The "Where are we on this?" Communication Void</h4>
                  <p className="text-xs text-[#555555] mt-0.5">Founders waste hours chasing WhatsApp messages and email threads just to find out whose move it is.</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-[#cfe8da] border border-[#b8dcce] rounded-2xl">
                <span className="text-[#1e3a29] font-bold text-base leading-none">✓</span>
                <div>
                  <h4 className="text-sm font-semibold text-[#111111]">The Scope Contract on every single service</h4>
                  <p className="text-xs text-[#2b4c38] mt-0.5">What is explicitly included and excluded is written upfront before you spend a single rupee.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-[#cfe8da] border border-[#b8dcce] rounded-2xl">
                <span className="text-[#1e3a29] font-bold text-base leading-none">✓</span>
                <div>
                  <h4 className="text-sm font-semibold text-[#111111]">Strict Dependency-Sequenced Launch Roadmap</h4>
                  <p className="text-xs text-[#2b4c38] mt-0.5">Phase 1 (Brand & Packaging) ➔ Phase 2 (Commerce Engine) ➔ Phase 3 (Scale Velocity). Zero wasted rework.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-[#cfe8da] border border-[#b8dcce] rounded-2xl">
                <span className="text-[#1e3a29] font-bold text-base leading-none">✓</span>
                <div>
                  <h4 className="text-sm font-semibold text-[#111111]">The "Your Move / Our Move" Client Operations Hub</h4>
                  <p className="text-xs text-[#2b4c38] mt-0.5">A live status bar showing exactly what we need from you, with 1-click deliverable sign-offs on mobile.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          BRANDS THAT STOPPED THE SCROLL (TAFFY REVIEW CARDS)
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase pill-pink px-3 py-1 rounded-full font-bold mb-3 inline-block">
            Reviews
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#111111] tracking-tight">
            Brands that stopped <br />
            <span className="text-[#f28c38]">the scroll</span>
          </h2>
          <p className="text-sm text-[#555555] mt-3 font-light leading-relaxed">
            Real founders who scaled without bloated agency retainers.
          </p>
        </div>

        {/* Review Cards Grid in Taffy Light Mode */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STANDIN_REVIEWS.map(rev => {
            const isLiked = likedReviews[rev.id];
            
            const metricPillClass = {
              sage: 'pill-mint',
              amber: 'pill-amber',
              blue: 'pill-blue',
              pink: 'pill-pink',
              peach: 'pill-peach'
            }[rev.metricColor];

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
                    <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-semibold ${metricPillClass}`}>
                      {rev.metricBadge}
                    </span>
                  </div>

                  {/* Headline & Body */}
                  <h4 className="font-bold text-[#111111] text-sm leading-snug">
                    "{rev.headline}"
                  </h4>
                  <p className="text-xs text-[#555555] mt-2.5 leading-relaxed font-light">
                    {rev.body}
                  </p>
                </div>

                {/* Author Info */}
                <div className="mt-6 pt-4 border-t border-[rgba(17,17,17,0.06)] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img 
                      src={rev.avatar} 
                      alt={rev.author} 
                      className="w-10 h-10 rounded-full object-cover border border-[#eae8e4] shadow-sm" 
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-[#111111]">{rev.author}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#3bb273]" />
                      </div>
                      <span className="text-[11px] text-[#6f6f6f] block">
                        {rev.role} • {rev.handle}
                      </span>
                    </div>
                  </div>

                  {/* Like Button */}
                  <button
                    onClick={() => toggleReviewLike(rev.id)}
                    className={`flex items-center gap-1 text-[11px] px-3 py-1 rounded-full border transition ${
                      isLiked 
                        ? 'pill-peach font-bold' 
                        : 'bg-[#fafaf8] text-[#6f6f6f] border-[rgba(17,17,17,0.08)] hover:text-[#111111]'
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
          QUESTIONS, ANSWERED (TAFFY FAQ SECTION)
          ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="text-xs uppercase pill-blue px-3 py-1 rounded-full font-bold mb-3 inline-block">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-[#111111] tracking-tight">
            Questions, <span className="text-[#f28c38]">answered</span>
          </h2>
        </div>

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
                  className="w-full text-left p-5 flex items-center justify-between gap-4 text-[#111111] hover:text-[#f28c38] transition font-semibold text-sm sm:text-base"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#f28c38] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#888] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#555555] leading-relaxed border-t border-[rgba(17,17,17,0.06)] font-light">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          13 — CLOSING CTA SECTION (YOUR NEXT LAUNCH COULD BE THE ONE THEY STOP FOR)
          ========================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="taffy-card p-8 sm:p-14 text-center bg-gradient-to-b from-white via-[#faf8f4] to-[#f7f5ef] relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-6">
            <span className="text-xs uppercase pill-peach px-3.5 py-1 rounded-full font-bold inline-block">
              Get Started
            </span>

            <h2 className="text-3xl sm:text-5xl font-bold text-[#111111] tracking-tight leading-tight">
              Your next launch could be the one <br />
              <span className="text-[#f28c38]">they stop for.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#555555] font-light leading-relaxed">
              Book a free 20-minute strategy call. We’ll audit your current sales channel friction and sequence the exact roadmap you need to scale profitably.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => setActiveTab('diagnostic')}
                className="w-full sm:w-auto taffy-btn-dark px-8 py-4 text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2"
              >
                <span>Analyze & Build Package</span>
                <ArrowRight className="w-4 h-4 text-[#f28c38]" />
              </button>

              <button
                onClick={() => setActiveTab('services')}
                className="w-full sm:w-auto taffy-btn-light px-6 py-4 text-xs uppercase tracking-wider font-semibold"
              >
                <span>Explore All Services</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
