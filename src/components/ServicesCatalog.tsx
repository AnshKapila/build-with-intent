import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SERVICES } from '../data/catalog';
import type { ServiceProduct } from '../data/catalog';
import { 
  Check, Clock, Star, ShoppingBag, 
  HelpCircle, ArrowRight, X, 
  CheckCircle2, Zap
} from 'lucide-react';
import { Sparkle } from './taffy/Sparkle';
import { Badge } from './taffy/Badge';
import { Button } from './taffy/Button';
import { SectionHeading } from './taffy/SectionHeading';
import { InstrumentDial } from './ui/instrument-dial';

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* =========================================================================
          TOP BANNER: BUILD ME PACKAGE 1 OPTION WITH INSTRUMENT DIAL STATS
          ========================================================================= */}
      <div className="taffy-card p-6 sm:p-10 bg-gradient-to-r from-white via-[#fcfaf7] to-[#f7f3ec] border border-black/8 relative overflow-hidden shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
          <div className="max-w-xl space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant="peach">Recommended Launch Bundle</Badge>
              <Badge variant="mint">Live Mechanical Dials</Badge>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
              Build Me Package 1 <span className="taffy-serif-accent font-normal italic">for my requirements</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#6f6f6f] font-light leading-relaxed">
              Not sure which services you need? Let our business analyzer scan your Instagram DMs and sales channels to sequence your exact 3-phase roadmap. Or load our battle-tested <strong>Package 1 (Shopify + Packaging + WhatsApp Recovery)</strong> in 1 click.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Button
                variant="dark"
                size="md"
                onClick={() => setActiveTab('diagnostic')}
                icon={<Zap className="w-3.5 h-3.5 text-[#f28c38]" />}
              >
                Analyze Business & Build My Package
              </Button>

              <Button
                variant="light"
                size="md"
                onClick={handleLoadPackage1}
                icon={<ShoppingBag className="w-3.5 h-3.5 text-[#f28c38]" />}
              >
                1-Click Load Package 1
              </Button>
            </div>
          </div>

          {/* Instrument Dial Cluster: Hairline dials measuring business usability */}
          <div className="bg-white/80 backdrop-blur-md border border-black/8 rounded-3xl p-4 shadow-sm flex flex-col items-center">
            <div className="text-[11px] font-bold text-[#111111] uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#3bb273] animate-pulse" />
              <span>Package 1 Usability Benchmarks</span>
            </div>
            
            <InstrumentDial
              stats={[
                { label: 'Storefront', value: 98, min: 0, max: 100, unit: '%', description: 'Sub-2s mobile speed' },
                { label: 'Impulse Buy', value: 95, min: 0, max: 100, unit: '%', description: '1-click UPI checkout' },
                { label: 'Retention', value: 92, min: 0, max: 100, unit: '%', description: 'WhatsApp recovery' }
              ]}
              variant="gauge"
              motion="sweep"
              size={120}
              gap={12}
              live={true}
              replayOnClick={true}
              bounce={0.25}
            />
          </div>
        </div>
      </div>

      {/* =========================================================================
          PAGE HEADER & CATEGORY TABS
          ========================================================================= */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <SectionHeading
              align="left"
              eyebrow="The Productised Service Store"
              titlePrimary="All 19 Services &"
              titleSerifAccent="Add-ons"
              description="Every card is a fixed-price digital service with codified inclusions, exclusions, and mechanical usability scoring. No vague agency hourly retainers."
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-[#6f6f6f] self-start md:self-auto mb-14">
            <span className="font-bold text-[#111111]">{filteredServices.length}</span> services available
          </div>
        </div>

        {/* Category Pills Filter */}
        <div className="flex flex-wrap items-center gap-2 pb-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
              selectedCategory === 'all'
                ? 'btn-taffy-dark shadow-xs'
                : 'btn-taffy-light'
            }`}
          >
            All Products ({categoryCounts.all})
          </button>

          <button
            onClick={() => setSelectedCategory('web')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
              selectedCategory === 'web'
                ? 'pill-peach shadow-xs font-bold'
                : 'btn-taffy-light'
            }`}
          >
            Web Design & Storefronts ({categoryCounts.web})
          </button>

          <button
            onClick={() => setSelectedCategory('creative')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
              selectedCategory === 'creative'
                ? 'pill-pink shadow-xs font-bold'
                : 'btn-taffy-light'
            }`}
          >
            Creative & Packaging Lab ({categoryCounts.creative})
          </button>

          <button
            onClick={() => setSelectedCategory('growth')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
              selectedCategory === 'growth'
                ? 'pill-mint shadow-xs font-bold'
                : 'btn-taffy-light'
            }`}
          >
            Growth & Retention ({categoryCounts.growth})
          </button>

          <button
            onClick={() => setSelectedCategory('addon')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
              selectedCategory === 'addon'
                ? 'pill-sky shadow-xs font-bold'
                : 'btn-taffy-light'
            }`}
          >
            Add-ons & Monthly Subscriptions ({categoryCounts.addon})
          </button>
        </div>
      </div>

      {/* =========================================================================
          UNIFIED E-COMMERCE PRODUCT CARD GRID WITH INSTRUMENT DIAL USABILITY
          ========================================================================= */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map(service => {
          const isInCart = cart.some(i => i.service.id === service.id);

          const badgeVariant = {
            web: 'peach',
            creative: 'pink',
            growth: 'mint',
            addon: 'sky'
          }[service.category] as 'peach' | 'pink' | 'mint' | 'sky';

          const categoryLabel = {
            web: 'Web Design',
            creative: 'Creative & Lab',
            growth: 'Growth Engine',
            addon: 'Service Add-on'
          }[service.category];

          return (
            <div 
              key={service.id}
              className="taffy-card flex flex-col justify-between taffy-card-hover group relative overflow-hidden bg-white border border-black/8 shadow-xs"
            >
              {/* Product Card Top: Image & Overlays */}
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-black/5">
                  <img 
                    src={service.image} 
                    alt={service.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  
                  {/* Subtle Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

                  {/* Top Badges: Category & Hairline Instrument Dial for Usability */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between gap-2 pointer-events-none">
                    <Badge variant={badgeVariant}>
                      {categoryLabel}
                    </Badge>

                    {/* Compact Instrument Dial Usability Gauge */}
                    <div className="pointer-events-auto bg-white/95 backdrop-blur-md border border-black/8 px-2 py-1 rounded-2xl shadow-xs flex items-center gap-1.5">
                      <InstrumentDial
                        stats={[
                          { label: '', value: service.usabilityScore, min: 0, max: 100, unit: '%' }
                        ]}
                        variant="gauge"
                        motion="sweep"
                        size={46}
                        compact
                        live={true}
                        replayOnClick={true}
                        bounce={0.2}
                        accentColor={service.usabilityScore >= 95 ? '#3bb273' : '#f28c38'}
                      />
                      <div className="text-[10px] leading-tight font-sans">
                        <span className="font-extrabold text-[#111111] block">
                          {service.usabilityScore}%
                        </span>
                        <span className="text-[9px] text-[#6f6f6f] block font-medium whitespace-nowrap">
                          {service.usabilityLabel}
                        </span>
                      </div>
                    </div>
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
                    <span className="text-[10px] text-[#9a9a9a] uppercase tracking-wider font-semibold">
                      Scope Contract Price
                    </span>
                  </div>

                  {/* Short Business Pitch */}
                  <p className="text-xs text-[#6f6f6f] mt-2.5 leading-relaxed font-light line-clamp-2">
                    {service.tagline}
                  </p>

                  {/* Key Deliverables Bullet Points */}
                  <div className="mt-4 pt-3.5 border-t border-black/6 space-y-1.5">
                    <span className="text-[10px] uppercase text-[#9a9a9a] font-semibold block">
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
              <div className="px-6 pb-6 pt-2 border-t border-black/6 grid grid-cols-2 gap-2">
                {/* Secondary CTA: How Can This Help Me? */}
                <Button
                  variant="light"
                  size="sm"
                  onClick={() => setHelpService(service)}
                  icon={<HelpCircle className="w-3.5 h-3.5 text-[#f28c38]" />}
                  iconPosition="left"
                  className="w-full truncate"
                  title="How can this help my brand?"
                >
                  <span className="truncate">How can this help?</span>
                </Button>

                {/* Primary CTA: Add to Cart */}
                <Button
                  variant={isInCart ? 'light' : 'dark'}
                  size="sm"
                  onClick={() => {
                    addToCart(service);
                    setIsCartOpen(true);
                  }}
                  icon={isInCart ? <CheckCircle2 className="w-3.5 h-3.5 text-[#1b4332]" /> : <ShoppingBag className="w-3.5 h-3.5 text-[#f28c38]" />}
                  iconPosition="left"
                  className={`w-full ${isInCart ? 'pill-mint font-bold' : ''}`}
                  title="Add service to scope bag"
                >
                  <span>{isInCart ? 'Added' : 'Add to Cart'}</span>
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* =========================================================================
          "HOW CAN THIS HELP ME?" PROBLEM-SOLVER MODAL FEATURING INSTRUMENT DIAL
          ========================================================================= */}
      {helpService && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-black/10 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            {/* Modal Close Button */}
            <button 
              onClick={() => setHelpService(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#f5f3ef] hover:bg-[#eae8e3] text-[#111111] transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2">
                <Badge variant="peach">Strategic Impact Analysis</Badge>
                <Badge variant="mint">Live Hairline Dial</Badge>
              </div>
              <h3 className="text-2xl font-bold text-[#111111]">
                How "{helpService.name}" Helps Your Brand
              </h3>
              <p className="text-xs text-[#6f6f6f]">
                Scope Price: <strong className="text-[#111111]">{helpService.priceRange}</strong> · Turnaround: <strong className="text-[#111111]">{helpService.turnaround}</strong>
              </p>
            </div>

            {/* Mechanical Instrument Dial Feature Section */}
            <div className="mb-6 p-5 rounded-2xl bg-gradient-to-b from-[#faf8f5] to-[#f4f2ec] border border-black/8 flex flex-col sm:flex-row items-center justify-around gap-4 shadow-inner">
              <div className="text-center sm:text-left">
                <span className="text-xs font-bold text-[#111111] uppercase tracking-wider block">
                  Usability to Business
                </span>
                <p className="text-xs text-[#6f6f6f] mt-1 max-w-[220px] font-light leading-snug">
                  Mechanical dial measuring operational impact, impulse speed, and conversion readiness. Click dial to re-sweep needle.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-2.5 shadow-sm border border-black/8">
                <InstrumentDial
                  stats={[
                    {
                      label: helpService.usabilityLabel,
                      value: helpService.usabilityScore,
                      min: 0,
                      max: 100,
                      unit: '%',
                    }
                  ]}
                  size={150}
                  variant="gauge"
                  motion="sweep"
                  bounce={0.28}
                  live={true}
                  replayOnClick={true}
                  accentColor={helpService.usabilityScore >= 95 ? '#3bb273' : '#f28c38'}
                />
              </div>
            </div>

            {/* Core Problem Being Solved */}
            <div className="space-y-4 text-xs sm:text-sm">
              <div className="p-4 bg-[#fde7ea] border border-[#f8ccd3] rounded-2xl">
                <h4 className="font-bold text-[#692231] uppercase tracking-wide text-xs mb-1">
                  The Revenue Leak It Solves:
                </h4>
                <p className="text-[#552229] leading-relaxed">
                  {helpService.howItHelps.problem}
                </p>
              </div>

              <div className="p-4 bg-[#cfe8da] border border-[#b8dcce] rounded-2xl">
                <h4 className="font-bold text-[#1b4332] uppercase tracking-wide text-xs mb-1">
                  The Direct Measurable Outcome:
                </h4>
                <p className="text-[#1b4332] leading-relaxed">
                  {helpService.businessOutcome || helpService.howItHelps.solution}
                </p>
              </div>

              {/* Codified Scope Inclusions */}
              <div className="p-4 bg-[#f5f3ef] border border-black/6 rounded-2xl space-y-2">
                <h4 className="font-bold text-[#111111] uppercase tracking-wide text-xs">
                  Codified Inclusions (What You Receive):
                </h4>
                <ul className="space-y-1.5 text-xs text-[#333333]">
                  {helpService.included.map((inc, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#3bb273] shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Codified Exclusions */}
              <div className="p-4 bg-white border border-black/8 rounded-2xl space-y-2">
                <h4 className="font-bold text-[#6f6f6f] uppercase tracking-wide text-xs">
                  Deterministic Exclusions (Zero Surprise Invoices):
                </h4>
                <ul className="space-y-1 text-xs text-[#777777]">
                  {helpService.excluded.map((exc, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="text-[#c92a2a] font-bold text-xs">✕</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Bottom Action */}
            <div className="mt-6 pt-4 border-t border-black/6 flex items-center justify-between gap-4">
              <Button
                variant="light"
                size="md"
                onClick={() => setHelpService(null)}
              >
                Close
              </Button>

              <Button
                variant="dark"
                size="md"
                onClick={() => {
                  addToCart(helpService);
                  setIsCartOpen(true);
                  setHelpService(null);
                }}
                icon={<ShoppingBag className="w-3.5 h-3.5 text-[#f28c38]" />}
              >
                Add This Service (₹{(helpService.minPrice/1000).toFixed(0)}k–{(helpService.maxPrice/1000).toFixed(0)}k)
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
