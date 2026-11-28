import React from 'react';
import { useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Storefront } from './components/Storefront';
import { Diagnostic } from './components/Diagnostic';
import { ServicesCatalog } from './components/ServicesCatalog';
import { CompareLab } from './components/CompareLab';
import { ProofBoard } from './components/ProofBoard';
import { Workspace } from './components/Workspace';
import { CartDrawer } from './components/CartDrawer';
import { ScopeModal } from './components/ScopeModal';
import { ArrowUpRight, Compass, ShieldCheck, ShoppingBag, Sparkles } from 'lucide-react';

export const App: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[#0c0c0e] text-[#f3f3f5] font-sans selection:bg-[#f28c38] selection:text-black">
      {/* Global Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'storefront' && <Storefront />}
        {activeTab === 'diagnostic' && <Diagnostic />}
        {activeTab === 'services' && <ServicesCatalog />}
        {activeTab === 'compare' && <CompareLab />}
        {activeTab === 'proof' && <ProofBoard />}
        {activeTab === 'workspace' && <Workspace />}
      </main>

      {/* Global Modals & Drawers */}
      <CartDrawer />
      <ScopeModal />

      {/* Taffy + Dewly Hybrid Footer */}
      <footer className="border-t border-[#1f1f26] bg-[#09090b] py-16 text-xs text-[#71717a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#1c1c22]">
            {/* Col 1: Brand Info */}
            <div className="space-y-3 md:col-span-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-base tracking-tight">Intent Commerce</span>
                <span className="text-[10px] font-mono uppercase bg-[#291e16] text-[#f28c38] px-2 py-0.5 rounded-full border border-[#4a3022]">
                  v2.0
                </span>
              </div>
              <p className="text-xs text-[#8a8a92] leading-relaxed font-light">
                Productised brand architecture for ambitious D2C and modern consumer brands. Built for conversion clarity and zero scope surprises.
              </p>
              <div className="flex items-center gap-2 text-[11px] text-[#b5d49a] font-mono">
                <span className="w-2 h-2 rounded-full bg-[#b5d49a]"></span>
                Accepting Q1 Cohort Sprints
              </div>
            </div>

            {/* Col 2: E-Commerce Navigation */}
            <div>
              <span className="font-mono text-[11px] text-white uppercase tracking-wider font-semibold block mb-3">
                Storefront
              </span>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => setActiveTab('storefront')} className="hover:text-white transition">All Services & Routines</button></li>
                <li><button onClick={() => setActiveTab('diagnostic')} className="hover:text-[#f28c38] transition flex items-center gap-1"><Compass className="w-3 h-3 text-[#f28c38]" /> Launch Diagnostic</button></li>
                <li><button onClick={() => setActiveTab('services')} className="hover:text-white transition">Full Catalog (9 Services)</button></li>
                <li><button onClick={() => setActiveTab('compare')} className="hover:text-white transition">Compare Sprint Bundles</button></li>
              </ul>
            </div>

            {/* Col 3: Client Hub & Trust */}
            <div>
              <span className="font-mono text-[11px] text-white uppercase tracking-wider font-semibold block mb-3">
                Client Workspace
              </span>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => setActiveTab('workspace')} className="text-[#b5d49a] hover:underline transition">The Client Hub (Sign-in)</button></li>
                <li><button onClick={() => setActiveTab('proof')} className="hover:text-white transition">Proof Board & Before/After</button></li>
                <li><span className="text-[#555]">Deterministic Scope Contracts</span></li>
                <li><span className="text-[#555]">Your Move / Our Move Tracking</span></li>
              </ul>
            </div>

            {/* Col 4: Direct Inquiries */}
            <div>
              <span className="font-mono text-[11px] text-white uppercase tracking-wider font-semibold block mb-3">
                Direct Sprint Inquiry
              </span>
              <p className="text-xs text-[#8a8a92] mb-3 leading-relaxed font-light">
                Got a custom brief or institutional portfolio requirement?
              </p>
              <a 
                href="https://wa.me/919876543210?text=Hi%20Intent%20Studios%2C%20we%20want%20to%20discuss%20our%20D2C%20launch"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#25D366] border border-[#25D366]/30 px-3.5 py-1.5 rounded-full text-xs font-semibold transition"
              >
                <span>WhatsApp Design Lead</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] text-[#555]">
            <p>© 2026 Intent Studios & Build with Intent. All rights reserved.</p>
            <p className="font-mono">Taffy & Dewly Inspired Architecture • Built with Zero Paid AI APIs</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
