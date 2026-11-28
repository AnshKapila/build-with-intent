import React, { createContext, useContext, useState, useEffect } from 'react';
import { SERVICES } from '../data/catalog';
import type { ServiceProduct, RoadmapRecommendation } from '../data/catalog';

export interface CartItem {
  service: ServiceProduct;
  selectedAddonIds: string[];
}

export interface ProjectDetails {
  brandName: string;
  phone: string;
  targetDays: number;
}

interface AppContextType {
  activeTab: 'storefront' | 'diagnostic' | 'services' | 'compare' | 'proof' | 'workspace';
  setActiveTab: (tab: 'storefront' | 'diagnostic' | 'services' | 'compare' | 'proof' | 'workspace') => void;
  cart: CartItem[];
  addToCart: (service: ServiceProduct, addonIds?: string[]) => void;
  removeFromCart: (serviceId: string) => void;
  toggleAddon: (serviceId: string, addonId: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  selectedServiceForModal: ServiceProduct | null;
  setSelectedServiceForModal: (service: ServiceProduct | null) => void;
  diagnosticAnswers: Record<string, string>;
  setDiagnosticAnswer: (questionId: string, value: string) => void;
  instagramHandle: string;
  setInstagramHandle: (handle: string) => void;
  generatedRoadmap: RoadmapRecommendation[];
  generateRoadmapFromAnswers: () => void;
  syncRoadmapToCart: () => void;
  projectDetails: ProjectDetails;
  setProjectDetails: React.Dispatch<React.SetStateAction<ProjectDetails>>;
  workspaceView: 'day1' | 'day14';
  setWorkspaceView: (view: 'day1' | 'day14') => void;
  completedTasks: string[];
  toggleTask: (taskId: string) => void;
  approvalStatus: 'pending' | 'approved' | 'revision';
  setApprovalStatus: (status: 'pending' | 'approved' | 'revision') => void;
  revisionComment: string;
  setRevisionComment: (comment: string) => void;
  calculateTotal: () => { min: number; max: number };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<'storefront' | 'diagnostic' | 'services' | 'compare' | 'proof' | 'workspace'>('storefront');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedServiceForModal, setSelectedServiceForModal] = useState<ServiceProduct | null>(null);

