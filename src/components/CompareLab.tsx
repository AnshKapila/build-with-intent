import React from 'react';
import { useApp } from '../context/AppContext';
import { Check, X, ArrowRight, ShieldCheck, ShoppingBag, Sparkles } from 'lucide-react';
import { SERVICES } from '../data/catalog';

export const CompareLab: React.FC = () => {
  const { addToCart, setIsCartOpen } = useApp();

  const tiers = [
    {
      id: 'tier-starter',
      name: 'Starter MVP Launch',
      price: '₹35,000 – ₹45,000',
      turnaround: '2 Weeks',
      tagline: 'When you need to get live fast and validate customer product-market fit.',
      services: ['Identity Sprint & Vector Logo', 'B2B or Simple 5-Page Store', 'AI Packshot Texture Lab'],
      features: [
        { name: 'Core Vector Logo & Favicon', included: true },
        { name: 'Custom Brand Guidelines PDF', included: false },
        { name: '5-Page High-Speed Storefront', included: true },
        { name: '1-Click UPI & Razorpay Setup', included: true },
        { name: '10 AI Product Texture Visuals', included: true },
        { name: 'Full Physical Studio Shoot', included: false },
        { name: 'Packaging Dieline Layouts', included: false },
        { name: 'UGC Video Ad Reels', included: false },
        { name: 'WhatsApp Retention Engine', included: false }
      ],
      recommendedFor: 'Bootstrap founders testing demand before ordering large inventory batches.'
    },
    {
      id: 'tier-growth',
      name: 'D2C Growth Sprint',
      price: '₹75,000 – ₹95,000',
      turnaround: '3.5 Weeks',
      badge: 'Most Popular',
      tagline: 'The complete launch stack engineered for beauty, skincare & consumer D2C.',
      services: ['Brand Pivot & Positioning', 'D2C Storefront', 'Packaging Dielines', 'AI Creative Lab', 'WhatsApp Retention'],
      features: [
        { name: 'Core Vector Logo & Favicon', included: true },
        { name: 'Custom Brand Guidelines PDF', included: true },
        { name: '8-Section High-Speed Storefront', included: true },
        { name: '1-Click UPI & Razorpay Setup', included: true },
        { name: '20 AI Product Texture Visuals', included: true },
        { name: 'Full Physical Studio Shoot', included: false },
        { name: 'Packaging Dieline Layouts', included: true },
        { name: 'UGC Video Ad Reels', included: false },
        { name: 'WhatsApp Retention Engine', included: true }
      ],
      recommendedFor: 'Serious consumer brands ready to start shipping orders and driving Meta ad traffic.'
    },
    {
      id: 'tier-scale',
      name: 'Category Dominance',
      price: '₹1,40,000 – ₹1,80,000',
      turnaround: '5 Weeks',
      tagline: 'Undeniable visual luxury, physical studio photography, and video ad velocity.',
      services: ['Complete Rebrand', 'D2C Storefront', 'Real Studio Shoot', 'UGC Video Ads', 'Packaging', 'WhatsApp Engine'],
      features: [
        { name: 'Core Vector Logo & Favicon', included: true },
        { name: 'Custom Brand Guidelines PDF', included: true },
        { name: 'Custom Storefront + Upsells', included: true },
        { name: '1-Click UPI & Razorpay Setup', included: true },
        { name: '20 AI Product Texture Visuals', included: true },
        { name: 'Full Physical Studio Shoot (15 Masters)', included: true },
        { name: 'Packaging Dieline Layouts', included: true },
        { name: '4 Scripted UGC Video Ad Reels', included: true },
        { name: 'WhatsApp Retention Engine', included: true }
      ],
      recommendedFor: 'Funded brands and premium product lines that cannot afford to look second-rate.'
    }
  ];

  const handleSelectTier = (tierId: string) => {
    if (tierId === 'tier-starter') {
      const s1 = SERVICES.find(s => s.id === 'srv-logo-quick');
      const s2 = SERVICES.find(s => s.id === 'srv-ecom-web');
      if (s1 && s2) {
        addToCart(s1);
        addToCart(s2);
      }
    } else if (tierId === 'tier-growth') {
      const s1 = SERVICES.find(s => s.id === 'srv-logo-quick');
      const s2 = SERVICES.find(s => s.id === 'srv-packaging');
      const s3 = SERVICES.find(s => s.id === 'srv-ecom-web');
      const s4 = SERVICES.find(s => s.id === 'srv-whatsapp-ret');
      if (s1 && s2 && s3 && s4) {
        addToCart(s1);
        addToCart(s2);
        addToCart(s3);
        addToCart(s4);
      }
    } else {
      SERVICES.forEach(s => addToCart(s));
    }
    setIsCartOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-mono uppercase text-[#f28c38] tracking-widest font-semibold block mb-1">
          ✦ Transparent Package Architecture
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif italic text-white tracking-tight">
          Compare Launch Packages
        </h1>
        <p className="text-sm text-[#8a8a92] mt-2 font-light">
          Compare deliverables, turnarounds, and scope boundaries so you pick the exact tier that fits your runway.
        </p>
      </div>

      {/* 3-Column Matrix */}
      <div className="grid lg:grid-cols-3 gap-6">
        {tiers.map(t => (
          <div 
            key={t.id}
            className={`bg-[#141417] rounded-3xl p-6 sm:p-8 flex flex-col justify-between border transition duration-300 relative shadow-xl ${
              t.badge 
                ? 'border-[#f28c38] shadow-2xl shadow-[#f28c38]/10 bg-gradient-to-b from-[#191920] to-[#141417]' 
                : 'border-[#25252e] hover:border-[#383844]'
            }`}
          >
            {t.badge && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#f28c38] text-black text-[10px] font-bold font-mono uppercase px-3 py-0.5 rounded-full shadow-md">
                {t.badge}
              </span>
            )}

            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#8a8a92] mb-2">
                <span className="uppercase text-[#f28c38] font-semibold">{t.turnaround} Sprint</span>
                <span className="text-[#b5d49a]">Fixed Scope</span>
              </div>

              <h3 className="text-2xl font-bold text-white">{t.name}</h3>
              <p className="text-sm font-mono text-[#f28c38] font-bold mt-1">{t.price}</p>
              <p className="text-xs text-[#9e9eab] mt-3 leading-relaxed font-light">{t.tagline}</p>

              {/* Included Services Tags */}
              <div className="mt-4 pt-3 border-t border-[#22222a] flex flex-wrap gap-1.5">
                {t.services.map((srv, idx) => (
                  <span key={idx} className="text-[10px] font-mono bg-[#1c1c24] text-[#d4d4d8] border border-[#2b2b36] px-2 py-0.5 rounded-full">
                    {srv}
                  </span>
                ))}
              </div>

              {/* Feature Matrix Checkmarks */}
              <div className="mt-6 pt-4 border-t border-[#22222a] space-y-2.5">
                {t.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <span className={feat.included ? 'text-[#e4e4e7]' : 'text-[#666] line-through'}>
                      {feat.name}
                    </span>
                    {feat.included ? (
                      <Check className="w-4 h-4 text-[#b5d49a] shrink-0" />
                    ) : (
                      <X className="w-4 h-4 text-[#555] shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Card Action */}
            <div className="mt-8 pt-4 border-t border-[#22222a]">
              <p className="text-[11px] text-[#71717a] mb-4 italic leading-relaxed">
                "{t.recommendedFor}"
              </p>

              <button
                onClick={() => handleSelectTier(t.id)}
                className={`w-full py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                  t.badge 
                    ? 'bg-[#f28c38] hover:bg-[#ff9a47] text-black shadow-lg shadow-[#f28c38]/20' 
                    : 'bg-[#1c1c24] hover:bg-[#252530] text-white border border-[#2e2e3a]'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Select & Add to Bag</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
