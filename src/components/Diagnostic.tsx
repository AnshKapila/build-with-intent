import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DIAGNOSTIC_QUESTIONS, SERVICES } from '../data/catalog';
import { Compass, Sparkles, Check, ArrowRight, ArrowLeft, Terminal, AlertCircle, ShoppingBag, RefreshCw } from 'lucide-react';

export const Diagnostic: React.FC = () => {
  const { 
    diagnosticAnswers, 
    setDiagnosticAnswer, 
    instagramHandle, 
    setInstagramHandle,
    generateRoadmapFromAnswers,
    generatedRoadmap,
    syncRoadmapToCart,
    setActiveTab,
    setIsCartOpen
  } = useApp();

  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [scanLogs, setScanLogs] = useState<string[]>([]);
  const [showRoadmap, setShowRoadmap] = useState(generatedRoadmap.length > 0);

  const currentQ = DIAGNOSTIC_QUESTIONS[currentStepIndex];

  const handleRunScan = () => {
    setIsScanning(true);
    setScanLogs([]);
    setScanComplete(false);

    const logs = [
      `Connecting to profile: ${instagramHandle}...`,
      `[CHECK 1] Parsing Bio 1-Click CTA & Linktree depth...`,
      `[CHECK 2] DM Transaction leak: "DM for price" detected in recent posts.`,
      `[CHECK 3] Story Highlights: Missing verified customer reviews & proof badges.`,
      `[CHECK 4] Visual Grid: Cohesion score 64/100 (Palette drift detected).`,
      `[AUDIT VERDICT] Critical conversion leak in transaction flow. Automated store required.`
    ];

    logs.forEach((log, idx) => {
      setTimeout(() => {
        setScanLogs(prev => [...prev, log]);
        if (idx === logs.length - 1) {
          setIsScanning(false);
          setScanComplete(true);
        }
      }, (idx + 1) * 600);
    });
  };

  const handleFinishDiagnostic = () => {
    generateRoadmapFromAnswers();
    setShowRoadmap(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase bg-[#291e16] text-[#f28c38] border border-[#4a3022] px-3.5 py-1 rounded-full mb-3 font-semibold">
          <Compass className="w-3.5 h-3.5" />
          D2C Launch Diagnostic & Profile Scanner
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif italic text-white tracking-tight">
          Where Is Your Brand <span className="text-[#f28c38]">Leaking Orders?</span>
        </h1>
        <p className="text-sm text-[#8a8a92] mt-2 max-w-xl mx-auto font-light leading-relaxed">
          Answer 5 strategic questions and audit your Instagram to calculate your exact 3-phase launch roadmap.
        </p>
      </div>

      {!showRoadmap ? (
        <div className="space-y-6">
          {/* Diagnostic Progress Stepper */}
          <div className="bg-[#141417] border border-[#25252e] rounded-2xl p-4 flex items-center justify-between text-xs font-mono text-[#8a8a92]">
            <span className="text-white font-medium">
              Category {currentStepIndex + 1} of {DIAGNOSTIC_QUESTIONS.length}: <span className="text-[#f28c38] uppercase font-bold">{currentQ.category}</span>
            </span>
            <div className="flex gap-1.5">
              {DIAGNOSTIC_QUESTIONS.map((_, idx) => (
                <div 
                  key={idx}
                  className={`w-7 h-1.5 rounded-full transition-all ${
                    idx === currentStepIndex ? 'bg-[#f28c38]' : idx < currentStepIndex ? 'bg-[#b5d49a]' : 'bg-[#25252e]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Current Question Box */}
          <div className="bg-[#141417] border border-[#25252e] rounded-3xl p-6 sm:p-8 shadow-xl">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
              {currentQ.question}
            </h3>
            <p className="text-xs text-[#8a8a92] mb-6 leading-relaxed font-light">
              {currentQ.helpText}
            </p>

            {/* Render Question Options */}
            <div className="space-y-2.5">
              {currentQ.options.map(opt => {
                const isSelected = diagnosticAnswers[currentQ.id] === opt.value;
                return (
                  <div
                    key={opt.value}
                    onClick={() => setDiagnosticAnswer(currentQ.id, opt.value)}
                    className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer border transition-all ${
                      isSelected 
                        ? 'bg-[#291e16] border-[#f28c38] text-white shadow-md shadow-[#f28c38]/10' 
                        : 'bg-[#18181e] border-[#25252e] text-[#a1a1aa] hover:border-[#383844]'
                    }`}
                  >
                    <div>
                      <span className={`text-sm font-semibold block ${isSelected ? 'text-white' : 'text-[#d4d4d8]'}`}>
                        {opt.label}
                      </span>
                      {opt.hint && <span className="text-xs text-[#71717a] mt-0.5 block font-mono">{opt.hint}</span>}
                    </div>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-[#f28c38] border-[#f28c38] text-black font-bold' : 'border-[#444]'
                    }`}>
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Category 1 Extra: Simulated Instagram Scanner */}
            {currentStepIndex === 0 && (
              <div className="mt-8 pt-6 border-t border-[#22222a]">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                    Audit Instagram Bio & DM Leaks
                  </label>
                  <span className="text-[10px] text-[#b5d49a] font-mono">In-Browser Terminal</span>
                </div>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={instagramHandle}
                    onChange={e => setInstagramHandle(e.target.value)}
                    placeholder="@yourbrand or instagram.com/brand"
                    className="flex-1 bg-[#101013] border border-[#2b2b34] rounded-full px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#f28c38]"
                  />
                  <button
                    onClick={handleRunScan}
                    disabled={isScanning}
                    className="bg-[#1f1f26] hover:bg-[#282832] border border-[#383844] text-white text-xs font-semibold px-5 py-2.5 rounded-full transition flex items-center gap-1.5 shrink-0"
                  >
                    <Terminal className="w-4 h-4 text-[#f28c38]" />
                    {isScanning ? 'Scanning...' : 'Run Audit'}
                  </button>
                </div>

                {/* Terminal Output */}
                {(isScanning || scanLogs.length > 0) && (
                  <div className="mt-3 bg-[#0a0a0c] border border-[#222228] rounded-2xl p-4 font-mono text-xs text-[#b5d49a] space-y-1">
                    {scanLogs.map((log, idx) => (
                      <div key={idx} className="leading-relaxed">
                        {log}
                      </div>
                    ))}
                    {isScanning && <div className="text-[#888] animate-pulse">_</div>}
                  </div>
                )}
              </div>
            )}

            {/* Stepper Buttons */}
            <div className="mt-8 pt-6 border-t border-[#22222a] flex items-center justify-between">
              <button
                disabled={currentStepIndex === 0}
                onClick={() => setCurrentStepIndex(prev => prev - 1)}
                className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-full transition ${
                  currentStepIndex === 0 ? 'opacity-30 cursor-not-allowed text-[#666]' : 'text-[#888] hover:text-white bg-[#1a1a20]'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              {currentStepIndex < DIAGNOSTIC_QUESTIONS.length - 1 ? (
                <button
                  onClick={() => setCurrentStepIndex(prev => prev + 1)}
                  className="flex items-center gap-1.5 text-xs font-semibold bg-[#f28c38] hover:bg-[#ff9a47] text-black px-6 py-2.5 rounded-full transition shadow-lg shadow-[#f28c38]/20"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleFinishDiagnostic}
                  className="flex items-center gap-2 text-xs font-bold bg-[#b5d49a] hover:bg-[#c9e8af] text-black uppercase tracking-wider px-6 py-3 rounded-full transition shadow-lg shadow-[#b5d49a]/20"
                >
                  <Sparkles className="w-4 h-4 text-black" />
                  <span>Generate Custom Launch Roadmap</span>
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* ROADMAP OUTPUT CONTAINER */
        <div className="space-y-8">
          <div className="bg-[#141417] border border-[#25252e] rounded-3xl p-6 sm:p-8 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-6 border-b border-[#22222a]">
              <div>
                <span className="text-[11px] font-mono uppercase bg-[#19261a] text-[#b5d49a] border border-[#2d442e] px-2.5 py-0.5 rounded-full font-semibold">
                  Diagnostic Verified
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif italic text-white mt-1.5">Your 3-Phase D2C Launch Roadmap</h2>
                <p className="text-xs text-[#8a8a92] mt-0.5 font-light">Deterministic sequencing based on your channel friction and brand maturity.</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowRoadmap(false)}
                  className="text-xs text-[#8a8a92] hover:text-white bg-[#1a1a20] border border-[#2b2b36] px-4 py-2 rounded-full transition"
                >
                  Edit Answers
                </button>
                <button
                  onClick={() => {
                    syncRoadmapToCart();
                    setIsCartOpen(true);
                  }}
                  className="flex items-center gap-2 text-xs font-bold bg-[#f28c38] hover:bg-[#ff9a47] text-black px-5 py-2.5 rounded-full transition shadow-lg shadow-[#f28c38]/20"
                >
                  <ShoppingBag className="w-4 h-4 text-black" />
                  <span>Sync Roadmap to Bag</span>
                </button>
              </div>
            </div>

            {/* 3 Phases Display */}
            <div className="space-y-6">
              {[1, 2, 3].map(phaseNum => {
                const phaseRecs = generatedRoadmap.filter(r => r.phase === phaseNum);
                const phaseTitles: Record<number, string> = {
                  1: 'Phase 1: Foundation & Brand Identity Lock',
                  2: 'Phase 2: High-Converting Commerce Engine',
                  3: 'Phase 3: Scale Velocity & Retention'
                };

                return (
                  <div key={phaseNum} className="border border-[#22222a] bg-[#121215] rounded-2xl p-5">
                    <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider mb-3 flex items-center justify-between">
                      <span>{phaseTitles[phaseNum]}</span>
                      <span className="text-[10px] text-[#b5d49a] bg-[#19261a] border border-[#2d442e] px-2.5 py-0.5 rounded-full">Sprint {phaseNum}</span>
                    </h3>

                    {phaseRecs.length === 0 ? (
                      <p className="text-xs text-[#666] italic">No services required in this phase based on your answers.</p>
                    ) : (
                      <div className="space-y-3">
                        {phaseRecs.map(rec => {
                          const s = SERVICES.find(srv => srv.id === rec.serviceId);
                          if (!s) return null;

                          return (
                            <div 
                              key={rec.serviceId}
                              className="bg-[#18181e] border border-[#25252e] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-full ${
                                    rec.tier === 'BUY_NOW' ? 'bg-[#19261a] text-[#b5d49a] border border-[#2d442e]' :
                                    rec.tier === 'BUY_LATER' ? 'bg-[#291e16] text-[#f28c38] border border-[#4a3022]' :
                                    'bg-[#222] text-[#888]'
                                  }`}>
                                    {rec.tier === 'BUY_NOW' ? 'BUY NOW' : rec.tier === 'BUY_LATER' ? 'BUY LATER' : 'SKIP FOR NOW'}
                                  </span>
                                  <span className="text-sm font-semibold text-white">{s.name}</span>
                                </div>
                                <p className="text-xs text-[#8a8a92] leading-snug">{rec.reason}</p>
                              </div>

                              <div className="text-right shrink-0">
                                <span className="font-mono text-xs text-[#f28c38] font-bold block">{s.priceRange}</span>
                                <span className="text-[11px] text-[#71717a] font-mono">{s.turnaround}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
