import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Compass, Layers, Menu, X, ArrowUpRight } from 'lucide-react';
import { Sparkle } from './taffy/Sparkle';
import { Button } from './taffy/Button';

export const Navbar: React.FC = () => {
  const { activeTab, setActiveTab, cart, setIsCartOpen, calculateTotal } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const total = calculateTotal();
  const itemCount = cart.length;

  return (
    <header className="sticky top-0 z-50 pt-3 px-4 sm:px-6 pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Brand Logo - Taffy Style */}
        <div 
          onClick={() => {
            setActiveTab('storefront');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2.5 cursor-pointer group select-none bg-white/90 backdrop-blur-md border border-black/8 px-3.5 py-2 rounded-full shadow-xs hover:border-black/20 transition-all"
        >
          <div className="w-6 h-6 rounded-full bg-[#111111] text-white flex items-center justify-center transition-transform group-hover:scale-110 shadow-xs">
            <Sparkle className="w-3.5 h-3.5 text-[#f28c38]" size={14} />
          </div>
          <span className="font-extrabold text-[#111111] text-sm tracking-tight font-sans">
            Intent<span className="text-[#f28c38]">.</span>
          </span>
        </div>

        {/* Center Floating Navigation Pill (Exact Taffy Links Pill) */}
        <nav className="hidden md:flex items-center gap-1 taffy-nav-pill">
          <button
            onClick={() => setActiveTab('storefront')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'storefront' 
                ? 'bg-white text-[#111111] shadow-xs' 
                : 'text-[#6f6f6f] hover:text-[#111111]'
            }`}
          >
            Overview
          </button>
          
          <button
            onClick={() => setActiveTab('services')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'services' 
                ? 'bg-white text-[#111111] shadow-xs' 
                : 'text-[#6f6f6f] hover:text-[#111111]'
            }`}
          >
            Services & Store
          </button>

          <button
            onClick={() => setActiveTab('proof')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'proof' 
                ? 'bg-white text-[#111111] shadow-xs' 
                : 'text-[#6f6f6f] hover:text-[#111111]'
            }`}
          >
            Results
          </button>

          <button
            onClick={() => setActiveTab('compare')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'compare' 
                ? 'bg-white text-[#111111] shadow-xs' 
                : 'text-[#6f6f6f] hover:text-[#111111]'
            }`}
          >
            Pricing
          </button>

          <button
            onClick={() => setActiveTab('diagnostic')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'diagnostic' 
                ? 'bg-[#111111] text-white shadow-xs' 
                : 'text-[#6f6f6f] hover:text-[#111111]'
            }`}
          >
            <Compass className="w-3 h-3 text-[#f28c38]" />
            <span>Free Audit</span>
          </button>

          <button
            onClick={() => setActiveTab('workspace')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'workspace' 
                ? 'pill-mint shadow-xs' 
                : 'text-[#1b4332] hover:bg-[#cfe8da]/50'
            }`}
          >
            <Layers className="w-3 h-3 text-[#1b4332]" />
            <span>Client Hub</span>
          </button>
        </nav>

        {/* Right Actions: Bag & CTA Button in Taffy Style */}
        <div className="flex items-center gap-2">
          {/* Cart Bag Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-1.5 bg-white/90 backdrop-blur-md hover:bg-white border border-black/8 px-3 py-2 rounded-full text-xs font-semibold text-[#111111] transition-all shadow-xs cursor-pointer"
            aria-label="Open Cart Bag"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#f28c38]" />
            <span className="hidden sm:inline font-sans text-xs">
              {itemCount === 0 ? 'Bag' : `₹${(total.min / 1000).toFixed(0)}k–${(total.max / 1000).toFixed(0)}k`}
            </span>
            {itemCount > 0 && (
              <span className="bg-[#111111] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center font-sans">
                {itemCount}
              </span>
            )}
          </button>

          {/* Primary CTA Button */}
          <Button
            variant="dark"
            size="sm"
            onClick={() => setActiveTab('diagnostic')}
            className="hidden sm:inline-flex"
            icon={<ArrowUpRight className="w-3.5 h-3.5 text-[#f28c38]" />}
          >
            Build My Package
          </Button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#4a4a4a] hover:text-[#111111] rounded-full bg-white/90 backdrop-blur-md border border-black/8 shadow-xs cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 bg-white/95 backdrop-blur-md border border-black/8 rounded-3xl p-4 space-y-2 shadow-xl pointer-events-auto max-w-sm mx-auto">
          <button
            onClick={() => { setActiveTab('storefront'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-2xl text-xs font-semibold ${activeTab === 'storefront' ? 'bg-[#f5f3ef] text-[#111111]' : 'text-[#6f6f6f]'}`}
          >
            Overview
          </button>
          <button
            onClick={() => { setActiveTab('services'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-2xl text-xs font-semibold ${activeTab === 'services' ? 'bg-[#f5f3ef] text-[#111111]' : 'text-[#6f6f6f]'}`}
          >
            All 19 Services & Add-ons
          </button>
          <button
            onClick={() => { setActiveTab('proof'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-2xl text-xs font-semibold ${activeTab === 'proof' ? 'bg-[#f5f3ef] text-[#111111]' : 'text-[#6f6f6f]'}`}
          >
            Results & Proof
          </button>
          <button
            onClick={() => { setActiveTab('compare'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-2xl text-xs font-semibold ${activeTab === 'compare' ? 'bg-[#f5f3ef] text-[#111111]' : 'text-[#6f6f6f]'}`}
          >
            Pricing & Sprints
          </button>
          <button
            onClick={() => { setActiveTab('diagnostic'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between ${activeTab === 'diagnostic' ? 'bg-[#111111] text-white' : 'pill-peach'}`}
          >
            <span>Free Brand Audit</span>
            <Compass className="w-4 h-4 text-[#f28c38]" />
          </button>
          <button
            onClick={() => { setActiveTab('workspace'); setMobileMenuOpen(false); }}
            className="w-full text-left px-4 py-2.5 rounded-2xl text-xs font-bold pill-mint flex items-center justify-between"
          >
            <span>Client Operations Hub</span>
            <Layers className="w-4 h-4 text-[#1b4332]" />
          </button>
        </div>
      )}
    </header>
  );
};
