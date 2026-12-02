import React, { useState } from 'react';
import { HelpCircle, Info } from 'lucide-react';
import { useStore } from '../../store/useStore';

interface HelpTooltipProps {
  title: string;
  explanation: string;
  telecomContext?: string;
  children?: React.ReactNode;
}

export const HelpTooltip: React.FC<HelpTooltipProps> = ({
  title,
  explanation,
  telecomContext,
  children,
}) => {
  const { helpMode } = useStore();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-flex items-center group">
      {children}
      
      {(helpMode || isOpen) && (
        <div className="ml-1.5 inline-flex items-center text-[#1769AA] dark:text-[#43C6DB] cursor-pointer">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
            aria-label={`Help info for ${title}`}
            className="p-1 rounded-full hover:bg-[#EFF8FC] dark:hover:bg-[#172437] transition-colors focus:outline-none"
          >
            <HelpCircle className="w-4 h-4 text-[#1769AA] dark:text-[#43C6DB]" />
          </button>

          {/* Hover / Click Modal Card */}
          {isOpen && (
            <div className="absolute left-full top-0 ml-2 w-72 p-3 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl shadow-xl z-50 text-xs text-[#142D43] dark:text-[#F0F6FA] animate-in fade-in zoom-in-95 duration-200 pointer-events-auto">
              <div className="flex items-center space-x-1.5 font-semibold text-[#1769AA] dark:text-[#43C6DB] pb-1.5 mb-1.5 border-b border-[#DCEAF2] dark:border-[#1F334A]">
                <Info className="w-3.5 h-3.5" />
                <span>What is this? ({title})</span>
              </div>
              <p className="leading-relaxed text-[#4A657A] dark:text-[#A0B3C6] mb-2 font-normal">{explanation}</p>
              {telecomContext && (
                <div className="p-2 bg-[#EFF8FC] dark:bg-[#0B131E] rounded-lg border border-[#DCEAF2] dark:border-[#1F334A] text-[11px] text-[#1769AA] dark:text-[#43C6DB] font-mono font-normal">
                  <span className="font-semibold text-[#142D43] dark:text-[#F0F6FA]">MNO Context: </span>
                  {telecomContext}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
