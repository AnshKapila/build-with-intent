import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  CheckCircle2, Clock, AlertCircle, ArrowUpRight, FileText, 
  Send, ThumbsUp, MessageSquare, Download, Layers, ShieldCheck, 
  Check, ChevronRight 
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
      <div className="bg-[#141414] border border-[#262626] rounded-xl p-3 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-mono text-[#F24E1E] uppercase font-bold tracking-wider">Demo Time Machine:</span>
          <span className="text-[#888]">Simulate client lifecycle progression</span>
        </div>

        <div className="flex items-center gap-1 bg-[#1a1a1a] p-1 rounded-lg border border-[#333]">
          <button
            onClick={() => setWorkspaceView('day1')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
              workspaceView === 'day1' ? 'bg-[#F24E1E] text-white shadow-sm' : 'text-[#888] hover:text-white'
            }`}
          >
            Day 1: Onboarding Sprint
          </button>
          <button
            onClick={() => {
              setWorkspaceView('day14');
              setActiveTab('approvals');
            }}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
              workspaceView === 'day14' ? 'bg-[#22c55e] text-black shadow-sm' : 'text-[#888] hover:text-white'
            }`}
          >
            Day 14: Review & Approvals
          </button>
        </div>
      </div>

      {/* SECTION 7.1: "YOUR MOVE / OUR MOVE" STATUS STRIP */}
      {workspaceView === 'day1' ? (
        <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#f59e0b]/20 border border-[#f59e0b]/40 flex items-center justify-center text-[#f59e0b] shrink-0">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase bg-[#f59e0b] text-black font-bold px-2 py-0.5 rounded">
                  Your Move
                </span>
                <span className="text-xs text-[#f59e0b] font-mono">Action Required to Unblock Production</span>
              </div>
              <h3 className="text-lg font-bold text-white mt-1">
                Upload Primary Packaging Dielines for {projectDetails.brandName}
              </h3>
              <p className="text-xs text-[#bbb] mt-0.5">
                Our design team is ready to begin label typography layouts. Please attach your vendor's CAD/PDF dieline below.
              </p>
            </div>
          </div>
          <button 
            onClick={() => toggleTask('task-dieline')}
            className="bg-[#f59e0b] hover:bg-[#d97706] text-black font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl transition shrink-0"
          >
            Mark Uploaded
          </button>
        </div>
      ) : (
        <div className="bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#22c55e]/20 border border-[#22c55e]/40 flex items-center justify-center text-[#22c55e] shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase bg-[#22c55e] text-black font-bold px-2 py-0.5 rounded">
                  Your Move: Approvals
                </span>
                <span className="text-xs text-[#22c55e] font-mono">1 Milestone Awaiting Client Decision</span>
              </div>
              <h3 className="text-lg font-bold text-white mt-1">
                Brand Identity & Monocarton Packaging v1.2 Ready for Sign-off
              </h3>
              <p className="text-xs text-[#bbb] mt-0.5">
                Phase 1 sprint deliverable completed by Ansh Kapila & team. Review proofs and approve to unlock Storefront development.
              </p>
            </div>
          </div>
          <button 
            onClick={() => setActiveTab('approvals')}
            className="bg-[#22c55e] hover:bg-[#16a34a] text-black font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl transition shrink-0"
          >
            Review Deliverables
          </button>
        </div>
      )}

      {/* Main Workspace Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-[#282828] pb-3 text-xs font-medium">
        <button
          onClick={() => setActiveTab('action')}
          className={`px-4 py-2 rounded-lg transition ${
            activeTab === 'action' ? 'bg-[#222] text-white font-semibold' : 'text-[#888] hover:text-[#ccc]'
          }`}
        >
          Overview & Intake Tasks
        </button>
        <button
          onClick={() => setActiveTab('approvals')}
          className={`px-4 py-2 rounded-lg flex items-center gap-1.5 transition ${
            activeTab === 'approvals' ? 'bg-[#222] text-white font-semibold' : 'text-[#888] hover:text-[#ccc]'
          }`}
        >
          <span>Approvals Queue</span>
          {approvalStatus === 'pending' && (
            <span className="w-2 h-2 rounded-full bg-[#F24E1E]"></span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('vault')}
          className={`px-4 py-2 rounded-lg transition ${
            activeTab === 'vault' ? 'bg-[#222] text-white font-semibold' : 'text-[#888] hover:text-[#ccc]'
          }`}
        >
          Asset Vault & Files
        </button>
        <button
          onClick={() => setActiveTab('compliance')}
          className={`px-4 py-2 rounded-lg transition ${
            activeTab === 'compliance' ? 'bg-[#222] text-white font-semibold' : 'text-[#888] hover:text-[#ccc]'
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
            <div className="bg-[#141414] border border-[#282828] rounded-2xl p-6">
              <h3 className="text-base font-bold text-white mb-1">Onboarding Asset Intake Queue</h3>
              <p className="text-xs text-[#888] mb-4">Required from your team to prevent project delivery delays.</p>

              <div className="space-y-3">
                {intakeTasks.map(t => {
                  const isDone = completedTasks.includes(t.id);
                  return (
                    <div 
                      key={t.id}
                      onClick={() => toggleTask(t.id)}
                      className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition ${
                        isDone 
                          ? 'bg-[#1b1b1b]/50 border-[#222] text-[#666]' 
                          : 'bg-[#181818] border-[#2e2e2e] text-white hover:border-[#383838]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded border flex items-center justify-center text-xs ${
                          isDone ? 'bg-[#22c55e] border-[#22c55e] text-black' : 'border-[#444]'
                        }`}>
                          {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div>
                          <span className={`text-xs font-semibold block ${isDone ? 'line-through text-[#666]' : 'text-white'}`}>
                            {t.title}
                          </span>
                          <span className="text-[10px] text-[#777] font-mono">{t.category}</span>
                        </div>
                      </div>
                      <span className={`text-[11px] font-mono ${isDone ? 'text-[#555]' : 'text-[#f59e0b]'}`}>
                        {isDone ? 'Done' : t.due}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Plain-English Activity Feed */}
            <div className="bg-[#141414] border border-[#282828] rounded-2xl p-6">
              <h3 className="text-base font-bold text-white mb-3">Studio Production Log</h3>
              <div className="space-y-3 text-xs">
                <div className="border-l-2 border-[#22c55e] pl-3 py-1">
                  <span className="text-white font-semibold block">Ansh Kapila locked Brand Identity tokens</span>
                  <span className="text-[11px] text-[#777] font-mono">Yesterday at 4:32 PM</span>
                </div>
                <div className="border-l-2 border-[#F24E1E] pl-3 py-1">
                  <span className="text-white font-semibold block">Uploaded Packaging Monocarton v1.2 proofs</span>
                  <span className="text-[11px] text-[#777] font-mono">Today at 11:15 AM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Project Summary Card (Right 1 column) */}
          <div className="space-y-4">
            <div className="bg-[#161616] border border-[#282828] rounded-2xl p-5 space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                Project Profile
              </h4>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-[#777] block text-[11px]">Brand Name</span>
                  <span className="text-white font-semibold">{projectDetails.brandName}</span>
                </div>
                <div>
                  <span className="text-[#777] block text-[11px]">Target Launch Window</span>
                  <span className="text-white font-semibold font-mono">{projectDetails.targetDays} Days Sprint</span>
                </div>
                <div>
                  <span className="text-[#777] block text-[11px]">Studio Contact</span>
                  <span className="text-[#22c55e] font-semibold">Ansh Kapila (Direct WhatsApp line)</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#262626]">
                <span className="text-[11px] text-[#888] block mb-2 uppercase font-mono tracking-wider">Active Services:</span>
                <div className="space-y-1.5 text-xs text-[#bbb]">
                  {cart.map(c => (
                    <div key={c.service.id} className="flex justify-between items-center text-[11.5px]">
                      <span className="truncate pr-2">• {c.service.name}</span>
                      <span className="text-[10px] font-mono text-[#22c55e]">Active</span>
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
        <div className="bg-[#141414] border border-[#282828] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-[#262626]">
            <div>
              <span className="text-[11px] font-mono uppercase bg-[#F24E1E]/15 text-[#FF6E42] border border-[#F24E1E]/30 px-2 py-0.5 rounded font-semibold">
                Milestone 1 Deliverable
              </span>
              <h2 className="text-2xl font-bold text-white mt-1">Brand Identity & Monocarton Packaging Proof (v1.2)</h2>
              <p className="text-xs text-[#888] mt-0.5">Please review the bottle label layouts and vector wordmark below.</p>
            </div>

            <div className="flex items-center gap-2">
              <span className={`text-xs font-mono uppercase font-bold px-3 py-1 rounded-md ${
                approvalStatus === 'approved' ? 'bg-[#22c55e]/20 text-[#22c55e]' :
                approvalStatus === 'revision' ? 'bg-[#ef4444]/20 text-[#ef4444]' :
                'bg-[#f59e0b]/20 text-[#f59e0b]'
              }`}>
                {approvalStatus === 'approved' ? 'Approved & Locked' : approvalStatus === 'revision' ? 'Revision Requested' : 'Awaiting Sign-off'}
              </span>
            </div>
          </div>

          {/* Simulated In-App Deliverable Proof Viewer */}
          <div className="bg-[#0f0f0f] border border-[#282828] rounded-xl p-6 text-center">
            <div className="max-w-md mx-auto aspect-[4/3] bg-[#1a1a1a] rounded-lg border border-[#333] flex flex-col items-center justify-center p-6 shadow-inner relative overflow-hidden">
              <div className="w-16 h-16 rounded-full bg-[#F24E1E]/15 border border-[#F24E1E]/30 flex items-center justify-center text-[#F24E1E] mb-3">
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
                  className="bg-[#242424] hover:bg-[#2c2c2c] border border-[#383838] text-white text-xs font-semibold px-5 py-3 rounded-xl transition"
                >
                  Request Specific Revision
                </button>
                <button
                  onClick={() => setApprovalStatus('approved')}
                  className="bg-[#22c55e] hover:bg-[#16a34a] text-black text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl transition shadow-lg shadow-[#22c55e]/20"
                >
                  Approve Deliverable & Unlock Storefront Sprint
                </button>
              </div>
            </div>
          ) : approvalStatus === 'revision' ? (
            <div className="bg-[#1a1a1a] border border-[#333] rounded-xl p-4 space-y-3">
              <h4 className="text-xs font-bold text-[#ef4444] uppercase tracking-wider font-mono">
                Provide Revision Feedback (Round 1 of 2 Included):
              </h4>
              <textarea
                value={revisionComment}
                onChange={e => setRevisionComment(e.target.value)}
                placeholder="e.g. Love the typography, but let us make the primary orange tone slightly warmer to match our amber bottles."
                className="w-full bg-[#111] border border-[#333] rounded-lg p-3 text-xs text-white focus:outline-none focus:border-[#F24E1E]"
                rows={3}
              />
              <button
                onClick={() => {
                  alert('Revision request logged to studio board.');
                  setApprovalStatus('pending');
                }}
                className="bg-[#F24E1E] hover:bg-[#FF6E42] text-white text-xs font-semibold px-4 py-2 rounded-lg transition"
              >
                Submit Feedback to Design Lead
              </button>
            </div>
          ) : (
            <div className="bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-xl p-4 text-center text-xs text-[#22c55e]">
              ✓ Milestone locked. Assets automatically filed in the Asset Vault. Storefront development in progress.
            </div>
          )}
        </div>
      )}

      {/* TAB: ASSET VAULT */}
      {activeTab === 'vault' && (
        <div className="bg-[#141414] border border-[#282828] rounded-2xl p-6 sm:p-8 space-y-4">
          <h3 className="text-base font-bold text-white">Deliverable Master Vault</h3>
          <p className="text-xs text-[#888]">All production-ready files permanently stored with zero data loss.</p>

          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-[#181818] border border-[#282828] rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#F24E1E]" />
                <div>
                  <span className="text-xs font-semibold text-white block">Aura_Brand_Bible_v1.pdf</span>
                  <span className="text-[10px] text-[#666] font-mono">14.2 MB • Vector Guidelines</span>
                </div>
              </div>
              <button className="text-[#888] hover:text-white p-1 transition" title="Download">
                <Download className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#181818] border border-[#282828] rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#22c55e]" />
                <div>
                  <span className="text-xs font-semibold text-white block">Monocarton_Print_Dieline.ai</span>
                  <span className="text-[10px] text-[#666] font-mono">32.8 MB • CMYK 300DPI</span>
                </div>
              </div>
              <button className="text-[#888] hover:text-white p-1 transition" title="Download">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB: COMPLIANCE CHECKLIST */}
      {activeTab === 'compliance' && (
        <div className="bg-[#141414] border border-[#282828] rounded-2xl p-6 sm:p-8 space-y-4">
          <h3 className="text-base font-bold text-white">India D2C Launch Readiness Tracker</h3>
          <p className="text-xs text-[#888]">Ensure regulatory policies and merchant verification pass before turning on paid ads.</p>

          <div className="space-y-2.5 pt-2">
            {[
              { title: 'Registered Business Name & Grievance Officer in Website Footer', status: 'Mandatory for Razorpay KYC' },
              { title: 'Transparent Refund & Cancellation Policy (7-Day window)', status: 'Required by Meta Ads' },
              { title: 'Active Current Account GSTIN matching domain credentials', status: 'Invoicing Setup' }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3.5 bg-[#181818] border border-[#282828] rounded-xl text-xs">
                <span className="text-[#ccc] font-medium">• {item.title}</span>
                <span className="text-[11px] font-mono text-[#F24E1E]">{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
