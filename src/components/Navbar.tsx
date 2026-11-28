import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Compass, Sparkles, Layers, Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { activeTab, setActiveTab, cart, setIsCartOpen, calculateTotal } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const total = calculateTotal();
  const itemCount = cart.length;

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[rgba(17,17,17,0.06)] shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        {/* Brand Logo - Clean Taffy Wordmark Style */}
        <div 
          onClick={() => {
            setActiveTab('storefront');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-9 h-9 rounded-full bg-[#111111] text-white flex items-center justify-center transition-transform group-hover:scale-105 shadow-sm">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f28c38" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
              <polyline points="2 17 12 22 22 17"></polyline>
              <polyline points="2 12 12 17 22 12"></polyline>
            </svg>
          </div>
          <span className="font-bold text-[#111111] text-lg tracking-tight font-sans">
            Intent<span className="text-[#f28c38]">.</span>
          </span>
        </div>

        {/* Desktop Navigation Links (Exact Taffy Pill Bar) */}
        <div className="hidden lg:flex items-center gap-1 bg-[#f4f3f0] border border-[rgba(17,17,17,0.06)] p-1 rounded-full shadow-inner">
          <button
            onClick={() => setActiveTab('storefront')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
              activeTab === 'storefront' 
                ? 'bg-white text-[#111111] font-semibold shadow-sm' 
                : 'text-[#6f6f6f] hover:text-[#111111]'
            }`}
          >
            Services
          </button>
          <button
            onClick={() => setActiveTab('proof')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
              activeTab === 'proof' 
                ? 'bg-white text-[#111111] font-semibold shadow-sm' 
                : 'text-[#6f6f6f] hover:text-[#111111]'
            }`}
          >
            Results
          </button>
          <button
            onClick={() => setActiveTab('compare')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
              activeTab === 'compare' 
                ? 'bg-white text-[#111111] font-semibold shadow-sm' 
                : 'text-[#6f6f6f] hover:text-[#111111]'
            }`}
          >
            Pricing
          </button>
          <button
            onClick={() => setActiveTab('diagnostic')}
            className={`px-4 py-2 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
              activeTab === 'diagnostic' 
                ? 'bg-[#111111] text-white font-semibold shadow-sm' 
                : 'text-[#6f6f6f] hover:text-[#111111]'
            }`}
          >
            <Compass className="w-3.5 h-3.5 text-[#f28c38]" />
            Free Audit
          </button>
          <button
            onClick={() => setActiveTab('workspace')}
            className={`px-4 py-2 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
              activeTab === 'workspace' 
                ? 'pill-mint font-semibold shadow-sm' 
                : 'text-[#1e3a29] hover:bg-[#cfe8da]/50'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Client Hub
          </button>
        </div>

        {/* Right Actions: Bag & CTA Button in Taffy Style */}
        <div className="flex items-center gap-3">
          {/* Cart Bag Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 bg-[#f4f3f0] hover:bg-[#eae8e3] border border-[rgba(17,17,17,0.06)] px-3.5 py-2.5 rounded-full text-xs font-medium text-[#111111] transition-all"
            aria-label="Open Cart Bag"
          >
            <ShoppingBag className="w-4 h-4 text-[#f28c38]" />
            <span className="hidden md:inline font-sans text-[11px] font-semibold">
              {itemCount === 0 ? 'Bag' : `₹${(total.min / 1000).toFixed(0)}k–${(total.max / 1000).toFixed(0)}k`}
            </span>
            {itemCount > 0 && (
              <span className="bg-[#111111] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center font-sans">
                {itemCount}
              </span>
            )}
          </button>

          {/* Primary CTA Button */}
          <button
            onClick={() => setActiveTab('diagnostic')}
            className="hidden sm:inline-flex items-center gap-1.5 taffy-btn-dark px-5 py-2.5 text-xs uppercase tracking-wider font-semibold"
          >
            <span>Book a call</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#f28c38]" />
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#4a4a4a] hover:text-[#111111] rounded-full bg-[#f4f3f0] border border-[rgba(17,17,17,0.06)]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[rgba(17,17,17,0.08)] px-4 py-4 space-y-2 shadow-lg">
          <button
            onClick={() => { setActiveTab('storefront'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium ${activeTab === 'storefront' ? 'bg-[#f4f3f0] text-[#111111] font-semibold' : 'text-[#6f6f6f]'}`}
          >
            Services
          </button>
          <button
            onClick={() => { setActiveTab('proof'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium ${activeTab === 'proof' ? 'bg-[#f4f3f0] text-[#111111] font-semibold' : 'text-[#6f6f6f]'}`}
          >
            Results
          </button>
          <button
            onClick={() => { setActiveTab('compare'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium ${activeTab === 'compare' ? 'bg-[#f4f3f0] text-[#111111] font-semibold' : 'text-[#6f6f6f]'}`}
          >
            Pricing Plans
          </button>
          <button
            onClick={() => { setActiveTab('diagnostic'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between ${activeTab === 'diagnostic' ? 'bg-[#111111] text-white' : 'pill-peach'}`}
          >
            <span>Free Brand Audit</span>
            <Compass className="w-4 h-4 text-[#f28c38]" />
          </button>
          <button
            onClick={() => { setActiveTab('workspace'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold pill-mint flex items-center justify-between`}
          >
            <span>Client Hub (Workspace)</span>
            <Layers className="w-4 h-4" />
          </button>
        </div>
      )}
    </nav>
  );
};
