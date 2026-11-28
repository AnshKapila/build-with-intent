import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/catalog';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SectionHeading } from './taffy/SectionHeading';
import { Badge } from './taffy/Badge';
import { Button } from './taffy/Button';

export const ProofBoard: React.FC = () => {
  const { setActiveTab } = useApp();
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      {/* Header */}
      <SectionHeading
        eyebrow="Verified Evidence"
        titlePrimary="Results you can see,"
        titleSerifAccent="post by post"
        description="We don’t pitch awards or fake mockups. Explore real brand transformations engineered for conversion clarity."
        showSparkle
      />

      {/* INTERACTIVE BEFORE/AFTER SLIDER IN TAFFY LIGHT CARD */}
      <div className="taffy-card p-6 sm:p-8">
        <div className="flex justify-between items-baseline mb-4">
          <div>
            <h3 className="text-xl font-bold text-[#111111]">Visual Conversion Shift</h3>
            <p className="text-xs text-[#6f6f6f] mt-0.5 font-light">Drag slider to compare amateur DIY template vs. Intent Studios Conversion Redesign</p>
          </div>
          <Badge variant="peach">Interactive Slider</Badge>
        </div>

        {/* Visual Slider Container */}
        <div className="relative h-64 sm:h-96 rounded-2xl overflow-hidden border border-black/10 select-none bg-black">
          {/* AFTER (Full image underneath) */}
          <img 
            src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1200&q=80" 
            alt="After Intent Studios" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-white/95 text-[#1b4332] text-[10px] uppercase font-bold px-3 py-1 rounded-full border border-black/8 shadow-lg">
            Intent Studios Redesign (After)
          </div>

          {/* BEFORE (Clipped image on top) */}
          <div 
            className="absolute inset-0 overflow-hidden" 
            style={{ width: `${sliderPosition}%` }}
          >
            <img 
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80" 
              alt="Before" 
              className="absolute inset-0 w-full h-full object-cover grayscale brightness-50"
              style={{ width: '100%', maxWidth: 'none' }}
            />
            <div className="absolute top-4 left-4 bg-black/80 text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full border border-white/20">
              DIY Cluttered Store (Before)
            </div>
          </div>

          {/* Divider Line */}
          <div 
            className="absolute top-0 bottom-0 w-0.5 bg-[#f28c38] shadow-xl cursor-ew-resize flex items-center justify-center"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="w-7 h-7 rounded-full bg-[#f28c38] text-white text-xs font-bold flex items-center justify-center shadow-lg">
              ↔
            </div>
          </div>

          <input 
            type="range" 
            min="0" 
            max="100" 
            value={sliderPosition}
            onChange={(e) => setSliderPosition(Number(e.target.value))}
            className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full"
            aria-label="Before after comparison slider"
          />
        </div>
      </div>

      {/* Case Studies Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#111111]">Featured Launch Sprint Studies</h2>
          <span className="text-xs text-[#888]">{CASE_STUDIES.length} Verified Records</span>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {CASE_STUDIES.map(study => (
            <div 
              key={study.id}
              className="taffy-card overflow-hidden flex flex-col justify-between taffy-card-hover"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black/10">
                <img 
                  src={study.image} 
                  alt={study.client} 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute top-3 left-3">
                  <Badge variant="mint">{study.category}</Badge>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white flex justify-between items-baseline">
                  <div>
                    <span className="font-bold text-base block">{study.client}</span>
                  </div>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#692231] block">Initial Bottleneck:</span>
                      <p className="text-[#555]">{study.challenge}</p>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#1b4332] block">Engineered Solution:</span>
                      <p className="text-[#111]">{study.outcome}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-black/6 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#f28c38]">Verified Launch</span>
                  <Button
                    variant="light"
                    size="sm"
                    onClick={() => setActiveTab('diagnostic')}
                    icon={<ArrowRight className="w-3.5 h-3.5 text-[#f28c38]" />}
                  >
                    Build Similar Package
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
