import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Compass, Sparkles, Layers, ShieldCheck, Flame, ChevronRight, Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { activeTab, setActiveTab, cart, setIsCartOpen, calculateTotal } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const total = calculateTotal();
  const itemCount = cart.length;

  return (
    <>
      {/* Top E-Commerce Announcement Ticker Bar (Dewly & Taffy Style) */}
      <div className="bg-[#0f0f12] border-b border-[#222226] text-xs py-2 px-4 text-[#9a9a9a] transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#291e16] text-[#f28c38] text-[10px] font-mono font-medium border border-[#4a3022]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f28c38] animate-pulse"></span>
              Cohort Open
            </span>
            <span className="text-[#e2e2e6] font-medium text-[11px]">Q1 Launch Sprints:</span>
            <span className="hidden sm:inline text-[#8a8a92] text-[11px]">Zero Scope Surprises • 100% Locked Scope Contracts • 14-Day Delivery</span>
          </div>

          <div className="flex items-center gap-3 shrink-0 text-[11px]">
            <span className="hidden md:flex items-center gap-1 text-[#b5d49a]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b5d49a]"></span>
              Live: 4 Sprints Left
            </span>
            <button 
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="text-[#6f6f76] hover:text-[#f3f3f5] underline transition"
            >
              Reset Demo
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar (Taffy Glassmorphism) */}
      <nav className="sticky top-0 z-40 bg-[#0c0c0e]/90 backdrop-blur-xl border-b border-[#222226]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Brand Logo with Taffy Orange Spark */}
          <div 
            onClick={() => {
              setActiveTab('storefront');
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-9 h-9 rounded-xl bg-[#161619] border border-[#2b2b32] group-hover:border-[#f28c38] flex items-center justify-center transition-all duration-300 shadow-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f28c38" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                <polyline points="2 17 12 22 22 17"></polyline>
                <polyline points="2 12 12 17 22 12"></polyline>
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#f3f3f5] text-base tracking-tight font-sans">
                  Intent <span className="text-[#f28c38]">Commerce</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] font-mono uppercase bg-[#1f291e] text-[#b5d49a] border border-[#2d442e] px-1.5 py-0.5 rounded-full font-medium">
                  D2C Store
                </span>
              </div>
              <span className="text-[11px] text-[#71717a] block -mt-0.5 font-sans">
                Productised Brand Engine
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links (Pill Style from Taffy) */}
          <div className="hidden lg:flex items-center gap-1 bg-[#141416] border border-[#25252a] p-1 rounded-full shadow-inner">
            <button
              onClick={() => setActiveTab('storefront')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeTab === 'storefront' 
                  ? 'bg-[#26262c] text-white shadow-sm' 
                  : 'text-[#9a9a9a] hover:text-white'
              }`}
            >
              Shop All
            </button>
            <button
              onClick={() => setActiveTab('diagnostic')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
                activeTab === 'diagnostic' 
                  ? 'bg-[#f28c38] text-black font-semibold shadow-md shadow-[#f28c38]/20' 
                  : 'text-[#9a9a9a] hover:text-white'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              Launch Diagnostic
            </button>
            <button
              onClick={() => setActiveTab('services')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeTab === 'services' 
                  ? 'bg-[#26262c] text-white shadow-sm' 
                  : 'text-[#9a9a9a] hover:text-white'
              }`}
            >
              Services (9)
            </button>
            <button
              onClick={() => setActiveTab('compare')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeTab === 'compare' 
                  ? 'bg-[#26262c] text-white shadow-sm' 
                  : 'text-[#9a9a9a] hover:text-white'
              }`}
            >
              Bundles & Compare
            </button>
            <button
              onClick={() => setActiveTab('proof')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeTab === 'proof' 
                  ? 'bg-[#26262c] text-white shadow-sm' 
                  : 'text-[#9a9a9a] hover:text-white'
              }`}
            >
              Reviews & Proof
            </button>
            <button
              onClick={() => setActiveTab('workspace')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
                activeTab === 'workspace' 
                  ? 'bg-[#b5d49a] text-black font-semibold shadow-sm' 
                  : 'text-[#b5d49a] hover:bg-[#b5d49a]/10'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Client Hub
            </button>
          </div>

          {/* Right Action: Diagnostic Trigger & E-Commerce Cart Bag */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setActiveTab('diagnostic')}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold bg-[#291e16] hover:bg-[#38261a] text-[#f28c38] border border-[#4a3022] px-3.5 py-2 rounded-full transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Audit My Brand
            </button>

            {/* Dewly-Style Cart Bag Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2.5 bg-[#18181c] hover:bg-[#222228] border border-[#2c2c34] px-4 py-2 rounded-full text-white text-xs font-medium transition-all group shadow-sm hover:border-[#f28c38]/40"
              aria-label="Open Cart"
            >
              <ShoppingBag className="w-4 h-4 text-[#f28c38] group-hover:scale-110 transition-transform" />
              <span className="hidden md:inline font-mono text-[11px] text-[#d4d4d8]">
                {itemCount === 0 ? 'Bag Empty' : `₹${(total.min / 1000).toFixed(0)}k–${(total.max / 1000).toFixed(0)}k`}
              </span>
              {itemCount > 0 && (
                <span className="bg-[#f28c38] text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center font-mono">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#9a9a9a] hover:text-white rounded-lg bg-[#18181c] border border-[#2b2b32]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#111114] border-b border-[#25252a] px-4 py-4 space-y-2">
            <button
              onClick={() => { setActiveTab('storefront'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium ${activeTab === 'storefront' ? 'bg-[#222228] text-white' : 'text-[#9a9a9a]'}`}
            >
              Shop All Services
            </button>
            <button
              onClick={() => { setActiveTab('diagnostic'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium flex items-center justify-between ${activeTab === 'diagnostic' ? 'bg-[#f28c38] text-black font-semibold' : 'text-[#f28c38]'}`}
            >
              <span>Launch Diagnostic (2 Mins)</span>
              <Compass className="w-4 h-4" />
            </button>
            <button
              onClick={() => { setActiveTab('services'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium ${activeTab === 'services' ? 'bg-[#222228] text-white' : 'text-[#9a9a9a]'}`}
            >
              Full Service Catalog (9)
            </button>
            <button
              onClick={() => { setActiveTab('compare'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium ${activeTab === 'compare' ? 'bg-[#222228] text-white' : 'text-[#9a9a9a]'}`}
            >
              Package Bundles
            </button>
            <button
              onClick={() => { setActiveTab('proof'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium ${activeTab === 'proof' ? 'bg-[#222228] text-white' : 'text-[#9a9a9a]'}`}
            >
              Customer Reviews & Proof
            </button>
            <button
              onClick={() => { setActiveTab('workspace'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold text-[#b5d49a] bg-[#1a261b] border border-[#2d422e] flex items-center justify-between`}
            >
              <span>Client Hub (Workspace)</span>
              <Layers className="w-4 h-4" />
            </button>
          </div>
        )}
      </nav>
    </>
  );
};
