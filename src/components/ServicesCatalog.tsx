import React from 'react';
import { useApp } from '../context/AppContext';
import { SERVICES } from '../data/catalog';
import { Check, Clock, Plus, UserCheck } from 'lucide-react';

export const ServicesCatalog: React.FC = () => {
  const { setSelectedServiceForModal, addToCart, cart } = useApp();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-[11px] font-mono uppercase text-[#F24E1E] tracking-widest font-semibold block mb-1">
          The Marketplace
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif italic text-white tracking-tight">
          Productised Services
        </h1>
        <p className="text-sm text-[#888] mt-2">
          Every service includes a strict Scope Contract. Inclusions and exclusions codified in writing before you commit.
        </p>
      </div>

      {/* Grid of All 9 Services */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map(service => {
          const isInCart = cart.some(i => i.service.id === service.id);

          return (
            <div 
              key={service.id}
              className="bg-[#141414] border border-[#262626] hover:border-[#383838] rounded-2xl p-6 flex flex-col justify-between transition group hover:-translate-y-1 duration-200"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono text-[#888] mb-3">
                  <span className="uppercase bg-[#1e1e1e] px-2 py-0.5 rounded text-[#aaa] font-semibold">
                    {service.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#666]" />
                    {service.turnaround}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-[#F24E1E] transition">
                  {service.name}
                </h3>
                <p className="text-sm font-mono text-[#F24E1E] font-semibold mt-1">{service.priceRange}</p>

                <p className="text-xs text-[#999] mt-3 leading-relaxed">
                  {service.tagline}
                </p>

                {/* Included Scope Highlights */}
                <div className="mt-5 pt-4 border-t border-[#222] space-y-2">
                  <span className="text-[10px] font-mono uppercase text-[#666] font-semibold block">Key Scope:</span>
                  {service.included.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#ccc]">
                      <Check className="w-3.5 h-3.5 text-[#22c55e] shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-[#222] flex items-center gap-2">
                <button
                  onClick={() => setSelectedServiceForModal(service)}
                  className="flex-1 bg-[#1e1e1e] hover:bg-[#282828] text-white text-xs font-semibold py-2.5 rounded-xl transition border border-[#2e2e2e]"
                >
                  Scope Contract
                </button>
                <button
                  onClick={() => addToCart(service)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1 transition ${
                    isInCart 
                      ? 'bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/40' 
                      : 'bg-[#F24E1E] hover:bg-[#FF6E42] text-white shadow-md shadow-[#F24E1E]/20'
                  }`}
                  title="Add to Roadmap Cart"
                >
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">{isInCart ? 'Added' : 'Add'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
