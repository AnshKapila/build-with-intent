import React from 'react';
import { CheckCheck } from 'lucide-react';

interface ChatAppDMProps {
  senderName: string;
  avatarUrl: string;
  role: string;
  timestamp?: string;
  hookHeadline: string;
  roasMetric: string;
  conversionLift: string;
  messageBody: string;
}

export const ChatAppDM: React.FC<ChatAppDMProps> = ({
  senderName,
  avatarUrl,
  role,
  timestamp = '11:42 AM',
  hookHeadline,
  roasMetric,
  conversionLift,
  messageBody
}) => {
  return (
    <div className="w-full max-w-md bg-white rounded-2xl p-4 border border-black/8 shadow-[0_12px_32px_rgba(0,0,0,0.06)] relative overflow-hidden transition-all duration-300 hover:shadow-[0_18px_40px_rgba(0,0,0,0.09)] hover:-translate-y-0.5">
      {/* Header bar mimicking WhatsApp / Instagram DM chat bar */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-black/6">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <img 
              src={avatarUrl} 
              alt={senderName} 
              className="w-9 h-9 rounded-full object-cover border border-black/8"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#3bb273] border-2 border-white" />
          </div>
          <div>
            <div className="text-xs font-semibold text-[#111111] leading-tight">{senderName}</div>
            <div className="text-[10px] text-[#9a9a9a] leading-tight">{role}</div>
          </div>
        </div>
        <div className="text-[10px] font-medium text-[#9a9a9a] flex items-center gap-1">
          <span>Active now</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#3bb273]" />
        </div>
      </div>

      {/* Chat Bubble mimicking an authentic instant message */}
      <div className="flex flex-col gap-2">
        <div className="bg-[#f5f3ef] rounded-2xl rounded-tl-sm p-3.5 text-xs text-[#222222] relative leading-relaxed">
          <p className="font-semibold text-[#111111] mb-1.5 flex items-center justify-between">
            <span>"{hookHeadline}"</span>
          </p>
          <p className="text-[#555555] mb-2">{messageBody}</p>
          
          {/* In-chat conversion impact badge */}
          <div className="flex items-center gap-2 pt-2 border-t border-black/6 text-[11px]">
            <span className="font-bold text-[#1b4332] bg-[#cfe8da] px-2 py-0.5 rounded-md">
              {roasMetric}
            </span>
            <span className="font-medium text-[#6f6f6f]">
              {conversionLift}
            </span>
          </div>

          <div className="flex items-center justify-end gap-1 mt-1.5 text-[9px] text-[#9a9a9a]">
            <span>{timestamp}</span>
            <CheckCheck className="w-3.5 h-3.5 text-[#3b82f6]" />
          </div>
        </div>
      </div>
    </div>
  );
};
