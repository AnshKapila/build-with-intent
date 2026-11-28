import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SERVICES, CASE_STUDIES } from '../data/catalog';
import { ArrowRight, Compass, ShieldCheck, Check, Sparkles, SlidersHorizontal, Eye, ExternalLink, ArrowUpRight, Zap, RefreshCw } from 'lucide-react';

export const Storefront: React.FC = () => {
  const { setActiveTab, setSelectedServiceForModal, addToCart } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [comparisonMode, setComparisonMode] = useState<'agency' | 'intent'>('intent');

  const filteredServices = activeCategory === 'all' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <div className="space-y-24 pb-24">
      {/* SECTION 1.2: HERO SECTION */}
      <section className="relative pt-16 sm:pt-24 pb-12 overflow-hidden border-b border-[#222]">
        <div className="absolute inset-0 bg-radial-gradient pointer-events-none opacity-40"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#1a1a1a] border border-[#333] px-3 py-1 rounded-full text-xs text-[#aaa] mb-6">
            <span className="w-2 h-2 rounded-full bg-[#F24E1E]"></span>
            <span>The D2C & B2B Brand Launch Engine</span>
            <span className="text-[#666]">•</span>
            <span className="text-[#FF6E42] font-semibold">Zero Scope Surprises</span>
          </div>

          <h1 className="font-serif italic text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-[1.08] max-w-4xl mx-auto">
            Stop guessing what services you need to launch. <span className="text-[#F24E1E] not-italic">Productised. Ordered.</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#9e9e9e] max-w-2xl mx-auto leading-relaxed font-light">
            We don’t sell a random bag of agency services. We sequence the exact roadmap required to launch a high-conversion brand—with locked-in Scope Contracts and upfront pricing.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => setActiveTab('diagnostic')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#F24E1E] hover:bg-[#FF6E42] text-white px-6 py-3.5 rounded-xl font-semibold text-xs tracking-wider uppercase transition shadow-xl shadow-[#F24E1E]/20"
            >
              <Compass className="w-4 h-4" />
              <span>Build Your Launch Roadmap (2 Mins)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveTab('services')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#1c1c1c] hover:bg-[#252525] border border-[#333] text-white px-6 py-3.5 rounded-xl font-medium text-xs tracking-wider uppercase transition"
            >
              <span>Explore 9 Services</span>
            </button>
          </div>

          {/* Interactive Metric Strip */}
          <div className="mt-12 pt-8 border-t border-[#222] grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <span className="block font-serif italic text-3xl text-white">100%</span>
              <span className="text-[11px] text-[#777] uppercase font-mono tracking-wider">Fixed Scope Contracts</span>
            </div>
            <div>
              <span className="block font-serif italic text-3xl text-[#F24E1E]">3-Phase</span>
              <span className="text-[11px] text-[#777] uppercase font-mono tracking-wider">Dependency Roadmap</span>
            </div>
            <div>
              <span className="block font-serif italic text-3xl text-white">4-Week</span>
              <span className="text-[11px] text-[#777] uppercase font-mono tracking-wider">Target Launch Sprints</span>
            </div>
            <div>
              <span className="block font-serif italic text-3xl text-[#22c55e]">Zero</span>
              <span className="text-[11px] text-[#777] uppercase font-mono tracking-wider">Hidden Agency Markup</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1.4: THE INTERACTIVE SWITCHER: TRADITIONAL AGENCY VS BUILD WITH INTENT */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="text-[11px] font-mono uppercase text-[#F24E1E] tracking-widest font-semibold block mb-1">
            The Structural Shift
          </span>
          <h2 className="text-3xl font-serif italic text-white">Why D2C Brands Fail With Traditional Agencies</h2>
        </div>

        {/* Toggle Controls */}
        <div className="flex justify-center mb-6">
          <div className="bg-[#141414] border border-[#2a2a2a] p-1 rounded-xl inline-flex">
            <button
              onClick={() => setComparisonMode('agency')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                comparisonMode === 'agency' ? 'bg-[#ef4444]/20 text-[#ef4444] border border-[#ef4444]/40' : 'text-[#888]'
              }`}
            >
              The Traditional Agency Trap
            </button>
            <button
              onClick={() => setComparisonMode('intent')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                comparisonMode === 'intent' ? 'bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/40' : 'text-[#888]'
              }`}
            >
              The Build with Intent Way
            </button>
          </div>
        </div>

        {/* Comparison Content */}
        <div className="bg-[#141414] border border-[#282828] rounded-2xl p-6 sm:p-8">
          {comparisonMode === 'agency' ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3.5 bg-[#ef4444]/5 border border-[#ef4444]/20 rounded-xl">
                <span className="text-[#ef4444] font-bold text-base leading-none">✕</span>
                <div>
                  <h4 className="text-sm font-semibold text-white">Vague proposals that change after 3 weeks</h4>
                  <p className="text-xs text-[#999] mt-0.5">Agencies pitch loose deliverables, then slap you with unexpected invoices for "out of scope" adjustments.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3.5 bg-[#ef4444]/5 border border-[#ef4444]/20 rounded-xl">
                <span className="text-[#ef4444] font-bold text-base leading-none">✕</span>
                <div>
                  <h4 className="text-sm font-semibold text-white">Scope Inversion: Buying in the wrong order</h4>
                  <p className="text-xs text-[#999] mt-0.5">Printing bottle packaging before brand fonts exist, or coding Shopify themes before taking photos.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3.5 bg-[#ef4444]/5 border border-[#ef4444]/20 rounded-xl">
                <span className="text-[#ef4444] font-bold text-base leading-none">✕</span>
                <div>
                  <h4 className="text-sm font-semibold text-white">The "Where are we on this?" Communication Void</h4>
                  <p className="text-xs text-[#999] mt-0.5">Founders waste hours chasing WhatsApp messages and email threads just to find out whose move it is.</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3.5 bg-[#22c55e]/5 border border-[#22c55e]/20 rounded-xl">
                <span className="text-[#22c55e] font-bold text-base leading-none">✓</span>
                <div>
                  <h4 className="text-sm font-semibold text-white">The Scope Contract on every single service</h4>
                  <p className="text-xs text-[#bbb] mt-0.5">What is explicitly included and excluded is written upfront before you spend a single rupee.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3.5 bg-[#22c55e]/5 border border-[#22c55e]/20 rounded-xl">
                <span className="text-[#22c55e] font-bold text-base leading-none">✓</span>
                <div>
                  <h4 className="text-sm font-semibold text-white">Strict Dependency-Sequenced Launch Roadmap</h4>
                  <p className="text-xs text-[#bbb] mt-0.5">Phase 1 (Brand & Packaging) ➔ Phase 2 (Commerce Engine) ➔ Phase 3 (Scale Velocity). Zero wasted rework.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3.5 bg-[#22c55e]/5 border border-[#22c55e]/20 rounded-xl">
                <span className="text-[#22c55e] font-bold text-base leading-none">✓</span>
                <div>
                  <h4 className="text-sm font-semibold text-white">The "Your Move / Our Move" Client Operations Hub</h4>
                  <p className="text-xs text-[#bbb] mt-0.5">A live status bar showing exactly what we need from you, with 1-click deliverable sign-offs on mobile.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 1.5: DIAGNOSTIC LAUNCHER & INSTAGRAM SCANNER TEASER */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-b from-[#181818] to-[#121212] border border-[#2c2c2c] rounded-2xl p-6 sm:p-10 text-center relative overflow-hidden">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase bg-[#F24E1E]/15 text-[#FF6E42] border border-[#F24E1E]/30 px-2.5 py-1 rounded-md mb-4 font-semibold">
            <Zap className="w-3.5 h-3.5" />
            Interactive Audit Engine
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif italic text-white max-w-2xl mx-auto">
            Where is your brand leaking orders right now?
          </h2>
          <p className="text-sm text-[#999] max-w-xl mx-auto mt-2 mb-8">
            Take our 2-minute diagnostic. We analyze your sales channel friction, Instagram DM bottlenecks, and brand assets to build your custom launch plan.
          </p>

          <button
            onClick={() => setActiveTab('diagnostic')}
            className="inline-flex items-center gap-2 bg-[#F24E1E] hover:bg-[#FF6E42] text-white px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-xl shadow-[#F24E1E]/20"
          >
            <Compass className="w-4 h-4" />
            <span>Launch Brand Diagnostic & Profile Scanner</span>
          </button>
        </div>
      </section>

      {/* SECTION 1.6: FEATURED SERVICES COLLECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-[11px] font-mono uppercase text-[#F24E1E] tracking-widest font-semibold block mb-1">
              Productised Capabilities
            </span>
            <h2 className="text-3xl font-serif italic text-white">Explore Our 9 Launch Services</h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 bg-[#141414] border border-[#262626] p-1 rounded-xl">
            {['all', 'web', 'brand', 'media', 'retention'].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition ${
                  activeCategory === cat ? 'bg-[#262626] text-white font-semibold' : 'text-[#888] hover:text-[#ccc]'
                }`}
              >
                {cat === 'all' ? 'All (9)' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredServices.map(service => (
            <div 
              key={service.id}
              className="bg-[#151515] border border-[#272727] hover:border-[#383838] rounded-xl p-5 flex flex-col justify-between transition group hover:-translate-y-1 duration-200"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono text-[#888] mb-2">
                  <span className="uppercase bg-[#1f1f1f] px-2 py-0.5 rounded text-[#aaa]">{service.category}</span>
                  <span>{service.turnaround}</span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-[#F24E1E] transition">
                  {service.name}
                </h3>
                <p className="text-xs font-mono text-[#F24E1E] font-semibold mt-0.5">{service.priceRange}</p>

                <p className="text-xs text-[#999] mt-3 line-clamp-2 leading-relaxed">
                  {service.tagline}
                </p>

                <div className="mt-4 pt-3 border-t border-[#222] space-y-1.5">
                  {service.included.slice(0, 3).map((inc, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#bbb]">
                      <Check className="w-3.5 h-3.5 text-[#22c55e] shrink-0" />
                      <span className="truncate">{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#222] flex items-center gap-2">
                <button
                  onClick={() => setSelectedServiceForModal(service)}
                  className="flex-1 bg-[#202020] hover:bg-[#282828] text-white text-xs font-semibold py-2 rounded-lg transition"
                >
                  View Scope
                </button>
                <button
                  onClick={() => addToCart(service)}
                  className="bg-[#F24E1E] hover:bg-[#FF6E42] text-white text-xs font-semibold px-3 py-2 rounded-lg transition"
                  title="Add to Roadmap"
                >
                  + Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 1.8: PROOF BOARD SHOWCASE */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="text-[11px] font-mono uppercase text-[#F24E1E] tracking-widest font-semibold block mb-1">
            Proof Board
          </span>
          <h2 className="text-3xl font-serif italic text-white">Work Built for Conversion</h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {CASE_STUDIES.map(cs => (
            <div key={cs.id} className="bg-[#141414] border border-[#262626] rounded-xl overflow-hidden group">
              <div className="h-44 overflow-hidden relative">
                <img 
                  src={cs.image} 
                  alt={cs.client}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                />
                <span className="absolute top-2.5 left-2.5 bg-black/75 backdrop-blur-md text-[10px] font-mono text-white px-2 py-0.5 rounded uppercase">
                  {cs.category}
                </span>
              </div>
              <div className="p-4">
                <h4 className="font-bold text-base text-white">{cs.client}</h4>
                <p className="text-xs text-[#888] mt-1 line-clamp-2">{cs.challenge}</p>
                <div className="mt-3 pt-3 border-t border-[#222]">
                  <span className="text-xs font-mono text-[#22c55e] font-semibold block">{cs.outcome}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
