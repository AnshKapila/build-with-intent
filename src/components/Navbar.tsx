import React from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, ArrowUpRight, Compass, ShieldCheck, Sparkles, SlidersHorizontal, Layers } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { activeTab, setActiveTab, cart, setIsCartOpen, calculateTotal } = useApp();
  const total = calculateTotal();
  const itemCount = cart.length;

  return (
    <>
      {/* Prototype Announcement Bar */}
      <div className="bg-[#141414] border-b border-[#282828] text-xs py-2 px-4 text-[#9e9e9e]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#F24E1E] animate-pulse"></span>
            <span className="font-mono text-[#f5f5f5] font-medium">Build & Yap Prototype</span>
            <span className="hidden sm:inline text-[#666]">• In-Browser Problem Solver • Zero Paid AI APIs</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#F24E1E] font-medium hidden md:inline">For D2C & B2B Brand Owners</span>
            <button 
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="text-[#888] hover:text-[#fff] underline text-[11px] transition"
            >
              Reset Demo
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav className="sticky top-0 z-40 bg-[#0d0d0d]/90 backdrop-blur-md border-b border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('storefront')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded bg-[#1a1a1a] border border-[#333] group-hover:border-[#F24E1E] flex items-center justify-center transition duration-200">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F24E1E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                <polyline points="2 17 12 22 22 17"></polyline>
                <polyline points="2 12 12 17 22 12"></polyline>
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-base tracking-tight">Build with Intent</span>
                <span className="text-[10px] font-mono uppercase bg-[#F24E1E]/15 text-[#F24E1E] px-1.5 py-0.5 rounded border border-[#F24E1E]/30 font-semibold">D2C Engine</span>
              </div>
              <span className="text-[11px] text-[#666] block -mt-0.5 font-sans">by Intent Studios</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 bg-[#141414] border border-[#282828] p-1 rounded-full">
            <button
              onClick={() => setActiveTab('storefront')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${activeTab === 'storefront' ? 'bg-[#242424] text-white shadow-sm' : 'text-[#888] hover:text-[#ccc]'}`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveTab('diagnostic')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition ${activeTab === 'diagnostic' ? 'bg-[#F24E1E] text-white' : 'text-[#888] hover:text-[#ccc]'}`}
            >
              <Compass className="w-3.5 h-3.5" />
              Launch Diagnostic
            </button>
            <button
              onClick={() => setActiveTab('services')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${activeTab === 'services' ? 'bg-[#242424] text-white shadow-sm' : 'text-[#888] hover:text-[#ccc]'}`}
            >
              Services (9)
            </button>
            <button
              onClick={() => setActiveTab('compare')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${activeTab === 'compare' ? 'bg-[#242424] text-white shadow-sm' : 'text-[#888] hover:text-[#ccc]'}`}
            >
              Compare Lab
            </button>
            <button
              onClick={() => setActiveTab('proof')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${activeTab === 'proof' ? 'bg-[#242424] text-white shadow-sm' : 'text-[#888] hover:text-[#ccc]'}`}
            >
              Proof Board
            </button>
            <button
              onClick={() => setActiveTab('workspace')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center gap-1 transition ${activeTab === 'workspace' ? 'bg-[#22c55e] text-black font-semibold' : 'text-[#22c55e] hover:bg-[#22c55e]/10'}`}
            >
              <Layers className="w-3.5 h-3.5" />
              Client Hub
            </button>
          </div>

          {/* Right Action: Cart Drawer Trigger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('diagnostic')}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold bg-[#F24E1E]/15 hover:bg-[#F24E1E]/25 text-[#FF6E42] border border-[#F24E1E]/40 px-3.5 py-2 rounded-lg transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Audit Brand
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 bg-[#1a1a1a] hover:bg-[#242424] border border-[#333] px-3.5 py-2 rounded-lg text-white text-xs font-medium transition group"
            >
              <ShoppingBag className="w-4 h-4 text-[#F24E1E]" />
              <span className="hidden md:inline font-mono">₹{(total.min / 1000).toFixed(0)}k–{(total.max / 1000).toFixed(0)}k</span>
              {itemCount > 0 && (
                <span className="bg-[#F24E1E] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center font-mono">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};
