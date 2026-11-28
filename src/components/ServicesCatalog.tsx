import React from 'react';
import { useApp } from '../context/AppContext';
import { SERVICES } from '../data/catalog';
import { Check, Clock, Plus, UserCheck, Star, ShoppingBag } from 'lucide-react';

export const ServicesCatalog: React.FC = () => {
  const { setSelectedServiceForModal, addToCart, cart, setIsCartOpen } = useApp();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-mono uppercase text-[#f28c38] tracking-widest font-semibold block mb-1">
          ✦ The Service Marketplace
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif italic text-white tracking-tight">
          Productised Launch Services
        </h1>
        <p className="text-sm text-[#8a8a92] mt-2 font-light">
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
              className="bg-[#141417] border border-[#25252e] rounded-3xl p-6 flex flex-col justify-between taffy-card-hover group relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#8a8a92] mb-3">
                  <span className="uppercase bg-[#1a1a22] border border-[#2b2b36] px-2.5 py-0.5 rounded-full text-[#d4d4d8] font-semibold text-[10px]">
                    {service.category}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-[#f28c38]">
                    <Star className="w-3.5 h-3.5 fill-[#f28c38]" />
                    <span className="font-bold">{service.rating}</span>
                    <span className="text-[#666]">({service.reviewsCount})</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-[#f28c38] transition leading-snug">
                  {service.name}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm font-mono text-[#f28c38] font-bold">{service.priceRange}</span>
                  <span className="text-[#555]">•</span>
                  <span className="text-[11px] font-mono text-[#71717a] flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#f28c38]" />
                    {service.turnaround}
                  </span>
                </div>

                <p className="text-xs text-[#9e9eab] mt-3 leading-relaxed font-light">
                  {service.tagline}
                </p>

                {/* Included Scope Highlights */}
                <div className="mt-5 pt-4 border-t border-[#22222a] space-y-2">
                  <span className="text-[10px] font-mono uppercase text-[#71717a] font-semibold block">Key Scope:</span>
                  {service.included.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#c4c4cc]">
                      <Check className="w-3.5 h-3.5 text-[#b5d49a] shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-[#22222a] flex items-center gap-2">
                <button
                  onClick={() => setSelectedServiceForModal(service)}
                  className="flex-1 bg-[#1c1c24] hover:bg-[#252530] text-white text-xs font-semibold py-2.5 rounded-full transition border border-[#2e2e38] text-center"
                >
                  Scope Contract
                </button>
                <button
                  onClick={() => {
                    addToCart(service);
                    setIsCartOpen(true);
                  }}
                  className={`px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition ${
                    isInCart 
                      ? 'bg-[#19261a] text-[#b5d49a] border border-[#2d442e]' 
                      : 'bg-[#f28c38] hover:bg-[#ff9a47] text-black shadow-md shadow-[#f28c38]/20'
                  }`}
                  title="Add to Roadmap Bag"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isInCart ? 'Added' : 'Add'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
