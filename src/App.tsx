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
import { Footer } from './components/Footer';
import { AmbientHazes } from './components/taffy/AmbientHazes';

export const App: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf7f2] text-[#111111] font-sans selection:bg-[#f28c38] selection:text-white relative">
      {/* Exact Taffy Ambient Glowing Radial Hazes */}
      <AmbientHazes />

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

      {/* Taffy Pure Light Mode Footer Card */}
      <Footer />
    </div>
  );
};

export default App;
