import React from 'react';
import { Heart, Play, ShoppingBag, Eye, TrendingUp } from 'lucide-react';
import { Badge } from './Badge';

export interface FanCardItem {
  id: string;
  brand: string;
  handle: string;
  platform: 'Shopify' | 'Headless' | 'D2C Next.js' | 'WooCommerce';
  badgeVariant: 'mint' | 'peach' | 'lilac' | 'sky' | 'pink';
  imageUrl: string;
  metric: string;
  metricLabel: string;
  rotationDeg: number;
  zIndex: number;
}

const defaultCards: FanCardItem[] = [
  {
    id: '1',
    brand: 'Halcyon Skin',
    handle: '@halcyonskin',
    platform: 'Shopify',
    badgeVariant: 'peach',
    imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80',
    metric: '4.8x ROAS',
    metricLabel: 'PDP Redesign',
    rotationDeg: -12,
    zIndex: 10
  },
  {
    id: '2',
    brand: 'Bramble Coffee',
    handle: '@bramblecoffee',
    platform: 'Headless',
    badgeVariant: 'mint',
    imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=700&q=80',
    metric: '+68% AOV',
    metricLabel: 'Sub Club Bundle',
    rotationDeg: -6,
    zIndex: 20
  },
  {
    id: '3',
    brand: 'Forma Fitness',
    handle: '@formafitness',
    platform: 'Shopify',
    badgeVariant: 'lilac',
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=700&q=80',
    metric: '4.2% CVR',
    metricLabel: 'Mobile Express',
    rotationDeg: 0,
    zIndex: 30
  },
  {
    id: '4',
    brand: 'Juniper & Co',
    handle: '@juniperandco',
    platform: 'D2C Next.js',
    badgeVariant: 'sky',
    imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=80',
    metric: '1.2s Load',
    metricLabel: 'Speed Architecture',
    rotationDeg: 6,
    zIndex: 20
  },
  {
    id: '5',
    brand: 'Vela Studio',
    handle: '@velastudio',
    platform: 'Shopify',
    badgeVariant: 'pink',
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=700&q=80',
    metric: '+142% GMV',
    metricLabel: 'Global Checkout',
    rotationDeg: 12,
    zIndex: 10
  }
];

export const MediaFan: React.FC<{ cards?: FanCardItem[] }> = ({ cards = defaultCards }) => {
  return (
    <div className="relative w-full max-w-5xl mx-auto py-12 px-4 flex items-center justify-center min-h-[460px] sm:min-h-[520px]">
      <div className="flex items-center justify-center -space-x-12 sm:-space-x-16 md:-space-x-20 overflow-visible py-8">
        {cards.map((card) => (
          <div
            key={card.id}
            style={{
              transform: `rotate(${card.rotationDeg}deg)`,
              zIndex: card.zIndex,
            }}
            className="group relative w-[170px] sm:w-[210px] md:w-[240px] aspect-[9/14] rounded-2xl sm:rounded-3xl p-2.5 bg-white border border-black/10 shadow-[0_16px_36px_rgba(0,0,0,0.08)] transition-all duration-300 hover:rotate-0 hover:scale-108 hover:z-40 hover:shadow-[0_24px_50px_rgba(0,0,0,0.14)] cursor-pointer"
          >
            {/* Card inner image container */}
            <div className="relative w-full h-full rounded-xl sm:rounded-2xl overflow-hidden bg-neutral-100 flex flex-col justify-between p-3">
              <img
                src={card.imageUrl}
                alt={card.brand}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />

              {/* Top tag & platform */}
              <div className="relative z-10 flex items-center justify-between">
                <Badge variant={card.badgeVariant} className="text-[10px] sm:text-xs py-0.5 px-2">
                  {card.platform}
                </Badge>
                <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                  <ShoppingBag className="w-3 h-3" />
                </div>
              </div>

              {/* Bottom stats and brand */}
              <div className="relative z-10 text-white">
                <div className="text-[10px] sm:text-xs font-medium text-white/80 leading-tight">
                  {card.handle}
                </div>
                <div className="text-xs sm:text-sm font-bold tracking-tight text-white mb-2 leading-tight">
                  {card.brand}
                </div>

                <div className="bg-white/90 backdrop-blur-md rounded-xl p-2 text-[#111111] flex items-center justify-between shadow-xs">
                  <div>
                    <div className="text-xs sm:text-sm font-extrabold text-[#111111] leading-none">
                      {card.metric}
                    </div>
                    <div className="text-[9px] sm:text-[10px] font-medium text-[#6f6f6f] leading-none mt-0.5">
                      {card.metricLabel}
                    </div>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-[#cfe8da] text-[#1b4332] flex items-center justify-center">
                    <TrendingUp className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
