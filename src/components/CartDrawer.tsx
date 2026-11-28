import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Check, AlertCircle, ArrowRight, Trash2, Send, Share2, Copy } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { cart, removeFromCart, toggleAddon, isCartOpen, setIsCartOpen, calculateTotal, projectDetails, setProjectDetails, setActiveTab } = useApp();
  const [copied, setCopied] = useState(false);
  const total = calculateTotal();

  if (!isCartOpen) return null;

  // Check for dependencies: does any item have an unfulfilled prerequisite?
  const selectedServiceIds = cart.map(i => i.service.id);
  const dependencyWarnings: string[] = [];

  cart.forEach(item => {
    if (item.service.dependencies.length > 0) {
      const hasPrereq = item.service.dependencies.some(depId => selectedServiceIds.includes(depId));
      if (!hasPrereq) {
        dependencyWarnings.push(`"${item.service.name}" typically requires Brand Identity / Logo System first.`);
      }
    }
  });

  const handleShareUrl = () => {
    const raw = JSON.stringify({
      services: cart.map(c => ({ id: c.service.id, addons: c.selectedAddonIds })),
      project: projectDetails
    });
    const encoded = btoa(raw);
    const url = `${window.location.origin}/#custom-plan=${encoded}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppBrief = () => {
    const itemsList = cart.map(i => `• ${i.service.name} (${i.service.priceRange})`).join('%0A');
    const msg = `*BUILD WITH INTENT — PROJECT SPECIFICATION*%0A%0A*Brand Name:* ${projectDetails.brandName}%0A*Target Launch:* ${projectDetails.targetDays} Days%0A*Indicative Range:* ₹${total.min.toLocaleString()} - ₹${total.max.toLocaleString()}%0A%0A*Configured Launch Services:*%0A${itemsList}%0A%0APlease review our launch roadmap and let us confirm scope.`;
    window.open(`https://wa.me/919876543210?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
      ></div>

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#121212] border-l border-[#282828] text-white flex flex-col shadow-2xl">
          {/* Header */}
          <div className="p-5 border-b border-[#282828] flex items-center justify-between bg-[#161616]">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-white tracking-tight">Your Launch Roadmap Cart</h3>
                <span className="text-[11px] font-mono bg-[#222] text-[#aaa] px-2 py-0.5 rounded border border-[#333]">
                  {cart.length} Services
                </span>
              </div>
              <p className="text-xs text-[#888] mt-0.5">Indicative scope & transparent deliverables</p>
            </div>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="text-[#888] hover:text-white p-1.5 rounded-lg hover:bg-[#222] transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Dependency Alert if any */}
          {dependencyWarnings.length > 0 && (
            <div className="bg-[#f59e0b]/10 border-b border-[#f59e0b]/30 p-3.5 text-xs text-[#f59e0b] flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#f59e0b]" />
              <div>
                <span className="font-semibold block mb-0.5">Sequence Recommendation:</span>
                {dependencyWarnings.map((w, idx) => (
                  <p key={idx} className="text-[11.5px] leading-relaxed text-[#f59e0b]/90">{w}</p>
                ))}
              </div>
            </div>
          )}

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 text-[#666]">
                <p className="text-sm">Your launch cart is empty.</p>
                <p className="text-xs text-[#555] mt-1">Run the diagnostic or add services from the catalog.</p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setActiveTab('diagnostic');
                  }}
                  className="mt-4 text-xs font-semibold text-[#F24E1E] bg-[#F24E1E]/10 border border-[#F24E1E]/30 px-3.5 py-1.5 rounded-lg hover:bg-[#F24E1E]/20 transition"
                >
                  Start Launch Diagnostic
                </button>
              </div>
            ) : (
              cart.map(({ service, selectedAddonIds }) => (
                <div key={service.id} className="bg-[#181818] border border-[#2b2b2b] rounded-xl p-4 transition hover:border-[#383838]">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono uppercase bg-[#242424] text-[#888] px-2 py-0.5 rounded">
                        {service.category} • {service.turnaround}
                      </span>
                      <h4 className="font-semibold text-sm text-white mt-1.5">{service.name}</h4>
                      <p className="text-xs font-mono text-[#F24E1E] font-medium mt-0.5">{service.priceRange}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(service.id)}
                      className="text-[#666] hover:text-[#ef4444] p-1 transition"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Addons Section */}
                  {service.addons.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-[#262626]">
                      <span className="text-[11px] font-semibold text-[#888] block mb-2 uppercase tracking-wider">
                        Available Add-ons:
                      </span>
                      <div className="space-y-1.5">
                        {service.addons.map(addon => {
                          const isChecked = selectedAddonIds.includes(addon.id);
                          return (
                            <div 
                              key={addon.id}
                              onClick={() => toggleAddon(service.id, addon.id)}
                              className={`flex items-center justify-between p-2 rounded-lg cursor-pointer border text-xs transition ${
                                isChecked 
                                  ? 'bg-[#F24E1E]/10 border-[#F24E1E]/40 text-white' 
                                  : 'bg-[#1e1e1e] border-[#292929] text-[#777] hover:border-[#333]'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <div className={`w-3.5 h-3.5 rounded flex items-center justify-center border text-[9px] ${
                                  isChecked ? 'bg-[#F24E1E] border-[#F24E1E] text-white' : 'border-[#444]'
                                }`}>
                                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                                </div>
                                <span className={isChecked ? 'text-white' : 'text-[#aaa]'}>{addon.name}</span>
                              </div>
                              <span className="font-mono text-[11px] text-[#F24E1E] font-semibold shrink-0">
                                +₹{addon.price.toLocaleString()}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}

            {/* Founder Context Form */}
            {cart.length > 0 && (
              <div className="bg-[#181818] border border-[#2b2b2b] rounded-xl p-4 mt-4">
                <h4 className="text-xs font-bold text-[#f5f5f5] uppercase tracking-wider mb-2.5">
                  Launch Parameters
                </h4>
                <div className="space-y-2.5">
                  <div>
                    <label className="text-[11px] text-[#888] block mb-1">Brand / Company Name</label>
                    <input 
                      type="text" 
                      value={projectDetails.brandName}
                      onChange={e => setProjectDetails(p => ({ ...p, brandName: e.target.value }))}
                      className="w-full bg-[#121212] border border-[#333] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#F24E1E]"
                      placeholder="e.g. Aura Botanicals"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-[#888] block mb-1">WhatsApp Phone (for Scope Sync)</label>
                    <input 
                      type="text" 
                      value={projectDetails.phone}
                      onChange={e => setProjectDetails(p => ({ ...p, phone: e.target.value }))}
                      className="w-full bg-[#121212] border border-[#333] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#F24E1E]"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer & Actions */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-[#282828] bg-[#161616] space-y-3">
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-[#888]">Indicative Investment Bracket:</span>
                <span className="font-mono text-base font-bold text-white">
                  ₹{total.min.toLocaleString()} – ₹{total.max.toLocaleString()}
                </span>
              </div>
              <p className="text-[11px] text-[#666] leading-tight">
                *Includes Scope Contract bounds. Zero surprises. Final scope confirmed during 15-min launch triage.
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={handleShareUrl}
                  className="flex items-center justify-center gap-1.5 bg-[#222] hover:bg-[#282828] border border-[#383838] py-2.5 px-3 rounded-lg text-xs font-semibold text-white transition"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#aaa]" />
                  {copied ? 'Copied Link!' : 'Share Plan'}
                </button>

                <button
                  onClick={handleWhatsAppBrief}
                  className="flex items-center justify-center gap-1.5 bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 py-2.5 px-3 rounded-lg text-xs font-semibold text-[#25D366] transition"
                >
                  <Send className="w-3.5 h-3.5" />
                  WhatsApp Brief
                </button>
              </div>

              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setActiveTab('workspace');
                }}
                className="w-full flex items-center justify-center gap-2 bg-[#F24E1E] hover:bg-[#FF6E42] text-white py-3 px-4 rounded-lg font-semibold text-xs tracking-wide uppercase transition shadow-lg shadow-[#F24E1E]/20"
              >
                <span>Initialize Client Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
