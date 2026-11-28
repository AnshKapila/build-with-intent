import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SERVICES } from '../data/catalog';
import type { ServiceProduct } from '../data/catalog';
import { 
  Check, Clock, Plus, Star, ShoppingBag, 
  HelpCircle, ArrowRight, Sparkles, X, 
  CheckCircle2, Filter, Layers, Zap
} from 'lucide-react';

export const ServicesCatalog: React.FC = () => {
  const { setSelectedServiceForModal, addToCart, cart, setIsCartOpen, setActiveTab } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'web' | 'creative' | 'growth' | 'addon'>('all');
  const [helpService, setHelpService] = useState<ServiceProduct | null>(null);

  // Filter services by category
  const filteredServices = selectedCategory === 'all' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === selectedCategory);

  const categoryCounts = {
    all: SERVICES.length,
    web: SERVICES.filter(s => s.category === 'web').length,
    creative: SERVICES.filter(s => s.category === 'creative').length,
    growth: SERVICES.filter(s => s.category === 'growth').length,
    addon: SERVICES.filter(s => s.category === 'addon').length,
  };

  // Helper for circular progress usability score
  const renderUsabilityCircle = (score: number, label: string) => {
    const radius = 18;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;
    const strokeColor = score >= 95 ? '#3bb273' : score >= 90 ? '#f28c38' : '#3b82f6';

    return (
      <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md border border-[rgba(17,17,17,0.08)] px-2.5 py-1.5 rounded-2xl shadow-xs">
        <div className="relative w-9 h-9 flex items-center justify-center shrink-0">
          <svg className="w-9 h-9 transform -rotate-90">
            <circle
              cx="18"
              cy="18"
              r={radius}
              stroke="rgba(17, 17, 17, 0.08)"
              strokeWidth="3"
              fill="transparent"
            />
            <circle
              cx="18"
              cy="18"
              r={radius}
              stroke={strokeColor}
              strokeWidth="3.2"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>
          <span className="absolute text-[10px] font-bold text-[#111111]">
            {score}%
          </span>
        </div>
        <div className="leading-tight text-left">
          <span className="text-[10px] font-bold text-[#111111] block uppercase tracking-tight">
            {score}%
          </span>
          <span className="text-[9px] text-[#6f6f6f] block font-medium whitespace-nowrap">
            {label}
          </span>
        </div>
      </div>
    );
  };

  // Preset quick action: Build Me Package 1
  const handleLoadPackage1 = () => {
    const pkg1Ids = ['srv-shopify-web', 'srv-packaging', 'srv-whatsapp-ret'];
    pkg1Ids.forEach(id => {
      const s = SERVICES.find(srv => srv.id === id);
      if (s) addToCart(s);
    });
    setIsCartOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* =========================================================================
          TOP BANNER: BUILD ME PACKAGE 1 OPTION
          ========================================================================= */}
      <div className="taffy-card p-6 sm:p-8 bg-gradient-to-r from-white via-[#fcfaf7] to-[#f7f3ec] border border-[rgba(17,17,17,0.08)] relative overflow-hidden shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 pill-peach px-3 py-1 rounded-full text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#f28c38]" />
              <span>Recommended Launch Bundle</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
              Build Me Package 1 <span className="text-[#f28c38]">for my brand</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed">
              Not sure which services you need? Let our business analyzer scan your Instagram DMs and sales channels to sequence your exact 3-phase roadmap. Or load our battle-tested <strong>Package 1 (Shopify + Packaging + WhatsApp Recovery)</strong> in 1 click.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              onClick={() => setActiveTab('diagnostic')}
              className="taffy-btn-dark px-6 py-3.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
            >
              <Zap className="w-3.5 h-3.5 text-[#f28c38]" />
              <span>Analyze Business & Build My Package</span>
            </button>

            <button
              onClick={handleLoadPackage1}
              className="taffy-btn-light px-5 py-3.5 text-xs font-bold text-[#111111] flex items-center justify-center gap-2 hover:border-[#f28c38] transition"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#f28c38]" />
              <span>1-Click Load Package 1</span>
            </button>
          </div>
        </div>

        {/* Ambient background blur */}
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-[#f9dcc4]/20 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      {/* =========================================================================
          PAGE HEADER & CATEGORY TABS
          ========================================================================= */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase text-[#f28c38] tracking-widest font-semibold block mb-1">
              ✦ The Productised Service Store
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#111111] tracking-tight">
              All 19 Services & Add-ons
            </h1>
            <p className="text-xs sm:text-sm text-[#6f6f6f] mt-1.5 font-light max-w-2xl">
              Every card is a fixed-price digital service with codified inclusions, exclusions, and guaranteed turnaround. No vague agency hourly retainers.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#555555]">
            <span className="font-semibold text-[#111111]">{filteredServices.length}</span> services available
          </div>
        </div>

        {/* Category Pills Filter */}
        <div className="flex flex-wrap items-center gap-2 pb-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
              selectedCategory === 'all'
                ? 'taffy-btn-dark shadow-xs'
                : 'bg-white border border-[rgba(17,17,17,0.08)] text-[#6f6f6f] hover:text-[#111111]'
            }`}
          >
            All Products ({categoryCounts.all})
          </button>

          <button
            onClick={() => setSelectedCategory('web')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
              selectedCategory === 'web'
                ? 'pill-peach shadow-xs font-bold'
                : 'bg-white border border-[rgba(17,17,17,0.08)] text-[#6f6f6f] hover:text-[#111111]'
            }`}
          >
            Web Design & Storefronts ({categoryCounts.web})
          </button>

          <button
            onClick={() => setSelectedCategory('creative')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
              selectedCategory === 'creative'
                ? 'pill-pink shadow-xs font-bold'
                : 'bg-white border border-[rgba(17,17,17,0.08)] text-[#6f6f6f] hover:text-[#111111]'
            }`}
          >
            Creative & Packaging Lab ({categoryCounts.creative})
          </button>

          <button
            onClick={() => setSelectedCategory('growth')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
              selectedCategory === 'growth'
                ? 'pill-mint shadow-xs font-bold'
                : 'bg-white border border-[rgba(17,17,17,0.08)] text-[#6f6f6f] hover:text-[#111111]'
            }`}
          >
            Growth & Retention ({categoryCounts.growth})
          </button>

          <button
            onClick={() => setSelectedCategory('addon')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
              selectedCategory === 'addon'
                ? 'pill-blue shadow-xs font-bold'
                : 'bg-white border border-[rgba(17,17,17,0.08)] text-[#6f6f6f] hover:text-[#111111]'
            }`}
          >
            Add-ons & Monthly Subscriptions ({categoryCounts.addon})
          </button>
        </div>
      </div>

      {/* =========================================================================
          UNIFIED E-COMMERCE PRODUCT CARD GRID
          ========================================================================= */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map(service => {
          const isInCart = cart.some(i => i.service.id === service.id);

          const categoryBadge = {
            web: { label: 'Web Design', color: 'pill-peach' },
            creative: { label: 'Creative & Lab', color: 'pill-pink' },
            growth: { label: 'Growth Engine', color: 'pill-mint' },
            addon: { label: 'Service Add-on', color: 'pill-blue' }
          }[service.category];

          return (
            <div 
              key={service.id}
              className="taffy-card flex flex-col justify-between taffy-card-hover group relative overflow-hidden bg-white border border-[rgba(17,17,17,0.08)] shadow-sm"
            >
              {/* Product Card Top: Image & Overlays */}
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-black/5">
                  <img 
                    src={service.image} 
                    alt={service.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  
                  {/* Subtle Top Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20"></div>

                  {/* Top Badges: Category & Usability Score Ring */}
                  <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-none">
                    <span className={`text-[10px] uppercase font-bold px-2.5 py-1 rounded-full shadow-xs ${categoryBadge.color}`}>
                      {categoryBadge.label}
                    </span>

                    {/* Circular Usability Component */}
                    {renderUsabilityCircle(service.usabilityScore, service.usabilityLabel)}
                  </div>

                  {/* Bottom Image Overlay: Turnaround Badge */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-[11px]">
                    <span className="bg-black/65 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/20 font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#f28c38]" />
                      {service.turnaround}
                    </span>

                    <div className="flex items-center gap-1 bg-black/65 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/20">
                      <Star className="w-3 h-3 fill-[#f28c38] text-[#f28c38]" />
                      <span className="font-bold">{service.rating}</span>
                      <span className="text-white/70">({service.reviewsCount})</span>
                    </div>
                  </div>
                </div>

                {/* Product Details Body */}
                <div className="p-6">
                  {/* Title & Price */}
                  <h3 className="text-xl font-bold text-[#111111] group-hover:text-[#f28c38] transition leading-snug line-clamp-1">
                    {service.name}
                  </h3>

                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-base font-bold text-[#111111]">
                      {service.priceRange}
                    </span>
                    <span className="text-[10px] text-[#888888] uppercase tracking-wider font-semibold">
                      Scope Contract Price
                    </span>
                  </div>

                  {/* Short Business Pitch */}
                  <p className="text-xs text-[#555555] mt-2.5 leading-relaxed font-light line-clamp-2">
                    {service.tagline}
                  </p>

                  {/* Key Deliverables Bullet Points */}
                  <div className="mt-4 pt-3.5 border-t border-[rgba(17,17,17,0.06)] space-y-1.5">
                    <span className="text-[10px] uppercase text-[#888888] font-semibold block">
                      Scope Contract Inclusions:
                    </span>
                    {service.included.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#333333]">
                        <Check className="w-3.5 h-3.5 text-[#3bb273] shrink-0 mt-0.5" />
                        <span className="leading-snug line-clamp-1">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Product Card Actions: Exactly Two CTAs */}
              <div className="px-6 pb-6 pt-2 border-t border-[rgba(17,17,17,0.06)] grid grid-cols-2 gap-2">
                {/* Secondary CTA: How Can This Help Me? */}
                <button
                  onClick={() => setHelpService(service)}
                  className="taffy-btn-light text-xs font-semibold py-2.5 px-2 text-center flex items-center justify-center gap-1.5 hover:border-[rgba(17,17,17,0.25)] transition truncate"
                  title="How can this help my brand?"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-[#f28c38] shrink-0" />
                  <span className="truncate">How can this help?</span>
                </button>

                {/* Primary CTA: Add to Cart */}
                <button
                  onClick={() => {
                    addToCart(service);
                    setIsCartOpen(true);
                  }}
                  className={`text-xs font-semibold py-2.5 px-3 rounded-full flex items-center justify-center gap-1.5 transition ${
                    isInCart 
                      ? 'pill-mint font-bold shadow-xs' 
                      : 'taffy-btn-dark shadow-xs'
                  }`}
                  title="Add service to scope bag"
                >
                  {isInCart ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1e3a29]" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-3.5 h-3.5 text-[#f28c38]" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* =========================================================================
          "HOW CAN THIS HELP ME?" PROBLEM-SOLVER MODAL
          ========================================================================= */}
      {helpService && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-[rgba(17,17,17,0.1)] shadow-2xl relative max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setHelpService(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#fafaf8] border border-[rgba(17,17,17,0.08)] flex items-center justify-center text-[#555555] hover:text-[#111111] hover:scale-105 transition"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-4">
              <span className="pill-peach text-[10px] font-bold uppercase px-3 py-1 rounded-full">
                Business Problem Solver
              </span>
              <div className="flex items-center gap-1.5 text-xs text-[#1e3a29] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#3bb273]"></span>
                <span>{helpService.usabilityScore}% {helpService.usabilityLabel}</span>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-[#111111] leading-tight">
              {helpService.name}
            </h2>
            <p className="text-xs font-semibold text-[#f28c38] mt-1">
              {helpService.priceRange} • {helpService.turnaround}
            </p>

            {/* The 4-Part Business Problem Solver Breakdown */}
            <div className="mt-6 space-y-4">
              {/* 1. Problem Solved */}
              <div className="p-4 rounded-2xl bg-[#fde7ea] border border-[#f8ccd3]">
                <h4 className="text-xs font-bold text-[#6b2432] uppercase tracking-wider flex items-center gap-1.5">
                  <span className="text-sm">⚠️</span> The Exact Problem It Solves
                </h4>
                <p className="text-xs text-[#441a22] mt-1.5 leading-relaxed font-normal">
                  {helpService.howItHelps.problem}
                </p>
              </div>

              {/* 2. How Intent Solves It */}
              <div className="p-4 rounded-2xl bg-[#cfe8da] border border-[#b8dcce]">
                <h4 className="text-xs font-bold text-[#1e3a29] uppercase tracking-wider flex items-center gap-1.5">
                  <span className="text-sm">✓</span> How Build with Intent Solves It
                </h4>
                <p className="text-xs text-[#1e3a29] mt-1.5 leading-relaxed font-normal">
                  {helpService.howItHelps.solution}
                </p>
              </div>

              {/* 3. Who Should Buy This */}
              <div className="p-4 rounded-2xl bg-[#fafaf8] border border-[rgba(17,17,17,0.06)]">
                <h4 className="text-xs font-bold text-[#111111] uppercase tracking-wider">
                  🎯 Who Needs This Right Now?
                </h4>
                <p className="text-xs text-[#555555] mt-1.5 leading-relaxed font-light">
                  {helpService.howItHelps.whoNeedsIt}
                </p>
              </div>

              {/* 4. Expected ROI */}
              <div className="p-4 rounded-2xl bg-[#fef0e3] border border-[#fbdac0]">
                <h4 className="text-xs font-bold text-[#c96210] uppercase tracking-wider">
                  📈 Expected Business ROI
                </h4>
                <p className="text-xs text-[#5a2e12] mt-1.5 leading-relaxed font-medium">
                  {helpService.howItHelps.expectedRoi}
                </p>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="mt-6 pt-4 border-t border-[rgba(17,17,17,0.08)] flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  setSelectedServiceForModal(helpService);
                  setHelpService(null);
                }}
                className="text-xs font-semibold text-[#111111] underline hover:text-[#f28c38] transition"
              >
                View Full Scope Contract →
              </button>

              <button
                onClick={() => {
                  addToCart(helpService);
                  setIsCartOpen(true);
                  setHelpService(null);
                }}
                className="taffy-btn-dark px-6 py-2.5 text-xs font-bold flex items-center gap-2"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#f28c38]" />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
