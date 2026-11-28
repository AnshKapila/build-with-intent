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
    setActiveTab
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
        <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase bg-[#F24E1E]/15 text-[#FF6E42] border border-[#F24E1E]/30 px-3 py-1 rounded-full mb-3 font-semibold">
          <Compass className="w-3.5 h-3.5" />
          D2C Launch Diagnostic & Profile Scanner
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif italic text-white tracking-tight">
          Where Is Your Brand Leaking Orders?
        </h1>
        <p className="text-sm text-[#888] mt-2 max-w-xl mx-auto">
          Answer 5 strategic questions and audit your Instagram to calculate your exact 3-phase launch roadmap.
        </p>
      </div>

      {!showRoadmap ? (
        <div className="space-y-6">
          {/* Diagnostic Progress Stepper */}
          <div className="bg-[#141414] border border-[#262626] rounded-xl p-4 flex items-center justify-between text-xs font-mono text-[#888]">
            <span className="text-white font-semibold">
              Category {currentStepIndex + 1} of {DIAGNOSTIC_QUESTIONS.length}: <span className="text-[#F24E1E] uppercase">{currentQ.category}</span>
            </span>
            <div className="flex gap-1.5">
              {DIAGNOSTIC_QUESTIONS.map((_, idx) => (
                <div 
                  key={idx}
                  className={`w-6 h-1.5 rounded-full transition ${
                    idx === currentStepIndex ? 'bg-[#F24E1E]' : idx < currentStepIndex ? 'bg-[#22c55e]' : 'bg-[#282828]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Current Question Box */}
          <div className="bg-[#151515] border border-[#2b2b2b] rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2">
              {currentQ.question}
            </h3>
            <p className="text-xs text-[#888] mb-6 leading-relaxed">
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
                    className={`flex items-center justify-between p-4 rounded-xl cursor-pointer border transition ${
                      isSelected 
                        ? 'bg-[#F24E1E]/10 border-[#F24E1E] text-white shadow-md shadow-[#F24E1E]/10' 
                        : 'bg-[#1b1b1b] border-[#292929] text-[#999] hover:border-[#383838]'
                    }`}
                  >
                    <div>
                      <span className={`text-sm font-semibold block ${isSelected ? 'text-white' : 'text-[#ddd]'}`}>
                        {opt.label}
                      </span>
                      {opt.hint && <span className="text-xs text-[#777] mt-0.5 block">{opt.hint}</span>}
                    </div>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-[#F24E1E] border-[#F24E1E] text-white' : 'border-[#444]'
                    }`}>
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Category 1 Extra: Simulated Instagram Scanner */}
            {currentStepIndex === 0 && (
              <div className="mt-8 pt-6 border-t border-[#262626]">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                    Audit Instagram Bio & DM Leaks
                  </label>
                  <span className="text-[10px] text-[#22c55e] font-mono">In-Browser Terminal</span>
                </div>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={instagramHandle}
                    onChange={e => setInstagramHandle(e.target.value)}
                    placeholder="@yourbrand or instagram.com/brand"
                    className="flex-1 bg-[#121212] border border-[#333] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#F24E1E]"
                  />
                  <button
                    onClick={handleRunScan}
                    disabled={isScanning}
                    className="bg-[#222] hover:bg-[#2c2c2c] border border-[#444] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shrink-0"
                  >
                    <Terminal className="w-4 h-4 text-[#F24E1E]" />
                    {isScanning ? 'Scanning...' : 'Run Audit'}
                  </button>
                </div>

                {/* Terminal Output */}
                {(isScanning || scanLogs.length > 0) && (
                  <div className="mt-3 bg-[#0a0a0a] border border-[#262626] rounded-xl p-3.5 font-mono text-xs text-[#22c55e] space-y-1">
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
            <div className="mt-8 pt-6 border-t border-[#262626] flex items-center justify-between">
              <button
                disabled={currentStepIndex === 0}
                onClick={() => setCurrentStepIndex(prev => prev - 1)}
                className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-xl transition ${
                  currentStepIndex === 0 ? 'opacity-30 cursor-not-allowed text-[#666]' : 'text-[#888] hover:text-white bg-[#1e1e1e]'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              {currentStepIndex < DIAGNOSTIC_QUESTIONS.length - 1 ? (
                <button
                  onClick={() => setCurrentStepIndex(prev => prev + 1)}
                  className="flex items-center gap-1.5 text-xs font-semibold bg-[#F24E1E] hover:bg-[#FF6E42] text-white px-5 py-2.5 rounded-xl transition shadow-lg shadow-[#F24E1E]/20"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleFinishDiagnostic}
                  className="flex items-center gap-2 text-xs font-bold bg-[#22c55e] hover:bg-[#16a34a] text-black uppercase tracking-wider px-6 py-3 rounded-xl transition shadow-lg shadow-[#22c55e]/20"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Custom Launch Roadmap</span>
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* ROADMAP OUTPUT CONTAINER */
        <div className="space-y-8">
          <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-6 border-b border-[#262626]">
              <div>
                <span className="text-[11px] font-mono uppercase bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/30 px-2.5 py-0.5 rounded font-semibold">
                  Diagnostic Verified
                </span>
                <h2 className="text-2xl font-serif italic text-white mt-1.5">Your 3-Phase D2C Launch Roadmap</h2>
                <p className="text-xs text-[#888] mt-0.5">Deterministic sequencing based on your channel friction and brand maturity.</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowRoadmap(false)}
                  className="text-xs text-[#888] hover:text-white bg-[#1e1e1e] border border-[#333] px-3 py-2 rounded-lg transition"
                >
                  Edit Answers
                </button>
                <button
                  onClick={syncRoadmapToCart}
                  className="flex items-center gap-2 text-xs font-bold bg-[#F24E1E] hover:bg-[#FF6E42] text-white px-4 py-2 rounded-lg transition shadow-lg shadow-[#F24E1E]/20"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Sync Roadmap to Cart</span>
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
                  <div key={phaseNum} className="border border-[#282828] bg-[#181818] rounded-xl p-5">
                    <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider mb-3 flex items-center justify-between">
                      <span>{phaseTitles[phaseNum]}</span>
                      <span className="text-[10px] text-[#777] bg-[#222] px-2 py-0.5 rounded">Sprint {phaseNum}</span>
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
                              className="bg-[#1e1e1e] border border-[#2b2b2b] rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded ${
                                    rec.tier === 'BUY_NOW' ? 'bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/30' :
                                    rec.tier === 'BUY_LATER' ? 'bg-[#f59e0b]/15 text-[#f59e0b] border border-[#f59e0b]/30' :
                                    'bg-[#666]/20 text-[#888]'
                                  }`}>
                                    {rec.tier === 'BUY_NOW' ? 'BUY NOW' : rec.tier === 'BUY_LATER' ? 'BUY LATER' : 'SKIP FOR NOW'}
                                  </span>
                                  <span className="text-sm font-semibold text-white">{s.name}</span>
                                </div>
                                <p className="text-xs text-[#999] leading-snug">{rec.reason}</p>
                              </div>

                              <div className="text-right shrink-0">
                                <span className="font-mono text-xs text-[#F24E1E] font-semibold block">{s.priceRange}</span>
                                <span className="text-[11px] text-[#666] font-mono">{s.turnaround}</span>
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
