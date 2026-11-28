import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Check, ShieldAlert, Sparkles, UserCheck, Clock, Plus } from 'lucide-react';

export const ScopeModal: React.FC = () => {
  const { selectedServiceForModal, setSelectedServiceForModal, addToCart, cart } = useApp();

  if (!selectedServiceForModal) return null;
  const s = selectedServiceForModal;
  const isInCart = cart.some(i => i.service.id === s.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        onClick={() => setSelectedServiceForModal(null)}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      ></div>

      {/* Modal Box */}
      <div className="relative bg-[#141414] border border-[#2e2e2e] rounded-2xl max-w-2xl w-full p-6 sm:p-8 text-white z-10 shadow-2xl my-8">
        {/* Close Button */}
        <button 
          onClick={() => setSelectedServiceForModal(null)}
          className="absolute top-5 right-5 text-[#888] hover:text-white p-1 rounded-lg hover:bg-[#222] transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-mono uppercase bg-[#F24E1E]/15 text-[#FF6E42] border border-[#F24E1E]/30 px-2 py-0.5 rounded font-semibold">
              Scope Contract
            </span>
            <span className="text-xs text-[#888] flex items-center gap-1 font-mono">
              <Clock className="w-3.5 h-3.5 text-[#666]" />
              {s.turnaround}
            </span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">{s.name}</h2>
          <p className="text-sm font-mono text-[#F24E1E] font-semibold mt-1">{s.priceRange} (Indicative)</p>
          <p className="text-xs text-[#aaa] mt-2.5 leading-relaxed">{s.businessOutcome}</p>
        </div>

        {/* Scope Contract Columns */}
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {/* Included */}
          <div className="bg-[#181818] border border-[#2a2a2a] rounded-xl p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#22c55e] uppercase tracking-wider mb-3">
              <Check className="w-4 h-4 stroke-[2.5]" />
              Explicitly Included
            </div>
            <ul className="space-y-2 text-xs text-[#ccc]">
              {s.included.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#22c55e] font-bold text-sm leading-none mt-0.5">•</span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Excluded */}
          <div className="bg-[#181818] border border-[#2a2a2a] rounded-xl p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#ef4444] uppercase tracking-wider mb-3">
              <ShieldAlert className="w-4 h-4 stroke-[2.5]" />
              Explicitly Excluded
            </div>
            <ul className="space-y-2 text-xs text-[#999]">
              {s.excluded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#ef4444] font-bold text-sm leading-none mt-0.5">×</span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Specialist & Revisions */}
        <div className="bg-[#1b1b1b] border border-[#262626] rounded-xl p-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#F24E1E]/20 text-[#F24E1E] flex items-center justify-center font-bold text-xs">
              <UserCheck className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] text-[#777] block uppercase font-mono tracking-wider">Lead Specialist</span>
              <span className="text-xs font-semibold text-white">{s.leadSpecialist}</span>
            </div>
          </div>
          <div className="text-right sm:text-right">
            <span className="text-[11px] text-[#777] block uppercase font-mono tracking-wider">Revision Contract</span>
            <span className="text-xs font-semibold text-[#f5f5f5]">2 Full Rounds Included</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={() => setSelectedServiceForModal(null)}
            className="px-4 py-2.5 rounded-lg text-xs font-semibold text-[#888] hover:text-white transition"
          >
            Close
          </button>
          <button
            onClick={() => {
              addToCart(s);
              setSelectedServiceForModal(null);
            }}
            className="flex items-center gap-2 bg-[#F24E1E] hover:bg-[#FF6E42] text-white px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition shadow-lg shadow-[#F24E1E]/20"
          >
            <Plus className="w-4 h-4" />
            {isInCart ? 'Already in Roadmap Cart' : 'Add to Launch Roadmap'}
          </button>
        </div>
      </div>
    </div>
  );
};
