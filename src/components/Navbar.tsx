import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Compass, Sparkles, Layers, Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { activeTab, setActiveTab, cart, setIsCartOpen, calculateTotal } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const total = calculateTotal();
  const itemCount = cart.length;

  return (
    <>
      {/* Top Taffy Announcement Ticker Bar */}
      <div className="bg-[#f5f4f0] border-b border-[rgba(17,17,17,0.06)] text-xs py-2 px-4 text-[#6f6f6f]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full pill-peach text-[11px] font-mono font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f28c38] animate-pulse"></span>
              Cohort Open
            </span>
            <span className="text-[#111111] font-medium text-[11px]">Q1 Launch Sprints:</span>
            <span className="hidden sm:inline text-[#6f6f6f] text-[11px]">Zero Scope Surprises • 100% Locked Scope Contracts • 14-Day Delivery</span>
          </div>

          <div className="flex items-center gap-3 shrink-0 text-[11px]">
            <span className="hidden md:flex items-center gap-1.5 text-[#1e3a29] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3bb273]"></span>
              Live: 4 Sprints Left
            </span>
            <button 
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="text-[#888888] hover:text-[#111111] underline transition"
            >
              Reset Demo
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar (Taffy Frosted Glass Light) */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[rgba(17,17,17,0.06)] shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
          {/* Brand Logo */}
          <div 
            onClick={() => {
              setActiveTab('storefront');
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#111111] text-white flex items-center justify-center transition-all duration-300 shadow-sm group-hover:scale-105">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f28c38" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                <polyline points="2 17 12 22 22 17"></polyline>
                <polyline points="2 12 12 17 22 12"></polyline>
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#111111] text-base tracking-tight font-sans">
                  Intent <span className="text-[#f28c38]">Commerce</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] font-mono uppercase pill-mint px-2 py-0.5 rounded-full font-semibold">
                  D2C Store
                </span>
              </div>
              <span className="text-[11px] text-[#888] block -mt-0.5 font-sans">
                Productised Brand Engine
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links (Pill Style from Taffy Light) */}
          <div className="hidden lg:flex items-center gap-1 bg-[#f4f3f0] border border-[rgba(17,17,17,0.06)] p-1 rounded-full shadow-inner">
            <button
              onClick={() => setActiveTab('storefront')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeTab === 'storefront' 
                  ? 'bg-white text-[#111111] font-semibold shadow-sm' 
                  : 'text-[#6f6f6f] hover:text-[#111111]'
              }`}
            >
              Shop All
            </button>
            <button
              onClick={() => setActiveTab('diagnostic')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
                activeTab === 'diagnostic' 
                  ? 'bg-[#111111] text-white font-semibold shadow-sm' 
                  : 'text-[#6f6f6f] hover:text-[#111111]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              Launch Diagnostic
            </button>
            <button
              onClick={() => setActiveTab('services')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeTab === 'services' 
                  ? 'bg-white text-[#111111] font-semibold shadow-sm' 
                  : 'text-[#6f6f6f] hover:text-[#111111]'
              }`}
            >
              Services (9)
            </button>
            <button
              onClick={() => setActiveTab('compare')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeTab === 'compare' 
                  ? 'bg-white text-[#111111] font-semibold shadow-sm' 
                  : 'text-[#6f6f6f] hover:text-[#111111]'
              }`}
            >
              Bundles & Compare
            </button>
            <button
              onClick={() => setActiveTab('proof')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeTab === 'proof' 
                  ? 'bg-white text-[#111111] font-semibold shadow-sm' 
                  : 'text-[#6f6f6f] hover:text-[#111111]'
              }`}
            >
              Reviews & Proof
            </button>
            <button
              onClick={() => setActiveTab('workspace')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
                activeTab === 'workspace' 
                  ? 'pill-mint font-semibold shadow-sm' 
                  : 'text-[#1e3a29] hover:bg-[#cfe8da]/50'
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
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold pill-peach px-4 py-2 rounded-full transition-all hover:brightness-95"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Audit My Brand
            </button>

            {/* Dewly-Style Cart Bag Trigger in Taffy Light Mode */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2.5 bg-[#111111] hover:bg-[#262626] text-white px-4 py-2.5 rounded-full text-xs font-medium transition-all group shadow-[0px_8px_20px_rgba(0,0,0,0.14)]"
              aria-label="Open Cart"
            >
              <ShoppingBag className="w-4 h-4 text-[#f28c38] group-hover:scale-110 transition-transform" />
              <span className="hidden md:inline font-mono text-[11px] text-[#f5f5f5]">
                {itemCount === 0 ? 'Bag Empty' : `₹${(total.min / 1000).toFixed(0)}k–${(total.max / 1000).toFixed(0)}k`}
              </span>
              {itemCount > 0 && (
                <span className="bg-[#f28c38] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center font-mono">
                  {itemCount}
                </span>
              )}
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
              Shop All Services
            </button>
            <button
              onClick={() => { setActiveTab('diagnostic'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between ${activeTab === 'diagnostic' ? 'bg-[#111111] text-white' : 'text-[#111111] bg-[#fef0e3]'}`}
            >
              <span>Launch Diagnostic (2 Mins)</span>
              <Compass className="w-4 h-4" />
            </button>
            <button
              onClick={() => { setActiveTab('services'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium ${activeTab === 'services' ? 'bg-[#f4f3f0] text-[#111111] font-semibold' : 'text-[#6f6f6f]'}`}
            >
              Full Service Catalog (9)
            </button>
            <button
              onClick={() => { setActiveTab('compare'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium ${activeTab === 'compare' ? 'bg-[#f4f3f0] text-[#111111] font-semibold' : 'text-[#6f6f6f]'}`}
            >
              Package Bundles
            </button>
            <button
              onClick={() => { setActiveTab('proof'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium ${activeTab === 'proof' ? 'bg-[#f4f3f0] text-[#111111] font-semibold' : 'text-[#6f6f6f]'}`}
            >
              Customer Reviews & Proof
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
    </>
  );
};
