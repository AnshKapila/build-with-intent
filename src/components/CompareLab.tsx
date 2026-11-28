import React from 'react';
import { useApp } from '../context/AppContext';
import { Check, X, ArrowRight, ShieldCheck, ShoppingBag } from 'lucide-react';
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
        <span className="text-[11px] font-mono uppercase text-[#F24E1E] tracking-widest font-semibold block mb-1">
          Side-By-Side Transparency
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif italic text-white tracking-tight">
          Compare Launch Packages
        </h1>
        <p className="text-sm text-[#888] mt-2">
          Compare deliverables, turnarounds, and scope boundaries so you pick the exact tier that fits your runway.
        </p>
      </div>

      {/* 3-Column Matrix */}
      <div className="grid lg:grid-cols-3 gap-6">
        {tiers.map(t => (
          <div 
            key={t.id}
            className={`bg-[#141414] rounded-2xl p-6 sm:p-7 flex flex-col justify-between border transition duration-300 relative ${
              t.badge 
                ? 'border-[#F24E1E] shadow-2xl shadow-[#F24E1E]/10 bg-gradient-to-b from-[#181818] to-[#141414]' 
                : 'border-[#282828] hover:border-[#383838]'
            }`}
          >
            {t.badge && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#F24E1E] text-white font-mono text-[10px] uppercase font-bold px-3 py-1 rounded-full tracking-wider shadow">
                {t.badge}
              </span>
            )}

            <div>
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="font-bold text-xl text-white tracking-tight">{t.name}</h3>
                <span className="text-xs font-mono text-[#888]">{t.turnaround}</span>
              </div>
              <p className="text-xs text-[#999] leading-relaxed mb-4">{t.tagline}</p>
              
              <div className="bg-[#1a1a1a] border border-[#2b2b2b] rounded-xl p-3.5 mb-6">
                <span className="text-[11px] text-[#777] block uppercase font-mono tracking-wider">Indicative Investment</span>
                <span className="font-mono text-xl font-bold text-[#F24E1E]">{t.price}</span>
              </div>

              {/* Feature Checklist */}
              <div className="space-y-2.5 pt-2 border-t border-[#222]">
                <span className="text-[11px] font-mono uppercase text-[#777] font-semibold block mb-3">Included Scope:</span>
                {t.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs">
                    {feat.included ? (
                      <Check className="w-4 h-4 text-[#22c55e] shrink-0 stroke-[2.5]" />
                    ) : (
                      <X className="w-4 h-4 text-[#555] shrink-0" />
                    )}
                    <span className={feat.included ? 'text-[#ddd]' : 'text-[#666] line-through'}>
                      {feat.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#222]">
              <p className="text-[11px] text-[#777] italic mb-4 leading-normal">
                Best fit: {t.recommendedFor}
              </p>
              <button
                onClick={() => handleSelectTier(t.id)}
                className={`w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-2 ${
                  t.badge 
                    ? 'bg-[#F24E1E] hover:bg-[#FF6E42] text-white shadow-lg shadow-[#F24E1E]/20' 
                    : 'bg-[#222] hover:bg-[#282828] text-white border border-[#333]'
                }`}
              >
                <span>Select {t.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
