import React from 'react';
import { useApp } from '../context/AppContext';
import { Check, X, ShoppingBag } from 'lucide-react';
import { SERVICES } from '../data/catalog';
import { SectionHeading } from './taffy/SectionHeading';
import { Badge } from './taffy/Badge';
import { Button } from './taffy/Button';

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
        { name: 'Custom Headless or Advanced Storefront', included: true },
        { name: '1-Click Mobile UPI Checkout', included: true },
        { name: '30+ Studio Photography Deliverables', included: true },
        { name: 'Full Physical Studio Shoot', included: true },
        { name: 'Outer Packaging + Container Dielines', included: true },
        { name: '3 High-Hook UGC Video Reels', included: true },
        { name: 'WhatsApp Retention Engine', included: true }
      ],
      recommendedFor: 'Funded ventures and category leaders needing an uncompromising flagship presence.'
    }
  ];

  const handleSelectTier = (tierId: string) => {
    let serviceIds: string[] = [];
    if (tierId === 'tier-starter') {
      serviceIds = ['srv-logo-quick', 'srv-b2b-web', 'srv-ai-packshots'];
    } else if (tierId === 'tier-growth') {
      serviceIds = ['srv-brand-pivot', 'srv-shopify-web', 'srv-packaging', 'srv-whatsapp-ret'];
    } else {
      serviceIds = ['srv-brand-pivot', 'srv-shopify-web', 'srv-studio-shoot', 'srv-video-ads', 'srv-packaging', 'srv-whatsapp-ret'];
    }

    serviceIds.forEach(id => {
      const s = SERVICES.find(srv => srv.id === id);
      if (s) addToCart(s);
    });
    setIsCartOpen(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Header */}
      <SectionHeading
        eyebrow="Pricing & Packages"
        titlePrimary="Simple monthly"
        titleSerifAccent="plans"
        description="Compare deliverables, turnarounds, and scope boundaries so you pick the exact tier that fits your runway."
        showSparkle
      />

      {/* 3-Column Matrix */}
      <div className="grid lg:grid-cols-3 gap-6">
        {tiers.map(t => (
          <div 
            key={t.id}
            className={`taffy-card p-6 sm:p-8 flex flex-col justify-between transition-all relative ${
              t.badge 
                ? 'border-[#f28c38] shadow-[0_24px_60px_-15px_rgba(242,140,56,0.15)] bg-gradient-to-b from-white to-[#fff9f4]' 
                : 'hover:border-black/20'
            }`}
          >
            {t.badge && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 btn-taffy-dark text-[10px] font-bold uppercase px-4 py-1 shadow-md">
                {t.badge}
              </span>
            )}

            <div>
              <div className="flex items-center justify-between text-xs text-[#6f6f6f] mb-2">
                <Badge variant="peach">{t.turnaround} Sprint</Badge>
                <span className="text-[#1b4332] font-semibold">Fixed Scope</span>
              </div>

              <h3 className="text-2xl font-bold text-[#111111]">{t.name}</h3>
              <p className="text-base font-bold text-[#f28c38] mt-1">{t.price}</p>
              <p className="text-xs text-[#6f6f6f] mt-3 leading-relaxed font-light">{t.tagline}</p>

              {/* Included Services Tags */}
              <div className="mt-4 pt-3 border-t border-black/6 flex flex-wrap gap-1.5">
                {t.services.map((srv, idx) => (
                  <span key={idx} className="text-[10px] bg-[#f5f3ef] text-[#111111] border border-black/6 px-2.5 py-0.5 rounded-full font-medium">
                    {srv}
                  </span>
                ))}
              </div>

              {/* Feature Matrix Checkmarks */}
              <div className="mt-6 pt-4 border-t border-black/6 space-y-2.5">
                {t.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs">
                    <span className={feat.included ? 'text-[#111111] font-medium' : 'text-[#999999] line-through'}>
                      {feat.name}
                    </span>
                    {feat.included ? (
                      <Check className="w-4 h-4 text-[#3bb273] shrink-0" />
                    ) : (
                      <X className="w-4 h-4 text-[#bbb] shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Card Action */}
            <div className="mt-8 pt-4 border-t border-black/6">
              <p className="text-[11px] text-[#888888] mb-4 italic leading-relaxed">
                "{t.recommendedFor}"
              </p>

              <Button
                variant={t.badge ? 'dark' : 'light'}
                size="md"
                onClick={() => handleSelectTier(t.id)}
                icon={<ShoppingBag className="w-3.5 h-3.5 text-[#f28c38]" />}
                className="w-full"
              >
                Select & Add to Bag
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