  // Cart state persisted to localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('bwi_cart');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    // Default starter item
    const defaultService = SERVICES.find(s => s.id === 'srv-shopify-web') || SERVICES[0];
    return defaultService ? [{ service: defaultService, selectedAddonIds: ['add-ecom-whatsapp'] }] : [];
  });

  const [diagnosticAnswers, setDiagnosticAnswers] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('bwi_answers');
    return saved ? JSON.parse(saved) : {
      'q-channel': 'dms',
      'q-store': 'none',
      'q-brand': 'logo_only',
      'q-content': 'phone_only',
      'q-budget': 'tier_growth'
    };
  });

  const [instagramHandle, setInstagramHandle] = useState('@auraskincare');
  const [generatedRoadmap, setGeneratedRoadmap] = useState<RoadmapRecommendation[]>([]);

  const [projectDetails, setProjectDetails] = useState<ProjectDetails>(() => {
    const saved = localStorage.getItem('bwi_project');
    return saved ? JSON.parse(saved) : {
      brandName: 'Aura Botanicals',
      phone: '+91 98765 43210',
      targetDays: 45
    };
  });

  // Workspace simulation state
  const [workspaceView, setWorkspaceView] = useState<'day1' | 'day14'>('day1');
  const [completedTasks, setCompletedTasks] = useState<string[]>(['task-gst']);
  const [approvalStatus, setApprovalStatus] = useState<'pending' | 'approved' | 'revision'>('pending');
  const [revisionComment, setRevisionComment] = useState('');

  useEffect(() => {
    localStorage.setItem('bwi_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('bwi_answers', JSON.stringify(diagnosticAnswers));
  }, [diagnosticAnswers]);

  useEffect(() => {
    localStorage.setItem('bwi_project', JSON.stringify(projectDetails));
  }, [projectDetails]);

  const setDiagnosticAnswer = (questionId: string, value: string) => {
    setDiagnosticAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const addToCart = (service: ServiceProduct, addonIds: string[] = []) => {
    setCart(prev => {
      const exists = prev.find(item => item.service.id === service.id);
      if (exists) {
        return prev.map(item => item.service.id === service.id ? { ...item, selectedAddonIds: Array.from(new Set([...item.selectedAddonIds, ...addonIds])) } : item);
      }
      return [...prev, { service, selectedAddonIds: addonIds }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (serviceId: string) => {
    setCart(prev => prev.filter(item => item.service.id !== serviceId));
  };

  const toggleAddon = (serviceId: string, addonId: string) => {
    setCart(prev => prev.map(item => {
      if (item.service.id !== serviceId) return item;
      const has = item.selectedAddonIds.includes(addonId);
      return {
        ...item,
        selectedAddonIds: has 
          ? item.selectedAddonIds.filter(id => id !== addonId)
          : [...item.selectedAddonIds, addonId]
      };
    }));
  };

  const clearCart = () => setCart([]);

  const generateRoadmapFromAnswers = () => {
    const recs: RoadmapRecommendation[] = [];

    // Rule 1: Brand & Identity
    if (diagnosticAnswers['q-brand'] === 'scratch_brand' || diagnosticAnswers['q-brand'] === 'none') {
      recs.push({ serviceId: 'srv-rebrand', tier: 'BUY_NOW', phase: 1, reason: 'Zero brand foundations detected. A full identity system must be locked before printing packaging.' });
    } else if (diagnosticAnswers['q-brand'] === 'need_packaging' || diagnosticAnswers['q-brand'] === 'logo_only') {
      recs.push({ serviceId: 'srv-logo-quick', tier: 'BUY_NOW', phase: 1, reason: 'Need vector asset exports & color token kit before packaging dielines can proceed.' });
      recs.push({ serviceId: 'srv-packaging', tier: 'BUY_NOW', phase: 1, reason: 'Essential for getting bottle containers and outer cartons into factory production.' });
    } else {
      recs.push({ serviceId: 'srv-packaging', tier: 'BUY_LATER', phase: 1, reason: 'Identity exists. Verify dielines with print vendor.' });
    }

    // Rule 2: Photography & 3D Assets
    if (diagnosticAnswers['q-content'] === 'zero_ads' || diagnosticAnswers['q-content'] === 'none' || diagnosticAnswers['q-content'] === 'phone_only') {
      recs.push({ serviceId: 'srv-3d-renders', tier: 'BUY_NOW', phase: 2, reason: 'Storefront cannot launch without studio-grade visuals. Photorealistic 3D renders allow pre-orders weeks early.' });
    } else {
      recs.push({ serviceId: 'srv-video-ads', tier: 'BUY_LATER', phase: 3, reason: 'Short-form hook reels sequenced for post-launch paid traffic.' });
    }

    // Rule 3: Digital Storefront (Shopify Website Architecture)
    const channels = diagnosticAnswers['q-channel'] || '';
    if (diagnosticAnswers['q-store'] === 'none' || channels.includes('dms') || channels.includes('whatsapp')) {
      recs.push({ serviceId: 'srv-shopify-web', tier: 'BUY_NOW', phase: 2, reason: 'Critical priority. Replaces leaky manual DMs and WhatsApp chat orders with automated 1-click UPI checkout.' });
    } else {
      recs.push({ serviceId: 'srv-speed-upi', tier: 'BUY_NOW', phase: 2, reason: 'Existing store conversion optimization: sub-2s mobile speed and native 1-click UPI flow.' });
    }

    // Rule 4: Retention & WhatsApp
    recs.push({ serviceId: 'srv-whatsapp-ret', tier: 'BUY_NOW', phase: 2, reason: 'Essential for Indian D2C: Automates abandoned cart recovery and 1-click COD confirmation.' });

    // Rule 5: Ads Strategy
    if (diagnosticAnswers['q-content'] === 'ad_fatigue') {
      recs.push({ serviceId: 'srv-video-ads', tier: 'BUY_NOW', phase: 3, reason: '3 Opening hooks test to beat ad fatigue and lower customer acquisition costs.' });
    } else {
      recs.push({ serviceId: 'srv-video-ads', tier: 'BUY_LATER', phase: 3, reason: 'Scale creative testing once conversion funnel is proven.' });
    }

    setGeneratedRoadmap(recs);
  };

  const syncRoadmapToCart = () => {
    const buyNowRecs = generatedRoadmap.filter(r => r.tier === 'BUY_NOW');
    const newItems: CartItem[] = [];

    buyNowRecs.forEach(r => {
      const s = SERVICES.find(srv => srv.id === r.serviceId);
      if (s) {
        newItems.push({ service: s, selectedAddonIds: s.addons.slice(0, 1).map(a => a.id) });
      }
    });

    setCart(newItems);
    setIsCartOpen(true);
  };

  const toggleTask = (taskId: string) => {
    setCompletedTasks(prev => 
      prev.includes(taskId) ? prev.filter(t => t !== taskId) : [...prev, taskId]
    );
  };

  const calculateTotal = () => {
    let min = 0;
    let max = 0;
    cart.forEach(item => {
      min += item.service.minPrice;
      max += item.service.maxPrice;
      item.selectedAddonIds.forEach(addonId => {
        const addon = item.service.addons.find(a => a.id === addonId);
        if (addon) {
          min += addon.price;
          max += addon.price;
        }
      });
    });
    return { min, max };
  };

  return (
    <AppContext.Provider value={{
      activeTab,
      setActiveTab,
      cart,
      addToCart,
      removeFromCart,
      toggleAddon,
      clearCart,
      isCartOpen,
      setIsCartOpen,
      selectedServiceForModal,
      setSelectedServiceForModal,
      diagnosticAnswers,
      setDiagnosticAnswer,
      instagramHandle,
      setInstagramHandle,
      generatedRoadmap,
      generateRoadmapFromAnswers,
      syncRoadmapToCart,
      projectDetails,
      setProjectDetails,
      workspaceView,
      setWorkspaceView,
      completedTasks,
      toggleTask,
      approvalStatus,
      setApprovalStatus,
      revisionComment,
      setRevisionComment,
      calculateTotal
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
