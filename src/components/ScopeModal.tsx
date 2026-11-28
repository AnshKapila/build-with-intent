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
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
      ></div>

      {/* Modal Box */}
      <div className="relative bg-[#121215] border border-[#262630] rounded-3xl max-w-2xl w-full p-6 sm:p-8 text-white z-10 shadow-2xl my-8">
        {/* Close Button */}
        <button 
          onClick={() => setSelectedServiceForModal(null)}
          className="absolute top-5 right-5 text-[#888] hover:text-white p-2 rounded-full hover:bg-[#202028] transition"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-mono uppercase bg-[#291e16] text-[#f28c38] border border-[#4a3022] px-2.5 py-0.5 rounded-full font-semibold">
              Locked Scope Contract
            </span>
            <span className="text-xs text-[#8a8a92] flex items-center gap-1 font-mono">
              <Clock className="w-3.5 h-3.5 text-[#f28c38]" />
              {s.turnaround}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{s.name}</h2>
          <p className="text-sm font-mono text-[#f28c38] font-bold mt-1">{s.priceRange} (Indicative)</p>
          <p className="text-xs text-[#a1a1aa] mt-2.5 leading-relaxed font-light">{s.businessOutcome}</p>
        </div>

        {/* Scope Contract Columns */}
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {/* Included */}
          <div className="bg-[#141d16] border border-[#233825] rounded-2xl p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#b5d49a] uppercase tracking-wider mb-3 font-mono">
              <Check className="w-4 h-4 stroke-[2.5]" />
              Explicitly Included
            </div>
            <ul className="space-y-2.5 text-xs text-[#d1d1db]">
              {s.included.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#b5d49a] font-bold text-sm leading-none mt-0.5">•</span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Excluded */}
          <div className="bg-[#20151a] border border-[#3d1f2a] rounded-2xl p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#ffa2b4] uppercase tracking-wider mb-3 font-mono">
              <ShieldAlert className="w-4 h-4 stroke-[2.5]" />
              Explicitly Excluded
            </div>
            <ul className="space-y-2.5 text-xs text-[#9e9eab]">
              {s.excluded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#ffa2b4] font-bold text-sm leading-none mt-0.5">×</span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Specialist & Revisions */}
        <div className="bg-[#16161b] border border-[#24242e] rounded-2xl p-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#291e16] text-[#f28c38] border border-[#4a3022] flex items-center justify-center font-bold text-xs">
              <UserCheck className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] text-[#71717a] block uppercase font-mono tracking-wider">Lead Specialist</span>
              <span className="text-xs font-semibold text-white">{s.leadSpecialist}</span>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <span className="text-[10px] text-[#71717a] block uppercase font-mono tracking-wider">Revision Protocol</span>
            <span className="text-xs font-semibold text-[#b5d49a]">2 Structured Rounds Included</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={() => setSelectedServiceForModal(null)}
            className="text-xs text-[#8a8a92] hover:text-white px-4 py-2 transition"
          >
            Close
          </button>
          
          <button
            onClick={() => {
              if (!isInCart) addToCart(s);
              setSelectedServiceForModal(null);
              setIsCartOpen(true);
            }}
            className="bg-[#f28c38] hover:bg-[#ff9a47] text-black font-semibold text-xs uppercase tracking-wider px-6 py-2.5 rounded-full transition flex items-center gap-2 shadow-lg shadow-[#f28c38]/20"
          >
            <ShoppingBag className="w-4 h-4 text-black" />
            <span>{isInCart ? 'In Bag (Open Bag)' : 'Add to Launch Bag'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
