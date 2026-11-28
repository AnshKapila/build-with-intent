import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkle } from './taffy/Sparkle';
import { Button } from './taffy/Button';
import { ArrowUpRight, Check, Compass, Layers } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveTab } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  return (
    <footer className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-20">
      {/* Taffy Signature Footer Card */}
      <div className="taffy-card p-8 sm:p-12 border border-black/8 shadow-[0_20px_50px_rgba(0,0,0,0.05)] bg-white relative overflow-hidden">
        {/* Top Row: Newsletter */}
        <div className="grid lg:grid-cols-2 gap-8 items-center pb-10 border-b border-black/6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkle className="w-4 h-4 text-[#f28c38]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9a9a9a]">Weekly Dispatch</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
              Growth notes, <span className="taffy-serif-accent font-normal italic">every Monday</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#6f6f6f] mt-1.5 font-light leading-relaxed max-w-md">
              One short email with the hooks, storefront formats and numbers that worked for our D2C brands last week. Zero spam.
            </p>
          </div>

          <div>
            {subscribed ? (
              <div className="flex items-center gap-2 pill-mint px-4 py-3 rounded-full text-xs font-semibold">
                <Check className="w-4 h-4 text-[#1b4332]" />
                <span>You're on the list! First breakdown lands this Monday at 8 AM.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email..."
                  required
                  className="flex-1 bg-[#f5f3ef] border border-black/8 rounded-full px-5 py-3 text-xs text-[#111111] placeholder:text-[#9a9a9a] focus:outline-none focus:border-black/25 transition"
                />
                <Button variant="dark" size="md" type="submit" className="shrink-0">
                  Subscribe
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Middle Row: Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-10 border-b border-black/6 text-xs">
          {/* Col 1: Storefront */}
          <div>
            <span className="font-bold text-[#111111] uppercase tracking-wider text-[11px] block mb-3">
              Storefront
            </span>
            <ul className="space-y-2.5 text-[#6f6f6f]">
              <li>
                <button onClick={() => setActiveTab('storefront')} className="hover:text-[#111111] transition">
                  Overview & Bento
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('services')} className="hover:text-[#111111] transition">
                  All 19 Services & Add-ons
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('proof')} className="hover:text-[#111111] transition">
                  Results & Reel Proof
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('compare')} className="hover:text-[#111111] transition">
                  Sprint Bundles & Pricing
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Diagnostics */}
          <div>
            <span className="font-bold text-[#111111] uppercase tracking-wider text-[11px] block mb-3">
              Diagnostics
            </span>
            <ul className="space-y-2.5 text-[#6f6f6f]">
              <li>
                <button onClick={() => setActiveTab('diagnostic')} className="hover:text-[#f28c38] transition flex items-center gap-1 font-medium text-[#111111]">
                  <Compass className="w-3.5 h-3.5 text-[#f28c38]" />
                  <span>Free Brand Audit</span>
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('diagnostic')} className="hover:text-[#111111] transition">
                  Instagram DM Leak Check
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('diagnostic')} className="hover:text-[#111111] transition">
                  3-Phase Launch Roadmap
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('services')} className="hover:text-[#111111] transition">
                  Build Me Package 1
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Operations Hub */}
          <div>
            <span className="font-bold text-[#111111] uppercase tracking-wider text-[11px] block mb-3">
              Client Operations
            </span>
            <ul className="space-y-2.5 text-[#6f6f6f]">
              <li>
                <button onClick={() => setActiveTab('workspace')} className="hover:text-[#111111] transition flex items-center gap-1 font-medium text-[#1b4332]">
                  <Layers className="w-3.5 h-3.5 text-[#1b4332]" />
                  <span>Client Hub Sign-in</span>
                </button>
              </li>
              <li>
                <span className="text-[#9a9a9a]">Deterministic Scope Contracts</span>
              </li>
              <li>
                <span className="text-[#9a9a9a]">Your Move / Our Move Tracking</span>
              </li>
              <li>
                <span className="text-[#9a9a9a]">Figma / Shopify Handoffs</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Direct Inquiries */}
          <div>
            <span className="font-bold text-[#111111] uppercase tracking-wider text-[11px] block mb-3">
              Direct Contact
            </span>
            <p className="text-[#6f6f6f] mb-3 leading-relaxed font-light">
              Discuss your D2C build directly with our design architects on WhatsApp.
            </p>
            <a
              href="https://wa.me/919876543210?text=Hi%20Intent%2C%20we%20want%20to%20discuss%20our%20D2C%20storefront%20launch"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 btn-taffy-dark px-3.5 py-2 text-xs font-semibold"
            >
              <span>WhatsApp Architects</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#f28c38]" />
            </a>
          </div>
        </div>

        {/* Bottom Row: Copyright & Socials */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#9a9a9a]">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#111111]">Intent Commerce.</span>
            <span>All rights reserved © {new Date().getFullYear()}</span>
            <span>·</span>
            <span className="text-[#1b4332] font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3bb273]" />
              Accepting Q2/Q3 Cohort Sprints
            </span>
          </div>

          <div className="flex items-center gap-4 text-[#6f6f6f]">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-[#111111] transition">Twitter (X)</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#111111] transition">Instagram</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#111111] transition">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
