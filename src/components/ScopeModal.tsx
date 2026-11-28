import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Check, ShieldAlert, Sparkles, UserCheck, Clock, Plus, ShoppingBag } from 'lucide-react';

export const ScopeModal: React.FC = () => {
  const { selectedServiceForModal, setSelectedServiceForModal, addToCart, cart, setIsCartOpen } = useApp();

  if (!selectedServiceForModal) return null;
  const s = selectedServiceForModal;
  const isInCart = cart.some(i => i.service.id === s.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        onClick={() => setSelectedServiceForModal(null)}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
      ></div>

      {/* Modal Box in Taffy Light Mode */}
      <div className="relative bg-white border border-[rgba(17,17,17,0.09)] rounded-[32px] max-w-2xl w-full p-6 sm:p-8 text-[#111111] z-10 shadow-2xl my-8">
        {/* Close Button */}
        <button 
          onClick={() => setSelectedServiceForModal(null)}
          className="absolute top-5 right-5 text-[#888] hover:text-[#111111] p-2 rounded-full hover:bg-[#f4f3f0] transition"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-mono uppercase pill-peach px-3 py-0.5 rounded-full font-semibold">
              Locked Scope Contract
            </span>
            <span className="text-xs text-[#6f6f6f] flex items-center gap-1 font-mono">
              <Clock className="w-3.5 h-3.5 text-[#f28c38]" />
              {s.turnaround}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">{s.name}</h2>
          <p className="text-sm font-mono text-[#f28c38] font-bold mt-1">{s.priceRange} (Indicative)</p>
          <p className="text-xs text-[#555555] mt-2.5 leading-relaxed font-light">{s.businessOutcome}</p>
        </div>

        {/* Scope Contract Columns */}
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {/* Included in Taffy Mint */}
          <div className="bg-[#cfe8da]/40 border border-[#b8dcce] rounded-2xl p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#1e3a29] uppercase tracking-wider mb-3 font-mono">
              <Check className="w-4 h-4 stroke-[2.5]" />
              Explicitly Included
            </div>
            <ul className="space-y-2.5 text-xs text-[#1e3a29]">
              {s.included.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#3bb273] font-bold text-sm leading-none mt-0.5">•</span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Excluded in Taffy Pink */}
          <div className="bg-[#fde7ea]/50 border border-[#f8ccd3] rounded-2xl p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#6b2432] uppercase tracking-wider mb-3 font-mono">
              <ShieldAlert className="w-4 h-4 stroke-[2.5]" />
              Explicitly Excluded
            </div>
            <ul className="space-y-2.5 text-xs text-[#6b2432]">
              {s.excluded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#c92a2a] font-bold text-sm leading-none mt-0.5">×</span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Specialist & Revisions */}
        <div className="bg-[#fafaf8] border border-[rgba(17,17,17,0.06)] rounded-2xl p-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full pill-peach flex items-center justify-center font-bold text-xs">
              <UserCheck className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-[#888888] block uppercase font-mono tracking-wider">Lead Specialist</span>
              <span className="text-xs font-semibold text-[#111111]">{s.leadSpecialist}</span>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <span className="text-[10px] text-[#888888] block uppercase font-mono tracking-wider">Revision Protocol</span>
            <span className="text-xs font-semibold text-[#1e3a29]">2 Structured Rounds Included</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={() => setSelectedServiceForModal(null)}
            className="text-xs text-[#6f6f6f] hover:text-[#111111] px-4 py-2 transition"
          >
            Close
          </button>
          
          <button
            onClick={() => {
              if (!isInCart) addToCart(s);
              setSelectedServiceForModal(null);
              setIsCartOpen(true);
            }}
            className="taffy-btn-dark text-xs uppercase tracking-wider px-6 py-3 flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4 text-[#f28c38]" />
            <span>{isInCart ? 'In Bag (Open Bag)' : 'Add to Launch Bag'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
