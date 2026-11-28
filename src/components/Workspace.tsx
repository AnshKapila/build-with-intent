import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  CheckCircle2, Clock, AlertCircle, ArrowUpRight, FileText, 
  Send, ThumbsUp, MessageSquare, Download, Layers, ShieldCheck, 
  Check, ChevronRight, Sparkles 
} from 'lucide-react';

export const Workspace: React.FC = () => {
  const { 
    projectDetails, 
    cart, 
    workspaceView, 
    setWorkspaceView,
    completedTasks,
    toggleTask,
    approvalStatus,
    setApprovalStatus,
    revisionComment,
    setRevisionComment
  } = useApp();

  const [activeTab, setActiveTab] = useState<'action' | 'approvals' | 'vault' | 'compliance'>('action');

  const intakeTasks = [
    { id: 'task-formula', title: 'Upload Product Ingredients & Formulation Sheet', due: 'In 2 Days', category: 'Packaging' },
    { id: 'task-dieline', title: 'Attach Bottle / Jar Dieline Template from Vendor', due: 'In 3 Days', category: 'Manufacturing' },
    { id: 'task-gst', title: 'Verify GSTIN & Return Policy for Razorpay KYC', due: 'Completed', category: 'Legal' }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Top Demo Simulation Switcher */}
      <div className="bg-[#141417] border border-[#25252e] rounded-2xl p-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-mono text-[#f28c38] uppercase font-bold tracking-wider">Demo Time Machine:</span>
          <span className="text-[#8a8a92] font-light">Simulate client lifecycle progression</span>
        </div>

        <div className="flex items-center gap-1 bg-[#18181e] p-1 rounded-full border border-[#2b2b36]">
          <button
            onClick={() => setWorkspaceView('day1')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
              workspaceView === 'day1' ? 'bg-[#f28c38] text-black shadow-sm' : 'text-[#8a8a92] hover:text-white'
            }`}
          >
            Day 1: Onboarding Sprint
          </button>
          <button
            onClick={() => {
              setWorkspaceView('day14');
              setActiveTab('approvals');
            }}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
              workspaceView === 'day14' ? 'bg-[#b5d49a] text-black shadow-sm' : 'text-[#8a8a92] hover:text-white'
            }`}
          >
            Day 14: Review & Approvals
          </button>
        </div>
      </div>

      {/* SECTION: "YOUR MOVE / OUR MOVE" STATUS STRIP */}
      {workspaceView === 'day1' ? (
        <div className="bg-[#291e16] border border-[#4a3022] rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#38261a] border border-[#523422] flex items-center justify-center text-[#f28c38] shrink-0">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase bg-[#f28c38] text-black font-bold px-2.5 py-0.5 rounded-full">
                  Your Move
                </span>
                <span className="text-xs text-[#f28c38] font-mono">Action Required to Unblock Production</span>
              </div>
              <h3 className="text-xl font-bold text-white mt-1">
                Upload Primary Packaging Dielines for {projectDetails.brandName}
              </h3>
              <p className="text-xs text-[#d1d1db] mt-0.5 font-light">
                Our design team is ready to begin label typography layouts. Please attach your vendor's CAD/PDF dieline below.
              </p>
            </div>
          </div>
          <button 
            onClick={() => toggleTask('task-dieline')}
            className="bg-[#f28c38] hover:bg-[#ff9a47] text-black font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full transition shrink-0 shadow-lg shadow-[#f28c38]/20"
          >
            Mark Uploaded
          </button>
        </div>
      ) : (
        <div className="bg-[#19261a] border border-[#2d442e] rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#233825] border border-[#2f4d32] flex items-center justify-center text-[#b5d49a] shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase bg-[#b5d49a] text-black font-bold px-2.5 py-0.5 rounded-full">
                  Your Move: Approvals
                </span>
                <span className="text-xs text-[#b5d49a] font-mono">1 Milestone Awaiting Client Decision</span>
              </div>
              <h3 className="text-xl font-bold text-white mt-1">
                Brand Identity & Monocarton Packaging v1.2 Ready for Sign-off
              </h3>
              <p className="text-xs text-[#d1d1db] mt-0.5 font-light">
                Phase 1 sprint deliverable completed by Ansh Kapila & team. Review proofs and approve to unlock Storefront development.
              </p>
            </div>
          </div>
          <button 
            onClick={() => setActiveTab('approvals')}
            className="bg-[#b5d49a] hover:bg-[#c9e8af] text-black font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full transition shrink-0 shadow-lg shadow-[#b5d49a]/20"
          >
            Review Deliverables
          </button>
        </div>
      )}

      {/* Main Workspace Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-[#24242c] pb-3 text-xs font-medium">
        <button
          onClick={() => setActiveTab('action')}
          className={`px-4 py-2 rounded-full transition ${
            activeTab === 'action' ? 'bg-[#22222a] text-white font-semibold' : 'text-[#8a8a92] hover:text-white'
          }`}
        >
          Overview & Intake Tasks
        </button>
        <button
          onClick={() => setActiveTab('approvals')}
          className={`px-4 py-2 rounded-full flex items-center gap-1.5 transition ${
            activeTab === 'approvals' ? 'bg-[#22222a] text-white font-semibold' : 'text-[#8a8a92] hover:text-white'
          }`}
        >
          <span>Approvals Queue</span>
          {approvalStatus === 'pending' && (
            <span className="w-2 h-2 rounded-full bg-[#f28c38]"></span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('vault')}
          className={`px-4 py-2 rounded-full transition ${
            activeTab === 'vault' ? 'bg-[#22222a] text-white font-semibold' : 'text-[#8a8a92] hover:text-white'
          }`}
        >
          Asset Vault & Files
        </button>
        <button
          onClick={() => setActiveTab('compliance')}
          className={`px-4 py-2 rounded-full transition ${
            activeTab === 'compliance' ? 'bg-[#22222a] text-white font-semibold' : 'text-[#8a8a92] hover:text-white'
          }`}
        >
          India D2C Compliance Tasks
        </button>
      </div>

      {/* TAB CONTENT */}
      {activeTab === 'action' && (
        <div className="grid md:grid-cols-3 gap-6">
          {/* Action List (Left 2 columns) */}
          <div className="md:col-span-2 space-y-4">
            <div className="bg-[#141417] border border-[#25252e] rounded-3xl p-6 shadow-xl">
              <h3 className="text-base font-bold text-white mb-1">Onboarding Asset Intake Queue</h3>
              <p className="text-xs text-[#8a8a92] mb-4 font-light">Required from your team to prevent project delivery delays.</p>

              <div className="space-y-3">
                {intakeTasks.map(t => {
                  const isDone = completedTasks.includes(t.id);
                  return (
                    <div 
                      key={t.id}
                      onClick={() => toggleTask(t.id)}
                      className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition ${
                        isDone 
                          ? 'bg-[#18181e]/50 border-[#222] text-[#666]' 
                          : 'bg-[#18181e] border-[#292934] text-white hover:border-[#383844]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs ${
                          isDone ? 'bg-[#b5d49a] border-[#b5d49a] text-black font-bold' : 'border-[#444]'
                        }`}>
                          {isDone && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <div>
                          <span className={`text-xs font-semibold block ${isDone ? 'line-through text-[#666]' : 'text-white'}`}>
                            {t.title}
                          </span>
                          <span className="text-[10px] text-[#71717a] font-mono">{t.category}</span>
                        </div>
                      </div>
                      <span className={`text-[11px] font-mono ${isDone ? 'text-[#555]' : 'text-[#f28c38]'}`}>
                        {isDone ? 'Done' : t.due}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Plain-English Activity Feed */}
            <div className="bg-[#141417] border border-[#25252e] rounded-3xl p-6 shadow-xl">
              <h3 className="text-base font-bold text-white mb-3">Studio Production Log</h3>
              <div className="space-y-3 text-xs">
                <div className="border-l-2 border-[#b5d49a] pl-3 py-1">
                  <span className="text-white font-semibold block">Ansh Kapila locked Brand Identity tokens</span>
                  <span className="text-[11px] text-[#71717a] font-mono">Yesterday at 4:32 PM</span>
                </div>
                <div className="border-l-2 border-[#f28c38] pl-3 py-1">
                  <span className="text-white font-semibold block">Uploaded Packaging Monocarton v1.2 proofs</span>
                  <span className="text-[11px] text-[#71717a] font-mono">Today at 11:15 AM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Project Summary Card (Right 1 column) */}
          <div className="space-y-4">
            <div className="bg-[#141417] border border-[#25252e] rounded-3xl p-6 space-y-4 shadow-xl">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                Project Profile
              </h4>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-[#71717a] block text-[11px]">Brand Name</span>
                  <span className="text-white font-semibold">{projectDetails.brandName}</span>
                </div>
                <div>
                  <span className="text-[#71717a] block text-[11px]">Target Launch Window</span>
                  <span className="text-white font-semibold font-mono">{projectDetails.targetDays} Days Sprint</span>
                </div>
                <div>
                  <span className="text-[#71717a] block text-[11px]">Studio Contact</span>
                  <span className="text-[#b5d49a] font-semibold">Ansh Kapila (Direct WhatsApp line)</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#24242c]">
                <span className="text-[11px] text-[#8a8a92] block mb-2 uppercase font-mono tracking-wider">Active Services:</span>
                <div className="space-y-1.5 text-xs text-[#bbb]">
                  {cart.map(c => (
                    <div key={c.service.id} className="flex justify-between items-center text-[11.5px]">
                      <span className="truncate pr-2">• {c.service.name}</span>
                      <span className="text-[10px] font-mono text-[#b5d49a]">Active</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB: APPROVALS QUEUE */}
      {activeTab === 'approvals' && (
        <div className="bg-[#141417] border border-[#25252e] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-[#22222a]">
            <div>
              <span className="text-[11px] font-mono uppercase bg-[#291e16] text-[#f28c38] border border-[#4a3022] px-2.5 py-0.5 rounded-full font-semibold">
                Milestone 1 Deliverable
              </span>
              <h2 className="text-2xl font-bold text-white mt-1">Brand Identity & Monocarton Packaging Proof (v1.2)</h2>
              <p className="text-xs text-[#8a8a92] mt-0.5 font-light">Please review the bottle label layouts and vector wordmark below.</p>
            </div>

            <div className="flex items-center gap-2">
              <span className={`text-xs font-mono uppercase font-bold px-3 py-1 rounded-full ${
                approvalStatus === 'approved' ? 'bg-[#19261a] text-[#b5d49a] border border-[#2d442e]' :
                approvalStatus === 'revision' ? 'bg-[#2d1822] text-[#ffa2b4] border border-[#4e2537]' :
                'bg-[#291e16] text-[#f28c38] border border-[#4a3022]'
              }`}>
                {approvalStatus === 'approved' ? 'Approved & Locked' : approvalStatus === 'revision' ? 'Revision Requested' : 'Awaiting Sign-off'}
              </span>
            </div>
          </div>

          {/* Simulated In-App Deliverable Proof Viewer */}
          <div className="bg-[#0e0e11] border border-[#222228] rounded-2xl p-6 text-center">
            <div className="max-w-md mx-auto aspect-[4/3] bg-[#16161a] rounded-2xl border border-[#2b2b36] flex flex-col items-center justify-center p-6 shadow-inner relative overflow-hidden">
              <div className="w-16 h-16 rounded-full bg-[#291e16] border border-[#4a3022] flex items-center justify-center text-[#f28c38] mb-3">
                <FileText className="w-8 h-8" />
              </div>
              <h4 className="font-serif italic text-2xl text-white">Aura Botanicals</h4>
              <p className="text-xs font-mono text-[#aaa] mt-1">Monocarton Dieline • Spot UV Foil Specification</p>
              <span className="text-[10px] text-[#666] font-mono mt-3">PDF Vector Export • 300 DPI CMYK</span>
            </div>
          </div>

          {/* Action Decision Controls */}
          {approvalStatus === 'pending' ? (
            <div className="space-y-4 pt-2">
              <div className="flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  onClick={() => setApprovalStatus('revision')}
                  className="bg-[#1e1e24] hover:bg-[#25252e] border border-[#333340] text-white text-xs font-semibold px-5 py-3 rounded-full transition"
                >
                  Request Specific Revision
                </button>
                <button
                  onClick={() => setApprovalStatus('approved')}
                  className="bg-[#b5d49a] hover:bg-[#c9e8af] text-black text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-full transition shadow-lg shadow-[#b5d49a]/20"
                >
                  Approve Deliverable & Unlock Storefront Sprint
                </button>
              </div>
            </div>
          ) : approvalStatus === 'revision' ? (
            <div className="bg-[#18181e] border border-[#2e2e38] rounded-2xl p-4 space-y-3">
              <h4 className="text-xs font-bold text-[#ffa2b4] uppercase tracking-wider font-mono">
                Provide Revision Feedback (Round 1 of 2 Included):
              </h4>
              <textarea
                value={revisionComment}
                onChange={e => setRevisionComment(e.target.value)}
                placeholder="e.g. Love the typography, but let us make the primary orange tone slightly warmer to match our amber bottles."
                className="w-full bg-[#101013] border border-[#2b2b34] rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#f28c38]"
                rows={3}
              />
              <button
                onClick={() => {
                  alert('Revision request logged to studio board.');
                  setApprovalStatus('pending');
                }}
                className="bg-[#f28c38] hover:bg-[#ff9a47] text-black font-semibold text-xs px-5 py-2.5 rounded-full transition"
              >
                Submit Feedback to Design Lead
              </button>
            </div>
          ) : (
            <div className="bg-[#19261a] border border-[#2d442e] rounded-2xl p-4 text-center text-xs text-[#b5d49a]">
              ✓ Milestone locked. Assets automatically filed in the Asset Vault. Storefront development in progress.
            </div>
          )}
        </div>
      )}

      {/* TAB: ASSET VAULT */}
      {activeTab === 'vault' && (
        <div className="bg-[#141417] border border-[#25252e] rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h3 className="text-base font-bold text-white">Deliverable Master Vault</h3>
          <p className="text-xs text-[#8a8a92] font-light">All production-ready files permanently stored with zero data loss.</p>

          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-[#18181e] border border-[#25252e] rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#f28c38]" />
                <div>
                  <span className="text-xs font-semibold text-white block">Aura_Brand_Bible_v1.pdf</span>
                  <span className="text-[10px] text-[#71717a] font-mono">14.2 MB • Vector Guidelines</span>
                </div>
              </div>
              <button className="text-[#888] hover:text-white p-1.5 rounded-full hover:bg-[#222] transition" title="Download">
                <Download className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#18181e] border border-[#25252e] rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#b5d49a]" />
                <div>
                  <span className="text-xs font-semibold text-white block">Monocarton_Print_Dieline.ai</span>
                  <span className="text-[10px] text-[#71717a] font-mono">32.8 MB • CMYK 300DPI</span>
                </div>
              </div>
              <button className="text-[#888] hover:text-white p-1.5 rounded-full hover:bg-[#222] transition" title="Download">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB: COMPLIANCE CHECKLIST */}
      {activeTab === 'compliance' && (
        <div className="bg-[#141417] border border-[#25252e] rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
          <h3 className="text-base font-bold text-white">India D2C Launch Readiness Tracker</h3>
          <p className="text-xs text-[#8a8a92] font-light">Ensure regulatory policies and merchant verification pass before turning on paid ads.</p>

          <div className="space-y-2.5 pt-2">
            {[
              { title: 'Registered Business Name & Grievance Officer in Website Footer', status: 'Mandatory for Razorpay KYC' },
              { title: 'Transparent Refund & Cancellation Policy (7-Day window)', status: 'Required by Meta Ads' },
              { title: 'Active Current Account GSTIN matching domain credentials', status: 'Invoicing Setup' }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-[#18181e] border border-[#25252e] rounded-2xl text-xs">
                <span className="text-[#d1d1db] font-medium">• {item.title}</span>
                <span className="text-[11px] font-mono text-[#f28c38] font-semibold">{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
