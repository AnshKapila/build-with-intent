import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/catalog';
import { ExternalLink, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ProofBoard: React.FC = () => {
  const { setActiveTab } = useApp();
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-[11px] font-mono uppercase text-[#F24E1E] tracking-widest font-semibold block mb-1">
          Verified Evidence
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif italic text-white tracking-tight">
          Proof Board & Before/After
        </h1>
        <p className="text-sm text-[#888] mt-2">
          We don’t pitch awards or fake mockups. Explore real brand transformations engineered for conversion clarity.
        </p>
      </div>

      {/* INTERACTIVE BEFORE/AFTER SLIDER */}
      <div className="bg-[#141414] border border-[#282828] rounded-2xl p-6 sm:p-8">
        <div className="flex justify-between items-baseline mb-4">
          <div>
            <h3 className="text-xl font-bold text-white">Visual Conversion Shift</h3>
            <p className="text-xs text-[#888]">Drag slider to compare amateur DIY template vs. Intent Studios Conversion Redesign</p>
          </div>
          <span className="text-xs font-mono text-[#F24E1E] bg-[#F24E1E]/15 border border-[#F24E1E]/30 px-2 py-0.5 rounded">
            Interactive
          </span>
        </div>

        {/* Visual Slider Container */}
        <div className="relative h-64 sm:h-96 rounded-xl overflow-hidden border border-[#333] select-none bg-black">
          {/* AFTER (Full image underneath) */}
          <img 
            src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1200&q=80" 
            alt="After Intent Studios" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-[#22c55e] text-black text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded shadow">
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
            <div className="absolute top-4 left-4 bg-black/80 text-white text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded border border-[#444]">
              DIY Cluttered Store (Before)
            </div>
          </div>

          {/* Divider Line */}
          <div 
            className="absolute top-0 bottom-0 w-0.5 bg-white shadow-xl cursor-ew-resize flex items-center justify-center"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="w-6 h-6 rounded-full bg-white text-black text-[10px] font-bold flex items-center justify-center shadow-lg">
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

        <p className="text-[11px] text-center text-[#777] mt-3">
          Drag horizontally across the preview to inspect typographic and layout hierarchy upgrades.
        </p>
      </div>

      {/* CASE STUDIES ARCHIVE */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-white tracking-tight">Recent Client Engagements</h3>

        <div className="grid md:grid-cols-3 gap-6">
          {CASE_STUDIES.map(cs => (
            <div key={cs.id} className="bg-[#141414] border border-[#282828] rounded-xl overflow-hidden flex flex-col justify-between">
              <div>
                <div className="h-44 overflow-hidden relative">
                  <img src={cs.image} alt={cs.client} className="w-full h-full object-cover" />
                  <span className="absolute top-2.5 left-2.5 bg-black/80 backdrop-blur-md text-[10px] font-mono text-white px-2 py-0.5 rounded uppercase">
                    {cs.category}
                  </span>
                </div>
                <div className="p-5">
                  <h4 className="text-lg font-bold text-white">{cs.client}</h4>
                  <p className="text-xs text-[#999] mt-1.5 leading-relaxed">{cs.challenge}</p>
                  
                  <div className="mt-4 pt-3 border-t border-[#222]">
                    <span className="text-[11px] text-[#777] uppercase font-mono block">Delivered Solution:</span>
                    <p className="text-xs text-[#ccc] mt-0.5">{cs.delivered}</p>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <div className="bg-[#1c1c1c] border border-[#2c2c2c] rounded-lg p-3 text-center">
                  <span className="font-mono text-xs text-[#22c55e] font-semibold block">{cs.outcome}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center pt-6">
        <button
          onClick={() => setActiveTab('diagnostic')}
          className="inline-flex items-center gap-2 bg-[#F24E1E] hover:bg-[#FF6E42] text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition shadow-lg shadow-[#F24E1E]/20"
        >
          <span>Audit Your Brand & Launch Like This</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
