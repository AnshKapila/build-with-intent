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
      <div className="taffy-card p-4 flex flex-col sm:flex-row items-center justify-between gap-3 !rounded-2xl">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-sans text-[#f28c38] uppercase font-bold tracking-wider">Demo Time Machine:</span>
          <span className="text-[#6f6f6f] font-light">Simulate client lifecycle progression</span>
        </div>

        <div className="flex items-center gap-1 bg-[#f4f3f0] p-1 rounded-full border border-[rgba(17,17,17,0.06)]">
          <button
            onClick={() => setWorkspaceView('day1')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
              workspaceView === 'day1' ? 'taffy-btn-dark' : 'text-[#6f6f6f] hover:text-[#111111]'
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
              workspaceView === 'day14' ? 'pill-mint font-bold shadow-sm' : 'text-[#6f6f6f] hover:text-[#111111]'
            }`}
          >
            Day 14: Review & Approvals
          </button>
        </div>
      </div>

      {/* SECTION: "YOUR MOVE / OUR MOVE" STATUS STRIP (TAFFY LIGHT CARDS) */}
      {workspaceView === 'day1' ? (
        <div className="taffy-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-l-4 border-l-[#f28c38] bg-gradient-to-r from-[#fff9f4] to-white">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl pill-peach flex items-center justify-center text-[#f28c38] shrink-0">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-sans uppercase pill-peach px-2.5 py-0.5 rounded-full font-bold">
                  Your Move
                </span>
                <span className="text-xs text-[#c96210] font-sans font-medium">Action Required to Unblock Production</span>
              </div>
              <h3 className="text-xl font-bold text-[#111111] mt-1">
                Upload Primary Packaging Dielines for {projectDetails.brandName}
              </h3>
              <p className="text-xs text-[#555555] mt-0.5 font-light">
                Our design team is ready to begin label typography layouts. Please attach your vendor's CAD/PDF dieline below.
              </p>
            </div>
          </div>
          <button 
            onClick={() => toggleTask('task-dieline')}
            className="taffy-btn-dark text-xs uppercase tracking-wider px-5 py-3 shrink-0"
          >
            Mark Uploaded
          </button>
        </div>
      ) : (
        <div className="taffy-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-l-4 border-l-[#3bb273] bg-gradient-to-r from-[#f2f9f5] to-white">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl pill-mint flex items-center justify-center text-[#1e3a29] shrink-0">
              <CheckCircle2 className="w-6 h-6 text-[#3bb273]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-sans uppercase pill-mint px-2.5 py-0.5 rounded-full font-bold">
                  Your Move: Approvals
                </span>
                <span className="text-xs text-[#1e3a29] font-sans font-medium">1 Milestone Awaiting Client Decision</span>
              </div>
              <h3 className="text-xl font-bold text-[#111111] mt-1">
                Brand Identity & Monocarton Packaging v1.2 Ready for Sign-off
              </h3>
              <p className="text-xs text-[#555555] mt-0.5 font-light">
                Phase 1 sprint deliverable completed by Ansh Kapila & team. Review proofs and approve to unlock Storefront development.
              </p>
            </div>
          </div>
          <button 
            onClick={() => setActiveTab('approvals')}
            className="taffy-btn-dark text-xs uppercase tracking-wider px-5 py-3 shrink-0"
          >
            Review Deliverables
          </button>
        </div>
      )}

      {/* Main Workspace Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-[rgba(17,17,17,0.06)] pb-3 text-xs font-medium">
        <button
          onClick={() => setActiveTab('action')}
          className={`px-4 py-2 rounded-full transition ${
            activeTab === 'action' ? 'bg-[#111111] text-white font-semibold' : 'text-[#6f6f6f] hover:text-[#111111]'
          }`}
        >
          Overview & Intake Tasks
        </button>
        <button
          onClick={() => setActiveTab('approvals')}
          className={`px-4 py-2 rounded-full flex items-center gap-1.5 transition ${
            activeTab === 'approvals' ? 'bg-[#111111] text-white font-semibold' : 'text-[#6f6f6f] hover:text-[#111111]'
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
            activeTab === 'vault' ? 'bg-[#111111] text-white font-semibold' : 'text-[#6f6f6f] hover:text-[#111111]'
          }`}
        >
          Asset Vault & Files
        </button>
        <button
          onClick={() => setActiveTab('compliance')}
          className={`px-4 py-2 rounded-full transition ${
            activeTab === 'compliance' ? 'bg-[#111111] text-white font-semibold' : 'text-[#6f6f6f] hover:text-[#111111]'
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
            <div className="taffy-card p-6">
              <h3 className="text-base font-bold text-[#111111] mb-1">Onboarding Asset Intake Queue</h3>
              <p className="text-xs text-[#6f6f6f] mb-4 font-light">Required from your team to prevent project delivery delays.</p>

              <div className="space-y-3">
                {intakeTasks.map(t => {
                  const isDone = completedTasks.includes(t.id);
                  return (
                    <div 
                      key={t.id}
                      onClick={() => toggleTask(t.id)}
                      className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition ${
                        isDone 
                          ? 'bg-[#fafaf8] border-[rgba(17,17,17,0.06)] text-[#999]' 
                          : 'bg-white border-[rgba(17,17,17,0.09)] text-[#111111] hover:border-[rgba(17,17,17,0.2)] shadow-sm'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs ${
                          isDone ? 'bg-[#3bb273] border-[#3bb273] text-white font-bold' : 'border-[#ccc]'
                        }`}>
                          {isDone && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <div>
                          <span className={`text-xs font-semibold block ${isDone ? 'line-through text-[#999]' : 'text-[#111111]'}`}>
                            {t.title}
                          </span>
                          <span className="text-[10px] text-[#888888] font-sans">{t.category}</span>
                        </div>
                      </div>
                      <span className={`text-[11px] font-sans ${isDone ? 'text-[#888]' : 'text-[#f28c38] font-semibold'}`}>
                        {isDone ? 'Done' : t.due}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Studio Production Log */}
            <div className="taffy-card p-6">
              <h3 className="text-base font-bold text-[#111111] mb-3">Studio Production Log</h3>
              <div className="space-y-3 text-xs">
                <div className="border-l-2 border-[#3bb273] pl-3 py-1">
                  <span className="text-[#111111] font-semibold block">Ansh Kapila locked Brand Identity tokens</span>
                  <span className="text-[11px] text-[#888888] font-sans">Yesterday at 4:32 PM</span>
                </div>
                <div className="border-l-2 border-[#f28c38] pl-3 py-1">
                  <span className="text-[#111111] font-semibold block">Uploaded Packaging Monocarton v1.2 proofs</span>
                  <span className="text-[11px] text-[#888888] font-sans">Today at 11:15 AM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Project Summary Card (Right 1 column) */}
          <div className="space-y-4">
            <div className="taffy-card p-6 space-y-4">
              <h4 className="text-xs font-bold text-[#111111] uppercase tracking-wider font-sans">
                Project Profile
              </h4>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-[#888888] block text-[11px]">Brand Name</span>
                  <span className="text-[#111111] font-semibold">{projectDetails.brandName}</span>
                </div>
                <div>
                  <span className="text-[#888888] block text-[11px]">Target Launch Window</span>
                  <span className="text-[#111111] font-semibold font-sans">{projectDetails.targetDays} Days Sprint</span>
                </div>
                <div>
                  <span className="text-[#888888] block text-[11px]">Studio Contact</span>
                  <span className="text-[#1e3a29] font-semibold">Ansh Kapila (Direct WhatsApp line)</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[rgba(17,17,17,0.06)]">
                <span className="text-[11px] text-[#6f6f6f] block mb-2 uppercase font-sans tracking-wider font-semibold">Active Services:</span>
                <div className="space-y-1.5 text-xs text-[#333333]">
                  {cart.map(c => (
                    <div key={c.service.id} className="flex justify-between items-center text-[11.5px]">
                      <span className="truncate pr-2">• {c.service.name}</span>
                      <span className="text-[10px] font-sans pill-mint px-2 py-0.5 rounded-full font-bold">Active</span>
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
        <div className="taffy-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-[rgba(17,17,17,0.06)]">
            <div>
              <span className="text-[11px] font-sans uppercase pill-peach px-2.5 py-0.5 rounded-full font-semibold">
                Milestone 1 Deliverable
              </span>
              <h2 className="text-2xl font-bold text-[#111111] mt-1">Brand Identity & Monocarton Packaging Proof (v1.2)</h2>
              <p className="text-xs text-[#6f6f6f] mt-0.5 font-light">Please review the bottle label layouts and vector wordmark below.</p>
            </div>

            <div className="flex items-center gap-2">
              <span className={`text-xs font-sans uppercase font-bold px-3 py-1 rounded-full ${
                approvalStatus === 'approved' ? 'pill-mint' :
                approvalStatus === 'revision' ? 'pill-pink' :
                'pill-peach'
              }`}>
                {approvalStatus === 'approved' ? 'Approved & Locked' : approvalStatus === 'revision' ? 'Revision Requested' : 'Awaiting Sign-off'}
              </span>
            </div>
          </div>

          {/* Simulated In-App Deliverable Proof Viewer */}
          <div className="bg-[#fafaf8] border border-[rgba(17,17,17,0.06)] rounded-2xl p-6 text-center shadow-inner">
            <div className="max-w-md mx-auto aspect-[4/3] bg-white rounded-2xl border border-[rgba(17,17,17,0.08)] flex flex-col items-center justify-center p-6 shadow-md relative overflow-hidden">
              <div className="w-16 h-16 rounded-full pill-peach flex items-center justify-center text-[#f28c38] mb-3">
                <FileText className="w-8 h-8" />
              </div>
              <h4 className="font-serif italic text-2xl text-[#111111]">Aura Botanicals</h4>
              <p className="text-xs font-sans text-[#6f6f6f] mt-1">Monocarton Dieline • Spot UV Foil Specification</p>
              <span className="text-[10px] text-[#999] font-sans mt-3">PDF Vector Export • 300 DPI CMYK</span>
            </div>
          </div>

          {/* Action Decision Controls */}
          {approvalStatus === 'pending' ? (
            <div className="space-y-4 pt-2">
              <div className="flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  onClick={() => setApprovalStatus('revision')}
                  className="taffy-btn-light text-xs font-semibold px-5 py-3"
                >
                  Request Specific Revision
                </button>
                <button
                  onClick={() => setApprovalStatus('approved')}
                  className="taffy-btn-dark text-xs font-bold uppercase tracking-wider px-6 py-3"
                >
                  Approve Deliverable & Unlock Storefront Sprint
                </button>
              </div>
            </div>
          ) : approvalStatus === 'revision' ? (
            <div className="bg-[#fde7ea]/40 border border-[#f8ccd3] rounded-2xl p-4 space-y-3">
              <h4 className="text-xs font-bold text-[#6b2432] uppercase tracking-wider font-sans">
                Provide Revision Feedback (Round 1 of 2 Included):
              </h4>
              <textarea
                value={revisionComment}
                onChange={e => setRevisionComment(e.target.value)}
                placeholder="e.g. Love the typography, but let us make the primary orange tone slightly warmer to match our amber bottles."
                className="w-full bg-white border border-[#f8ccd3] rounded-xl p-3 text-xs text-[#111111] focus:outline-none focus:border-[#f28c38]"
                rows={3}
              />
              <button
                onClick={() => {
                  alert('Revision request logged to studio board.');
                  setApprovalStatus('pending');
                }}
                className="taffy-btn-dark text-xs font-semibold px-5 py-2.5"
              >
                Submit Feedback to Design Lead
              </button>
            </div>
          ) : (
            <div className="bg-[#cfe8da]/50 border border-[#b8dcce] rounded-2xl p-4 text-center text-xs text-[#1e3a29] font-semibold">
              ✓ Milestone locked. Assets automatically filed in the Asset Vault. Storefront development in progress.
            </div>
          )}
        </div>
      )}

      {/* TAB: ASSET VAULT */}
      {activeTab === 'vault' && (
        <div className="taffy-card p-6 sm:p-8 space-y-4">
          <h3 className="text-base font-bold text-[#111111]">Deliverable Master Vault</h3>
          <p className="text-xs text-[#6f6f6f] font-light">All production-ready files permanently stored with zero data loss.</p>

          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-[#fafaf8] border border-[rgba(17,17,17,0.06)] rounded-2xl p-4 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#f28c38]" />
                <div>
                  <span className="text-xs font-semibold text-[#111111] block">Aura_Brand_Bible_v1.pdf</span>
                  <span className="text-[10px] text-[#888888] font-sans">14.2 MB • Vector Guidelines</span>
                </div>
              </div>
              <button className="text-[#888] hover:text-[#111111] p-1.5 rounded-full hover:bg-white transition shadow-sm" title="Download">
                <Download className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#fafaf8] border border-[rgba(17,17,17,0.06)] rounded-2xl p-4 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#3bb273]" />
                <div>
                  <span className="text-xs font-semibold text-[#111111] block">Monocarton_Print_Dieline.ai</span>
                  <span className="text-[10px] text-[#888888] font-sans">32.8 MB • CMYK 300DPI</span>
                </div>
              </div>
              <button className="text-[#888] hover:text-[#111111] p-1.5 rounded-full hover:bg-white transition shadow-sm" title="Download">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB: COMPLIANCE CHECKLIST */}
      {activeTab === 'compliance' && (
        <div className="taffy-card p-6 sm:p-8 space-y-4">
          <h3 className="text-base font-bold text-[#111111]">India D2C Launch Readiness Tracker</h3>
          <p className="text-xs text-[#6f6f6f] font-light">Ensure regulatory policies and merchant verification pass before turning on paid ads.</p>

          <div className="space-y-2.5 pt-2">
            {[
              { title: 'Registered Business Name & Grievance Officer in Website Footer', status: 'Mandatory for Razorpay KYC' },
              { title: 'Transparent Refund & Cancellation Policy (7-Day window)', status: 'Required by Meta Ads' },
              { title: 'Active Current Account GSTIN matching domain credentials', status: 'Invoicing Setup' }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-[#fafaf8] border border-[rgba(17,17,17,0.06)] rounded-2xl text-xs shadow-sm">
                <span className="text-[#333333] font-medium">• {item.title}</span>
                <span className="text-[11px] font-sans text-[#f28c38] font-bold">{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
