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

export const App: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[#0d0d0d] text-[#f5f5f5]">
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

      {/* Global Minimal Footer */}
      <footer className="border-t border-[#1f1f1f] bg-[#0a0a0a] py-12 text-xs text-[#666]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="font-bold text-white text-sm">Build with Intent</span>
              <span className="text-[10px] font-mono uppercase bg-[#222] text-[#888] px-1.5 py-0.5 rounded">
                Prototype v1.0
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#555]">
              Designed for Conversion, Not Just for Looks • Intent Studios 2026
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <button onClick={() => setActiveTab('storefront')} className="hover:text-white transition">Home</button>
            <button onClick={() => setActiveTab('diagnostic')} className="hover:text-white transition">Diagnostic</button>
            <button onClick={() => setActiveTab('services')} className="hover:text-white transition">Services (9)</button>
            <button onClick={() => setActiveTab('compare')} className="hover:text-white transition">Compare Lab</button>
            <button onClick={() => setActiveTab('workspace')} className="text-[#22c55e] hover:underline transition">Client Hub</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
