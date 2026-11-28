import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/catalog';
import { ExternalLink, Sparkles, CheckCircle, ArrowRight, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ProofBoard: React.FC = () => {
  const { setActiveTab } = useApp();
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-mono uppercase text-[#b5d49a] tracking-widest font-semibold block mb-1">
          ✦ Verified Proof & Evidence
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif italic text-white tracking-tight">
          Proof Board & <span className="text-[#f28c38]">Before/After</span>
        </h1>
        <p className="text-sm text-[#8a8a92] mt-2 font-light">
          We don’t pitch awards or fake mockups. Explore real brand transformations engineered for conversion clarity.
        </p>
      </div>

      {/* INTERACTIVE BEFORE/AFTER SLIDER */}
      <div className="bg-[#141417] border border-[#25252e] rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="flex justify-between items-baseline mb-4">
          <div>
            <h3 className="text-xl font-bold text-white">Visual Conversion Shift</h3>
            <p className="text-xs text-[#8a8a92] mt-0.5 font-light">Drag slider to compare amateur DIY template vs. Intent Studios Conversion Redesign</p>
          </div>
          <span className="text-xs font-mono text-[#f28c38] bg-[#291e16] border border-[#4a3022] px-3 py-1 rounded-full font-semibold">
            Interactive Slider
          </span>
        </div>

        {/* Visual Slider Container */}
        <div className="relative h-64 sm:h-96 rounded-2xl overflow-hidden border border-[#2e2e38] select-none bg-black">
          {/* AFTER (Full image underneath) */}
          <img 
            src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1200&q=80" 
            alt="After Intent Studios" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-[#19261a] text-[#b5d49a] text-[10px] font-mono uppercase font-bold px-3 py-1 rounded-full border border-[#2d442e] shadow-lg">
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
            <div className="absolute top-4 left-4 bg-black/80 text-[#ffa2b4] text-[10px] font-mono uppercase font-bold px-3 py-1 rounded-full border border-[#4e2537]">
              DIY Cluttered Store (Before)
            </div>
          </div>

          {/* Divider Line */}
          <div 
            className="absolute top-0 bottom-0 w-0.5 bg-[#f28c38] shadow-xl cursor-ew-resize flex items-center justify-center"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="w-7 h-7 rounded-full bg-[#f28c38] text-black text-xs font-bold flex items-center justify-center shadow-lg">
              ↔
            </div>
          </div>

          {/* Hidden Range Input overlay */}
          <input 
            type="range"
            min="5"
            max="95"
            value={sliderPosition}
            onChange={e => setSliderPosition(Number(e.target.value))}
            className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full"
          />
        </div>

        <p className="text-[11px] text-center text-[#71717a] mt-3 font-mono">
          Drag horizontally across the preview to inspect typographic and layout hierarchy upgrades.
        </p>
      </div>

      {/* CASE STUDIES ARCHIVE */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-white tracking-tight">Recent Client Engagements</h3>

        <div className="grid md:grid-cols-3 gap-6">
          {CASE_STUDIES.map(cs => (
            <div key={cs.id} className="bg-[#141417] border border-[#25252e] rounded-3xl overflow-hidden flex flex-col justify-between taffy-card-hover">
              <div>
                <div className="h-48 overflow-hidden relative">
                  <img src={cs.image} alt={cs.client} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 bg-[#111]/85 backdrop-blur-md text-[10px] font-mono text-white px-2.5 py-0.5 rounded-full uppercase border border-[#333]">
                    {cs.category}
                  </span>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-lg text-white">{cs.client}</h4>
                  <p className="text-xs text-[#8a8a92] mt-1.5 leading-relaxed font-light">{cs.challenge}</p>
                  
                  <div className="mt-3 pt-3 border-t border-[#22222a]">
                    <span className="text-[11px] font-mono text-[#b5d49a] font-bold block">{cs.outcome}</span>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => setActiveTab('diagnostic')}
                  className="w-full py-2.5 rounded-full text-xs font-semibold bg-[#1a1a20] hover:bg-[#252530] text-[#d4d4d8] border border-[#2e2e38] transition flex items-center justify-center gap-1"
                >
                  <span>Build Similar Plan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
