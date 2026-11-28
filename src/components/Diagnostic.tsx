import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DIAGNOSTIC_QUESTIONS, SERVICES } from '../data/catalog';
import { Compass, Sparkles, Check, ArrowRight, ArrowLeft, Terminal, ShoppingBag } from 'lucide-react';
import { SectionHeading } from './taffy/SectionHeading';
import { Badge } from './taffy/Badge';
import { Button } from './taffy/Button';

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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* Header */}
      <SectionHeading
        eyebrow="D2C Launch Diagnostic"
        titlePrimary="Where is your brand"
        titleSerifAccent="leaking orders?"
        description="Answer 5 strategic questions and audit your Instagram to calculate your exact 3-phase launch roadmap."
        showSparkle
      />

      {!showRoadmap ? (
        <div className="space-y-6">
          {/* Diagnostic Progress Stepper */}
          <div className="taffy-card p-4 flex items-center justify-between text-xs text-[#6f6f6f]">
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
                <Badge variant="sky">
                  Multiple Choice
                </Badge>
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
                        ? 'bg-[#fef0e3] border-[#f28c38] text-[#111111] shadow-xs' 
                        : 'bg-white border-black/8 text-[#555555] hover:border-black/20'
                    }`}
                  >
                    <div>
                      <span className={`text-sm font-semibold block ${isSelected ? 'text-[#111111]' : 'text-[#333333]'}`}>
                        {opt.label}
                      </span>
                      {opt.hint && <span className="text-xs text-[#888888] mt-0.5 block">{opt.hint}</span>}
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
              <div className="mt-8 pt-6 border-t border-black/6">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-[#111111] uppercase tracking-wider">
                    Audit Instagram Bio & DM Leaks
                  </label>
                  <Badge variant="mint">In-Browser Terminal</Badge>
                </div>
                
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={instagramHandle}
                    onChange={e => setInstagramHandle(e.target.value)}
                    placeholder="@yourbrand or instagram.com/brand"
                    className="flex-1 bg-[#f5f3ef] border border-black/8 rounded-full px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#f28c38]"
                  />
                  <Button
                    variant="dark"
                    size="sm"
                    onClick={handleRunScan}
                    disabled={isScanning}
                    icon={<Terminal className="w-3.5 h-3.5 text-[#f28c38]" />}
                  >
                    {isScanning ? 'Scanning...' : 'Run Audit'}
                  </Button>
                </div>

                {/* Scan Terminal Console Output */}
                {scanLogs.length > 0 && (
                  <div className="mt-4 p-4 rounded-2xl bg-[#111111] text-[#e0ded8] text-xs font-mono space-y-1.5 shadow-inner">
                    {scanLogs.map((log, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-[#3bb273]">❯</span>
                        <span className={log.includes('AUDIT VERDICT') ? 'text-[#f28c38] font-bold' : ''}>{log}</span>
                      </div>
                    ))}
                    {isScanning && <div className="text-xs text-[#888] animate-pulse">Running diagnostic checks...</div>}
                  </div>
                )}
              </div>
            )}

            {/* Step Navigation Controls */}
            <div className="mt-8 pt-6 border-t border-black/6 flex items-center justify-between">
              <Button
                variant="light"
                size="md"
                onClick={() => setCurrentStepIndex(prev => Math.max(0, prev - 1))}
                disabled={currentStepIndex === 0}
                icon={<ArrowLeft className="w-3.5 h-3.5" />}
                iconPosition="left"
              >
                Previous
              </Button>

              {currentStepIndex < DIAGNOSTIC_QUESTIONS.length - 1 ? (
                <Button
                  variant="dark"
                  size="md"
                  onClick={() => setCurrentStepIndex(prev => Math.min(DIAGNOSTIC_QUESTIONS.length - 1, prev + 1))}
                  icon={<ArrowRight className="w-3.5 h-3.5 text-[#f28c38]" />}
                >
                  Next Category
                </Button>
              ) : (
                <Button
                  variant="accent"
                  size="md"
                  onClick={handleFinishDiagnostic}
                  icon={<Sparkles className="w-3.5 h-3.5 text-white" />}
                >
                  Generate My 3-Phase Roadmap
                </Button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* ROADMAP OUTPUT CONTAINER */
        <div className="space-y-8">
          <div className="taffy-card p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-6 border-b border-black/6">
              <div>
                <Badge variant="mint">Diagnostic Verified</Badge>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#111111] mt-1.5">
                  Your 3-Phase D2C Launch Roadmap
                </h2>
                <p className="text-xs text-[#6f6f6f] mt-0.5 font-light">
                  Deterministic sequencing based on your channel friction and brand maturity.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="light"
                  size="sm"
                  onClick={() => setShowRoadmap(false)}
                >
                  Edit Answers
                </Button>
                <Button
                  variant="dark"
                  size="sm"
                  onClick={() => {
                    syncRoadmapToCart();
                    setIsCartOpen(true);
                  }}
                  icon={<ShoppingBag className="w-3.5 h-3.5 text-[#f28c38]" />}
                >
                  Sync Roadmap to Bag
                </Button>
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
                  <div key={phaseNum} className="border border-black/8 bg-[#fafaf8] rounded-2xl p-5 shadow-xs">
                    <h3 className="text-sm font-bold text-[#111111] uppercase tracking-wider mb-3 flex items-center justify-between">
                      <span>{phaseTitles[phaseNum]}</span>
                      <Badge variant="mint">Sprint {phaseNum}</Badge>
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
                              className="bg-white border border-black/6 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
                            >
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <Badge variant={rec.tier === 'BUY_NOW' ? 'mint' : rec.tier === 'BUY_LATER' ? 'peach' : 'neutral'}>
                                    {rec.tier === 'BUY_NOW' ? 'BUY NOW' : rec.tier === 'BUY_LATER' ? 'BUY LATER' : 'SKIP FOR NOW'}
                                  </Badge>
                                  <span className="text-sm font-bold text-[#111111]">{s.name}</span>
                                </div>
                                <p className="text-xs text-[#6f6f6f] leading-snug">{rec.reason}</p>
                              </div>

                              <div className="text-right shrink-0">
                                <span className="text-xs text-[#f28c38] font-bold block">{s.priceRange}</span>
                                <span className="text-[11px] text-[#888888]">{s.turnaround}</span>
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
