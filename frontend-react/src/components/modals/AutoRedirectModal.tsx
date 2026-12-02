import React, { useEffect } from 'react';
import { CheckCircle2, ArrowRight, X } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const AutoRedirectModal: React.FC = () => {
  const { autoRedirect, closeAutoRedirectModal, decrementAutoRedirectCountdown, setActiveTab } = useStore();

  useEffect(() => {
    if (!autoRedirect.open) return;

    const timer = setInterval(() => {
      decrementAutoRedirectCountdown();
    }, 1000);

    return () => clearInterval(timer);
  }, [autoRedirect.open, autoRedirect.countdown, decrementAutoRedirectCountdown]);

  if (!autoRedirect.open) return null;

  return (
    <div className="fixed inset-0 bg-[#0B131E]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 relative animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b border-[#DCEAF2] dark:border-[#1F334A] pb-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#20A779]/10 text-[#20A779] border border-[#20A779]/30 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#142D43] dark:text-[#F0F6FA]">Workflow Stage Complete</h3>
              <p className="text-xs text-[#20A779] font-mono font-medium">Automatic Workflow Advancement</p>
            </div>
          </div>
          <button
            onClick={closeAutoRedirectModal}
            className="text-[#63798B] hover:text-[#142D43] dark:text-[#8EA4B8] dark:hover:text-[#F0F6FA] p-1.5 rounded-lg hover:bg-[#EFF8FC] dark:hover:bg-[#172437] transition-colors"
            title="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="my-2 space-y-2">
          <p className="text-xs font-normal text-[#4A657A] dark:text-[#A0B3C6] leading-relaxed">{autoRedirect.message}</p>
          <div className="p-3 bg-[#EFF8FC] dark:bg-[#172437] rounded-xl border border-[#DCEAF2] dark:border-[#1F334A] text-xs font-mono flex items-center justify-between text-[#1769AA] dark:text-[#43C6DB]">
            <span>Next Stage: <strong className="font-semibold text-[#142D43] dark:text-[#F0F6FA]">{autoRedirect.nextStepName}</strong></span>
            <span className="font-medium animate-pulse text-[#1769AA] dark:text-[#A7D8F0]">Auto-proceed in {autoRedirect.countdown}s</span>
          </div>
        </div>

        <div className="pt-2 border-t border-[#DCEAF2] dark:border-[#1F334A] flex items-center justify-between space-x-3">
          <button
            onClick={closeAutoRedirectModal}
            className="px-4 py-2 bg-[#EFF8FC] dark:bg-[#172437] hover:bg-[#E4F2F9] dark:hover:bg-[#1F334A] text-[#142D43] dark:text-[#F0F6FA] border border-[#DCEAF2] dark:border-[#1F334A] text-xs font-medium rounded-xl transition-colors"
          >
            Stay on this page
          </button>

          <button
            onClick={() => {
              const target = autoRedirect.targetTab;
              closeAutoRedirectModal();
              setActiveTab(target);
            }}
            className="px-5 py-2 bg-[#1769AA] hover:bg-[#13568c] text-white text-xs font-semibold rounded-xl shadow-sm transition-all flex items-center space-x-1.5"
          >
            <span>Continue Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
