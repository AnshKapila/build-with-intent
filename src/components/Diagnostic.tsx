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
        <div className="inline-flex items-center gap-1.5 text-xs font-sans uppercase pill-peach px-3.5 py-1 rounded-full mb-3 font-semibold">
          <Compass className="w-3.5 h-3.5 text-[#f28c38]" />
          D2C Launch Diagnostic & Profile Scanner
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#111111] tracking-tight">
          Where Is Your Brand <span className="text-[#f28c38]">Leaking Orders?</span>
        </h1>
        <p className="text-sm text-[#555555] mt-2 max-w-xl mx-auto font-light leading-relaxed">
          Answer 5 strategic questions and audit your Instagram to calculate your exact 3-phase launch roadmap.
        </p>
      </div>

      {!showRoadmap ? (
        <div className="space-y-6">
          {/* Diagnostic Progress Stepper */}
          <div className="taffy-card p-4 flex items-center justify-between text-xs font-sans text-[#6f6f6f]">
            <span className="text-[#111111] font-semibold">
              Category {currentStepIndex + 1} of {DIAGNOSTIC_QUESTIONS.length}: <span className="text-[#f28c38] uppercase font-bold">{currentQ.category}</span>
            </span>
            <div className="flex gap-1.5">
              {DIAGNOSTIC_QUESTIONS.map((_, idx) => (
                <div 
                  key={idx}
                  className={`w-7 h-1.5 rounded-full transition-all ${
                    idx === currentStepIndex ? 'bg-[#111111]' : idx < currentStepIndex ? 'bg-[#3bb273]' : 'bg-[#e2e0dc]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Current Question Box in Taffy Light Card */}
          <div className="taffy-card p-6 sm:p-8">
            {/* Question Header & Multi-select indicator */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <h3 className="text-xl sm:text-2xl font-bold text-[#111111] tracking-tight">
                {currentQ.question}
              </h3>
              {currentQ.isMulti && (
                <span className="pill-blue text-[10px] font-semibold px-2.5 py-0.5 rounded-full shrink-0 self-start sm:self-auto">
                  Multiple Choice (Select all that apply)
                </span>
              )}
            </div>
            <p className="text-xs text-[#6f6f6f] mb-6 leading-relaxed font-light">
              {currentQ.helpText}
            </p>

            {/* Render Question Options (Single or Multi-select) */}
            <div className="space-y-2.5">
              {currentQ.options.map(opt => {
                const isMulti = currentQ.isMulti;
                const currentVal = diagnosticAnswers[currentQ.id] || '';
                const selectedList = isMulti ? currentVal.split(',').filter(Boolean) : [currentVal];
                const isSelected = selectedList.includes(opt.value);

                const handleToggle = () => {
                  if (isMulti) {
                    const updated = isSelected
                      ? selectedList.filter(v => v !== opt.value)
                      : [...selectedList, opt.value];
                    setDiagnosticAnswer(currentQ.id, updated.join(','));
                  } else {
                    setDiagnosticAnswer(currentQ.id, opt.value);
                  }
                };

                return (
                  <div
                    key={opt.value}
                    onClick={handleToggle}
                    className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer border transition-all ${
                      isSelected 
                        ? 'bg-[#fef0e3] border-[#f28c38] text-[#111111] shadow-sm' 
                        : 'bg-[#fafaf8] border-[rgba(17,17,17,0.06)] text-[#555555] hover:border-[rgba(17,17,17,0.15)]'
                    }`}
                  >
                    <div>
                      <span className={`text-sm font-semibold block ${isSelected ? 'text-[#111111]' : 'text-[#333333]'}`}>
                        {opt.label}
                      </span>
                      {opt.hint && <span className="text-xs text-[#888888] mt-0.5 block font-sans">{opt.hint}</span>}
                    </div>
                    <div className={`w-5 h-5 ${isMulti ? 'rounded-md' : 'rounded-full'} border flex items-center justify-center shrink-0 transition-all ${
                      isSelected ? 'bg-[#f28c38] border-[#f28c38] text-white font-bold' : 'border-[#ccc] bg-white'
                    }`}>
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Category 1 Extra: Simulated Instagram Scanner */}
            {currentStepIndex === 0 && (
              <div className="mt-8 pt-6 border-t border-[rgba(17,17,17,0.06)]">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-[#111111] uppercase tracking-wider font-sans">
                    Audit Instagram Bio & DM Leaks
                  </label>
                  <span className="text-[10px] text-[#1e3a29] font-sans pill-mint px-2 py-0.5 rounded-full font-bold">In-Browser Terminal</span>
                </div>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={instagramHandle}
                    onChange={e => setInstagramHandle(e.target.value)}
                    placeholder="@yourbrand or instagram.com/brand"
                    className="flex-1 bg-[#fafaf8] border border-[rgba(17,17,17,0.1)] rounded-full px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#f28c38]"
                  />
                  <button
                    onClick={handleRunScan}
                    disabled={isScanning}
                    className="taffy-btn-dark text-xs font-semibold px-5 py-2.5 flex items-center gap-1.5 shrink-0"
                  >
                    <Terminal className="w-4 h-4 text-[#f28c38]" />
                    {isScanning ? 'Scanning...' : 'Run Audit'}
                  </button>
                </div>

                {/* Terminal Output */}
                {(isScanning || scanLogs.length > 0) && (
                  <div className="mt-3 bg-[#111114] border border-[#222228] rounded-2xl p-4 font-sans text-xs text-[#3bb273] space-y-1 shadow-md">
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
            <div className="mt-8 pt-6 border-t border-[rgba(17,17,17,0.06)] flex items-center justify-between">
              <button
                disabled={currentStepIndex === 0}
                onClick={() => setCurrentStepIndex(prev => prev - 1)}
                className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-full transition ${
                  currentStepIndex === 0 ? 'opacity-30 cursor-not-allowed text-[#999]' : 'taffy-btn-light'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              {currentStepIndex < DIAGNOSTIC_QUESTIONS.length - 1 ? (
                <button
                  onClick={() => setCurrentStepIndex(prev => prev + 1)}
                  className="taffy-btn-dark px-6 py-2.5 text-xs font-semibold flex items-center gap-1.5"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleFinishDiagnostic}
                  className="taffy-btn-dark px-6 py-3 text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#f28c38]" />
                  <span>Generate Custom Launch Roadmap</span>
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* ROADMAP OUTPUT CONTAINER */
        <div className="space-y-8">
          <div className="taffy-card p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-6 border-b border-[rgba(17,17,17,0.06)]">
              <div>
                <span className="text-[11px] font-sans uppercase pill-mint px-2.5 py-0.5 rounded-full font-semibold">
                  Diagnostic Verified
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] mt-1.5">Your 3-Phase D2C Launch Roadmap</h2>
                <p className="text-xs text-[#6f6f6f] mt-0.5 font-light">Deterministic sequencing based on your channel friction and brand maturity.</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowRoadmap(false)}
                  className="text-xs text-[#6f6f6f] hover:text-[#111111] taffy-btn-light px-4 py-2"
                >
                  Edit Answers
                </button>
                <button
                  onClick={() => {
                    syncRoadmapToCart();
                    setIsCartOpen(true);
                  }}
                  className="taffy-btn-dark text-xs font-bold px-5 py-2.5 flex items-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4 text-[#f28c38]" />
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
                  <div key={phaseNum} className="border border-[rgba(17,17,17,0.07)] bg-[#fafaf8] rounded-2xl p-5 shadow-sm">
                    <h3 className="text-sm font-bold text-[#111111] font-sans uppercase tracking-wider mb-3 flex items-center justify-between">
                      <span>{phaseTitles[phaseNum]}</span>
                      <span className="text-[10px] text-[#1e3a29] pill-mint px-2.5 py-0.5 rounded-full font-semibold">Sprint {phaseNum}</span>
                    </h3>

                    {phaseRecs.length === 0 ? (
                      <p className="text-xs text-[#888888] italic">No services required in this phase based on your answers.</p>
                    ) : (
                      <div className="space-y-3">
                        {phaseRecs.map(rec => {
                          const s = SERVICES.find(srv => srv.id === rec.serviceId);
                          if (!s) return null;

                          return (
                            <div 
                              key={rec.serviceId}
                              className="bg-white border border-[rgba(17,17,17,0.06)] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm"
                            >
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className={`text-[10px] font-sans uppercase font-bold px-2.5 py-0.5 rounded-full ${
                                    rec.tier === 'BUY_NOW' ? 'pill-mint' :
                                    rec.tier === 'BUY_LATER' ? 'pill-peach' :
                                    'bg-[#e8e6e2] text-[#6f6f6f]'
                                  }`}>
                                    {rec.tier === 'BUY_NOW' ? 'BUY NOW' : rec.tier === 'BUY_LATER' ? 'BUY LATER' : 'SKIP FOR NOW'}
                                  </span>
                                  <span className="text-sm font-bold text-[#111111]">{s.name}</span>
                                </div>
                                <p className="text-xs text-[#6f6f6f] leading-snug">{rec.reason}</p>
                              </div>

                              <div className="text-right shrink-0">
                                <span className="font-sans text-xs text-[#f28c38] font-bold block">{s.priceRange}</span>
                                <span className="text-[11px] text-[#888888] font-sans">{s.turnaround}</span>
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
