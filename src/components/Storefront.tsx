import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SERVICES, STANDIN_REVIEWS, THE_GLOW_ROUTINE, FAQ_ITEMS, CustomerReview, ServiceProduct } from '../data/catalog';
import { 
  ArrowRight, Compass, ShieldCheck, Check, Sparkles, SlidersHorizontal, 
  Eye, ExternalLink, ArrowUpRight, Zap, RefreshCw, Star, Heart, ThumbsUp, 
  ShoppingBag, CheckCircle2, ChevronDown, ChevronUp, Lock, Clock, PackageCheck, Flame, MessageSquare
} from 'lucide-react';

export const Storefront: React.FC = () => {
  const { setActiveTab, setSelectedServiceForModal, addToCart, cart, setIsCartOpen, calculateTotal } = useApp();
  const [selectedNeed, setSelectedNeed] = useState<string>('all');
  const [comparisonMode, setComparisonMode] = useState<'agency' | 'intent'>('intent');
  const [reviewFilter, setReviewFilter] = useState<string>('all');
  const [openFaq, setOpenFaq] = useState<string | null>('faq-1');
  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});
  const [bundleAdded, setBundleAdded] = useState(false);

  const total = calculateTotal();

  // Filter services by need
  const filteredServices = selectedNeed === 'all'
    ? SERVICES
    : SERVICES.filter(s => s.categoryNeed === selectedNeed || s.category === selectedNeed);

  // Filter reviews
  const filteredReviews = reviewFilter === 'all'
    ? STANDIN_REVIEWS
    : STANDIN_REVIEWS.filter(r => r.verifiedService.toLowerCase().includes(reviewFilter.toLowerCase()));

  const handleAddBundle = () => {
    // Add all 3 bundle items to cart
    THE_GLOW_ROUTINE.steps.forEach(step => {
      const srv = SERVICES.find(s => s.id === step.serviceId);
      if (srv && !cart.some(item => item.service.id === srv.id)) {
        addToCart(srv);
      }
    });
    setBundleAdded(true);
    setTimeout(() => setBundleAdded(false), 3000);
  };

  const toggleReviewLike = (id: string) => {
    setLikedReviews(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-28 pb-32">
      {/* =========================================================================
          HERO SECTION (TAFFY LIGHT MODE + DEWLY E-COMMERCE HYBRID)
          ========================================================================= */}
      <section className="relative pt-12 sm:pt-20 pb-16 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          
          {/* Top Floating Badge Row */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6 text-center">
            <span className="inline-flex items-center gap-2 bg-white border border-[rgba(17,17,17,0.08)] px-4 py-1.5 rounded-full text-xs text-[#111111] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#f28c38] animate-pulse"></span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#111111] font-semibold">D2C Launch Architecture</span>
              <span className="text-[#ccc]">•</span>
              <span className="text-[#6f6f6f]">Zero Scope Creep</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full pill-mint text-xs font-mono font-medium">
              ★ 4.9 from 140+ D2C Brands
            </span>
          </div>

          {/* Main Headline with Taffy Instrument Serif Italic Accent (Light Theme) */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="font-serif italic text-4xl sm:text-6xl lg:text-7xl text-[#111111] tracking-tight leading-[1.08]">
              D2C brand architecture <br />
              <span className="not-italic text-[#111111] font-sans font-bold tracking-tight">that gets you seen <span className="text-[#f28c38] font-serif italic font-normal">& ordered.</span></span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#555555] max-w-2xl mx-auto leading-relaxed font-sans font-normal">
              We don’t sell bloated hours or vague proposals. We build high-converting Shopify storefronts, 3D packaging, and WhatsApp engines with <span className="text-[#111111] font-semibold">locked Scope Contracts</span> and 14-day turnarounds.
            </p>

            {/* CTAs in Taffy Pill Style */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => setActiveTab('diagnostic')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 taffy-btn-dark px-7 py-3.5 text-xs tracking-wider uppercase"
              >
                <Compass className="w-4 h-4 text-[#f28c38]" />
                <span>Build Launch Roadmap (2 Mins)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('shop-catalog');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto flex items-center justify-center gap-2 taffy-btn-light px-6 py-3.5 text-xs tracking-wider uppercase"
              >
                <ShoppingBag className="w-4 h-4 text-[#f28c38]" />
                <span>Shop 9 Services</span>
              </button>
            </div>
          </div>

          {/* Taffy Light Mode Social Reaction & Verified Metrics Card */}
          <div className="mt-12 max-w-3xl mx-auto taffy-card p-5 relative">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* Client Live Pill */}
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full overflow-hidden border border-[#eae8e4] shadow-sm">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" alt="Halcyon founder" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#111111]">@halcyonskin</span>
                    <span className="text-[10px] font-mono pill-mint px-2 py-0.5 rounded-full font-semibold">Live Store</span>
                  </div>
                  <span className="text-[11px] text-[#6f6f6f] font-mono">+3.8× Mobile Conv • ₹28L GMV</span>
                </div>
              </div>

              {/* Taffy Reaction Pill */}
              <div className="flex items-center gap-2 bg-[#fafaf8] border border-[rgba(17,17,17,0.06)] px-3.5 py-1.5 rounded-full text-xs shadow-sm">
                <span className="flex -space-x-1">
                  <span>👍</span>
                  <span>❤️</span>
                  <span>🔥</span>
                  <span>🥰</span>
                </span>
                <span className="text-[11px] font-mono text-[#1e3a29] font-semibold">+14.8k orders</span>
              </div>

              {/* Turnaround Guarantee Pill */}
              <div className="flex items-center gap-2 text-xs font-mono text-[#111111] font-semibold">
                <PackageCheck className="w-4 h-4 text-[#f28c38]" />
                <span>14-Day Delivery Sprints</span>
              </div>
            </div>
          </div>

          {/* Taffy KPI Numbers Strip on Light Canvas */}
          <div className="mt-14 pt-8 border-t border-[rgba(17,17,17,0.08)] grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div>
              <span className="block font-serif italic text-3xl sm:text-4xl text-[#111111]">100%</span>
              <span className="text-[11px] text-[#6f6f6f] uppercase font-mono tracking-wider mt-1 block font-medium">Locked Scope Contracts</span>
            </div>
            <div>
              <span className="block font-serif italic text-3xl sm:text-4xl text-[#f28c38]">3-Phase</span>
              <span className="text-[11px] text-[#6f6f6f] uppercase font-mono tracking-wider mt-1 block font-medium">Dependency Sequence</span>
            </div>
            <div>
              <span className="block font-serif italic text-3xl sm:text-4xl text-[#1e3a29]">₹48Cr+</span>
              <span className="text-[11px] text-[#6f6f6f] uppercase font-mono tracking-wider mt-1 block font-medium">Client Revenue Generated</span>
            </div>
            <div>
              <span className="block font-serif italic text-3xl sm:text-4xl text-[#111111]">0%</span>
              <span className="text-[11px] text-[#6f6f6f] uppercase font-mono tracking-wider mt-1 block font-medium">Hidden Invoicing Surprises</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION: THE CURATED 3-STEP ROUTINE / BUNDLE (DEWLY "GLOW ROUTINE" IN TAFFY)
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="taffy-card p-6 sm:p-10 relative overflow-hidden bg-gradient-to-br from-white via-[#fcfbf9] to-[#f9f8f5]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 pill-peach px-3 py-1 rounded-full text-xs font-mono font-semibold mb-3">
                <Flame className="w-3.5 h-3.5 text-[#f28c38]" />
                {THE_GLOW_ROUTINE.savings}
              </div>

              <h2 className="text-3xl sm:text-4xl font-serif italic text-[#111111] tracking-tight">
                {THE_GLOW_ROUTINE.title}
              </h2>
              <p className="text-sm text-[#555555] max-w-xl mt-2 leading-relaxed font-light">
                {THE_GLOW_ROUTINE.subtitle}
              </p>
            </div>

            {/* Price & Quick Add Button */}
            <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 shrink-0">
              <div className="text-left lg:text-right">
                <span className="line-through text-xs font-mono text-[#999999] block">
                  ₹{THE_GLOW_ROUTINE.totalRegularPrice.toLocaleString()} regular
                </span>
                <span className="text-2xl sm:text-3xl font-bold font-mono text-[#111111]">
                  ₹{THE_GLOW_ROUTINE.bundlePrice.toLocaleString()}
                </span>
                <span className="text-[11px] font-mono text-[#1e3a29] block font-semibold">All 3 Services Included</span>
              </div>

              <button
                onClick={handleAddBundle}
                className="w-full sm:w-auto taffy-btn-dark text-xs uppercase tracking-wider px-6 py-3.5 flex items-center justify-center gap-2"
              >
                {bundleAdded ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#3bb273]" />
                    <span>Bundle Added to Bag!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#f28c38]" />
                    <span>Add Complete Routine to Bag</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 3 Steps Visual Breakdown */}
          <div className="mt-8 pt-8 border-t border-[rgba(17,17,17,0.06)] grid md:grid-cols-3 gap-5 relative z-10">
            {THE_GLOW_ROUTINE.steps.map(step => (
              <div key={step.step} className="bg-[#fafaf8] border border-[rgba(17,17,17,0.06)] p-5 rounded-2xl relative shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono pill-peach px-2.5 py-0.5 rounded-full font-bold">
                    Step {step.step}
                  </span>
                  <span className="text-[11px] font-mono text-[#6f6f6f] flex items-center gap-1 font-medium">
                    <Clock className="w-3 h-3 text-[#f28c38]" />
                    {step.turnaround}
                  </span>
                </div>
                <h3 className="font-bold text-[#111111] text-base">{step.title}</h3>
                <p className="text-xs text-[#555555] mt-1.5 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION: SHOP BY BRAND NEED / CATEGORY FILTER (DEWLY IN TAFFY LIGHT)
          ========================================================================= */}
      <section id="shop-catalog" className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase text-[#f28c38] tracking-widest font-semibold mb-1">
              <span>✦</span>
              <span>Shop By Growth Challenge</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif italic text-[#111111]">
              What is bugging your brand right now?
            </h2>
          </div>

          {/* Dewly-Style Need Filter Pills in Taffy Light Mode */}
          <div className="flex flex-wrap gap-1.5 bg-white border border-[rgba(17,17,17,0.08)] p-1.5 rounded-full shadow-sm self-start md:self-auto">
            {[
              { id: 'all', label: 'All Services (9)' },
              { id: 'zero-to-one', label: '⚡ Zero-to-One Launch' },
              { id: 'conversion', label: '📈 Conversion & Checkout' },
              { id: 'retention', label: '🔁 WhatsApp Retention' },
              { id: 'creative', label: '🎬 Creative & Reels' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedNeed(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedNeed === tab.id
                    ? 'bg-[#111111] text-white font-semibold shadow-sm'
                    : 'text-[#6f6f6f] hover:text-[#111111]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* E-Commerce Product Cards Grid (Taffy Pure White Cards) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map(service => {
            const inCart = cart.some(item => item.service.id === service.id);

            // Taffy pastel pill mapping
            const pillClass = {
              amber: 'pill-amber',
              sage: 'pill-mint',
              pink: 'pill-pink',
              blue: 'pill-blue',
              peach: 'pill-peach'
            }[service.badgeColor || 'amber'];

            return (
              <div 
                key={service.id}
                className="taffy-card p-6 flex flex-col justify-between taffy-card-hover group relative overflow-hidden"
              >
                <div>
                  {/* Top Product Meta: Badge & Rating */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-[11px] font-mono uppercase px-2.5 py-0.5 rounded-full font-semibold ${pillClass}`}>
                      {service.badge || service.category}
                    </span>

                    <div className="flex items-center gap-1 text-[11px] font-mono text-[#111111]">
                      <Star className="w-3.5 h-3.5 text-[#f28c38] fill-[#f28c38]" />
                      <span className="font-bold">{service.rating}</span>
                      <span className="text-[#888]">({service.reviewsCount})</span>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-bold text-[#111111] group-hover:text-[#f28c38] transition-colors leading-snug">
                    {service.name}
                  </h3>

                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-mono font-bold text-[#111111]">{service.priceRange}</span>
                    <span className="text-[#ccc]">•</span>
                    <span className="text-[11px] font-mono text-[#6f6f6f] flex items-center gap-1 font-medium">
                      <Clock className="w-3 h-3 text-[#f28c38]" />
                      {service.turnaround}
                    </span>
                  </div>

                  <p className="text-xs text-[#555555] mt-3 line-clamp-2 leading-relaxed font-light">
                    {service.tagline}
                  </p>

                  {/* Deliverables Checklist (3 bullets) */}
                  <div className="mt-4 pt-3.5 border-t border-[rgba(17,17,17,0.06)] space-y-2">
                    {service.included.slice(0, 3).map((inc, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#333333]">
                        <Check className="w-3.5 h-3.5 text-[#3bb273] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card E-Commerce Actions (Taffy Buttons) */}
                <div className="mt-6 pt-4 border-t border-[rgba(17,17,17,0.06)] flex items-center gap-2.5">
                  <button
                    onClick={() => setSelectedServiceForModal(service)}
                    className="flex-1 taffy-btn-light text-xs font-semibold py-2.5 text-center"
                  >
                    View Scope
                  </button>

                  <button
                    onClick={() => {
                      addToCart(service);
                      setIsCartOpen(true);
                    }}
                    className={`px-4 py-2.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                      inCart 
                        ? 'pill-mint font-bold' 
                        : 'taffy-btn-dark'
                    }`}
                  >
                    {inCart ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5 text-[#f28c38]" />
                        <span>Add</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          SECTION: STANDIN & PLACEHOLDER REVIEWS (TAFFY LIGHT CARDS)
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase text-[#1e3a29] tracking-widest font-semibold mb-1">
              <span>✦</span>
              <span>Verified Founder Stories</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif italic text-[#111111]">
              Growth you can measure, <span className="text-[#f28c38]">not just likes.</span>
            </h2>
            <p className="text-xs text-[#6f6f6f] font-mono mt-1 font-medium">
              Stand-in proof from 140+ D2C brand launches across India & global markets.
            </p>
          </div>

          {/* Review Filter Pills */}
          <div className="flex flex-wrap gap-1.5 bg-white border border-[rgba(17,17,17,0.08)] p-1.5 rounded-full shadow-sm self-start md:self-auto">
            {['all', 'Storefront', 'Packaging', 'Reels', 'Retention'].map(filter => (
              <button
                key={filter}
                onClick={() => setReviewFilter(filter)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                  reviewFilter === filter 
                    ? 'bg-[#111111] text-white font-semibold' 
                    : 'text-[#6f6f6f] hover:text-[#111111]'
                }`}
              >
                {filter === 'all' ? 'All Reviews (6)' : filter}
              </button>
            ))}
          </div>
        </div>

        {/* Review Cards Grid in Taffy Light Mode */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map(rev => {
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
                    <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full font-semibold ${metricPillClass}`}>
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
                      <span className="text-[11px] text-[#6f6f6f] font-mono block">
                        {rev.role} • {rev.handle}
                      </span>
                    </div>
                  </div>

                  {/* Like Button */}
                  <button
                    onClick={() => toggleReviewLike(rev.id)}
                    className={`flex items-center gap-1 text-[11px] font-mono px-3 py-1 rounded-full border transition ${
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
          SECTION: TRADITIONAL AGENCY VS. INTENT (STRUCTURAL SHIFT)
          ========================================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="text-xs font-mono uppercase text-[#f28c38] tracking-widest font-semibold block mb-1">
            ✦ The Structural Shift
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif italic text-[#111111]">
            Why D2C Brands Fail With Traditional Agencies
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

        {/* Comparison Content */}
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
          SECTION: INTERACTIVE FAQ ACCORDION (TAFFY LIGHT CARDS)
          ========================================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="text-xs font-mono uppercase text-[#f28c38] tracking-widest font-semibold block mb-1">
            ✦ Got Questions?
          </span>
          <h2 className="text-3xl font-serif italic text-[#111111]">Frequently Asked Questions</h2>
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
          BOTTOM STICKY E-COMMERCE CART BAR (TAFFY LIGHT FLOATING PILL)
          ========================================================================= */}
      {cart.length > 0 && (
        <div className="fixed bottom-6 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
          <div className="pointer-events-auto bg-[#111111] text-white rounded-full px-5 py-3 shadow-[0px_16px_36px_rgba(0,0,0,0.25)] flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="bg-[#f28c38] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center font-mono">
                {cart.length}
              </span>
              <span className="text-xs font-medium text-[#f5f5f5]">
                {cart.length === 1 ? '1 service in Roadmap' : `${cart.length} services in Roadmap`}
              </span>
            </div>

            <div className="h-4 w-px bg-[#333]"></div>

            <div className="font-mono text-xs font-bold text-[#b5d49a]">
              ₹{(total.min / 1000).toFixed(0)}k–{(total.max / 1000).toFixed(0)}k
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="bg-[#f28c38] hover:bg-[#ff9a47] text-white text-xs font-semibold px-4 py-1.5 rounded-full transition flex items-center gap-1.5 shadow-md shadow-[#f28c38]/20"
            >
              <span>Review Bag</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
