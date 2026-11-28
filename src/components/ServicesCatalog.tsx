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
        <h1 className="text-3xl sm:text-5xl font-serif italic text-[#111111] tracking-tight">
          Productised Launch Services
        </h1>
        <p className="text-sm text-[#6f6f6f] mt-2 font-light">
          Every service includes a strict Scope Contract. Inclusions and exclusions codified in writing before you commit.
        </p>
      </div>

      {/* Grid of All 9 Services in Taffy Light Mode */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map(service => {
          const isInCart = cart.some(i => i.service.id === service.id);

          const pillClass = {
            amber: 'pill-amber',
            sage: 'pill-mint',
            pink: 'pill-pink',
            blue: 'pill-blue',
            peach: 'pill-peach'
          }[service.badgeColor || 'amber'];

          return (
            <div 
              key={service.id}
              className="taffy-card p-6 flex flex-col justify-between taffy-card-hover group relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#6f6f6f] mb-3">
                  <span className={`uppercase px-2.5 py-0.5 rounded-full font-semibold text-[10px] ${pillClass}`}>
                    {service.category}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-[#111111] font-semibold">
                    <Star className="w-3.5 h-3.5 fill-[#f28c38] text-[#f28c38]" />
                    <span>{service.rating}</span>
                    <span className="text-[#888]">({service.reviewsCount})</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#111111] group-hover:text-[#f28c38] transition leading-snug">
                  {service.name}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm font-mono text-[#111111] font-bold">{service.priceRange}</span>
                  <span className="text-[#ccc]">•</span>
                  <span className="text-[11px] font-mono text-[#6f6f6f] flex items-center gap-1 font-medium">
                    <Clock className="w-3 h-3 text-[#f28c38]" />
                    {service.turnaround}
                  </span>
                </div>

                <p className="text-xs text-[#555555] mt-3 leading-relaxed font-light">
                  {service.tagline}
                </p>

                {/* Included Scope Highlights */}
                <div className="mt-5 pt-4 border-t border-[rgba(17,17,17,0.06)] space-y-2">
                  <span className="text-[10px] font-mono uppercase text-[#888888] font-semibold block">Key Scope:</span>
                  {service.included.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#333333]">
                      <Check className="w-3.5 h-3.5 text-[#3bb273] shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-4 border-t border-[rgba(17,17,17,0.06)] flex items-center gap-2">
                <button
                  onClick={() => setSelectedServiceForModal(service)}
                  className="flex-1 taffy-btn-light text-xs font-semibold py-2.5 text-center"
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
                      ? 'pill-mint font-bold' 
                      : 'taffy-btn-dark'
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
