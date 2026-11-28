import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Check, AlertCircle, ArrowRight, Trash2, Send, Share2, Copy, ShoppingBag, Sparkles } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { cart, removeFromCart, toggleAddon, isCartOpen, setIsCartOpen, calculateTotal, projectDetails, setProjectDetails, setActiveTab } = useApp();
  const [copied, setCopied] = useState(false);
  const total = calculateTotal();

  const addonTotal = cart.reduce((acc, item) => {
    return acc + item.selectedAddonIds.reduce((sum, id) => {
      const a = item.service.addons.find(ad => ad.id === id);
      return sum + (a ? a.price : 0);
    }, 0);
  }, 0);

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
    const msg = `*BUILD WITH INTENT — D2C LAUNCH BAG*%0A%0A*Brand Name:* ${projectDetails.brandName}%0A*Target Launch:* ${projectDetails.targetDays} Days%0A*Indicative Range:* ₹${total.min.toLocaleString()} - ₹${total.max.toLocaleString()}%0A%0A*Selected Services:*%0A${itemsList}%0A%0APlease confirm sprint availability for our launch.`;
    window.open(`https://wa.me/919876543210?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
      ></div>

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#101013] border-l border-[#24242c] text-white flex flex-col shadow-2xl">
          {/* Header */}
          <div className="p-5 border-b border-[#22222a] flex items-center justify-between bg-[#141418]">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-white tracking-tight">Your Launch Bag</h3>
                <span className="text-[11px] font-mono bg-[#19261a] text-[#b5d49a] px-2.5 py-0.5 rounded-full border border-[#2d442e] font-semibold">
                  {cart.length} Services
                </span>
              </div>
              <p className="text-xs text-[#8a8a92] mt-0.5 font-light">100% locked Scope Contracts • Zero surprises</p>
            </div>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="text-[#888] hover:text-white p-1.5 rounded-full hover:bg-[#222228] transition"
              aria-label="Close Bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Dependency Alert if any */}
          {dependencyWarnings.length > 0 && (
            <div className="bg-[#291e16] border-b border-[#4a3022] p-3.5 text-xs text-[#f28c38] flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#f28c38]" />
              <div>
                <span className="font-semibold block mb-0.5">Sequence Recommendation:</span>
                {dependencyWarnings.map((w, idx) => (
                  <p key={idx} className="text-[11.5px] leading-relaxed text-[#f28c38]/90">{w}</p>
                ))}
              </div>
            </div>
          )}

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-20 text-[#6f6f76]">
                <div className="w-12 h-12 rounded-full bg-[#16161a] border border-[#26262e] mx-auto flex items-center justify-center text-[#999] mb-3">
                  <ShoppingBag className="w-5 h-5 text-[#f28c38]" />
                </div>
                <p className="text-sm text-white font-medium">Your launch bag is empty.</p>
                <p className="text-xs text-[#777] mt-1">Run the diagnostic or pick services from the catalog.</p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setActiveTab('diagnostic');
                  }}
                  className="mt-4 text-xs font-semibold text-black bg-[#f28c38] hover:bg-[#ff9a47] px-5 py-2 rounded-full transition shadow-md shadow-[#f28c38]/20"
                >
                  Start Launch Diagnostic
                </button>
              </div>
            ) : (
              cart.map(({ service, selectedAddonIds }) => (
                <div key={service.id} className="bg-[#141418] border border-[#24242c] rounded-2xl p-4 transition hover:border-[#383844]">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono uppercase bg-[#1f1f26] text-[#b5d49a] px-2 py-0.5 rounded-full border border-[#2e2e38]">
                        {service.category} • {service.turnaround}
                      </span>
                      <h4 className="font-semibold text-sm text-white mt-1.5">{service.name}</h4>
                      <p className="text-xs font-mono text-[#f28c38] font-bold mt-0.5">{service.priceRange}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(service.id)}
                      className="text-[#666] hover:text-[#ff6b6b] p-1.5 rounded-full hover:bg-[#202028] transition"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Addons Section */}
                  {service.addons.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-[#202026]">
                      <span className="text-[10px] font-mono font-semibold text-[#71717a] block mb-2 uppercase tracking-wider">
                        Available Add-ons:
                      </span>
                      <div className="space-y-1.5">
                        {service.addons.map(addon => {
                          const isChecked = selectedAddonIds.includes(addon.id);
                          return (
                            <div 
                              key={addon.id}
                              onClick={() => toggleAddon(service.id, addon.id)}
                              className={`flex items-center justify-between p-2 rounded-xl cursor-pointer border text-xs transition ${
                                isChecked 
                                  ? 'bg-[#291e16] border-[#4a3022] text-white' 
                                  : 'bg-[#18181e] border-[#25252e] text-[#888] hover:border-[#333340]'
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <div className={`w-3.5 h-3.5 rounded flex items-center justify-center border text-[9px] ${
                                  isChecked ? 'bg-[#f28c38] border-[#f28c38] text-black font-bold' : 'border-[#444]'
                                }`}>
                                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                                </div>
                                <span className={isChecked ? 'text-white' : 'text-[#a1a1aa]'}>{addon.name}</span>
                              </div>
                              <span className="font-mono text-[11px] text-[#f28c38] font-semibold shrink-0">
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
          </div>

          {/* Footer & Checkout Area */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-[#22222a] bg-[#141418] space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs text-[#8a8a92]">
                  <span>Total Scope Estimate:</span>
                  <span className="text-white font-mono font-semibold">
                    ₹{total.min.toLocaleString()} – ₹{total.max.toLocaleString()}
                  </span>
                </div>
                {addonTotal > 0 && (
                  <div className="flex justify-between items-center text-xs text-[#8a8a92]">
                    <span>Selected Add-ons:</span>
                    <span className="text-[#b5d49a] font-mono font-semibold">
                      +₹{addonTotal.toLocaleString()}
                    </span>
                  </div>
                )}
                <div className="pt-2 border-t border-[#22222a] flex justify-between items-baseline">
                  <div>
                    <span className="text-sm font-bold text-white block">Grand Total:</span>
                    <span className="text-[10px] text-[#71717a]">Locked Scope • No Hourly Surprise</span>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-mono font-bold text-[#f28c38]">
                      ₹{total.min.toLocaleString()} – ₹{total.max.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={handleWhatsAppBrief}
                  className="w-full bg-[#25D366] hover:bg-[#20ba59] text-black font-semibold py-3 px-4 rounded-full text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20"
                >
                  <Send className="w-4 h-4 text-black" />
                  <span>Send Specification to WhatsApp (1-Click)</span>
                </button>

                <div className="flex gap-2">
                  <button
                    onClick={handleShareUrl}
                    className="flex-1 bg-[#1a1a20] hover:bg-[#24242c] border border-[#2b2b36] text-[#d4d4d8] py-2.5 px-3 rounded-full text-xs font-medium transition flex items-center justify-center gap-1.5"
                  >
                    <Share2 className="w-3.5 h-3.5 text-[#f28c38]" />
                    <span>{copied ? 'Link Copied!' : 'Copy Plan URL'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setActiveTab('workspace');
                    }}
                    className="flex-1 bg-[#1a261b] hover:bg-[#223623] border border-[#2d442e] text-[#b5d49a] py-2.5 px-3 rounded-full text-xs font-semibold transition flex items-center justify-center gap-1.5"
                  >
                    <span>Open Client Hub</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
