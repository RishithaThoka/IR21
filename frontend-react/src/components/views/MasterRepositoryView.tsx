import React from 'react';
import { Database, ShieldCheck, GitBranch } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { HelpTooltip } from '../common/HelpTooltip';

export const MasterRepositoryView: React.FC = () => {
  const { documents, setActiveTab, setSelectedDocId } = useStore();

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] border border-[#A7D8F0] dark:border-[#1F334A] text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-center font-semibold">
              <Database className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">Master Configuration Baseline Repository</h1>
            <HelpTooltip
              title="Master Repository"
              explanation="Golden baseline repository storing active approved GSMA IR.21 configurations for all 600+ connected mobile network operators."
            />
          </div>
          <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] mt-1 ml-10.5">Single source of truth for global core network routing baselines.</p>
        </div>

        <button
          onClick={() => setActiveTab('version-control')}
          className="flex items-center space-x-1.5 px-3.5 py-2 bg-[#1769AA] hover:bg-[#13568c] text-white rounded-lg text-xs font-medium shadow-sm transition-all self-start"
        >
          <GitBranch className="w-4 h-4" />
          <span>View Version Control Tree</span>
        </button>
      </div>

      {/* BASELINE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {documents.map((doc) => (
          <div key={doc.id} className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-3.5 shadow-sm hover:border-[#398FC2] hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sm text-[#142D43] dark:text-[#F0F6FA]">{doc.operatorName}</span>
              <span className="px-2.5 py-0.5 text-[10px] font-mono font-medium rounded-full bg-[#EFF8FC] text-[#1769AA] border border-[#A7D8F0] dark:bg-[#172437] dark:text-[#A7D8F0] dark:border-[#1F334A]">
                {doc.version}
              </span>
            </div>

            <div className="text-xs font-medium text-[#4A657A] dark:text-[#8EA4B8]">{doc.title}</div>

            <div className="p-3 bg-[#EFF8FC] dark:bg-[#172437] rounded-lg border border-[#DCEAF2] dark:border-[#1F334A] text-xs font-mono text-[#4A657A] dark:text-[#8EA4B8] space-y-1">
              <div>MCC/MNC: <span className="text-[#1769AA] dark:text-[#A7D8F0] font-medium">{doc.mccMnc}</span></div>
              <div>Author: <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">{doc.author}</span></div>
              <div>Modified: <span className="text-[#63798B]">{doc.modifiedDate}</span></div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1 border-t border-[#DCEAF2] dark:border-[#1F334A]">
              <span className="text-[#20A779] font-medium flex items-center">
                <ShieldCheck className="w-4 h-4 mr-1 text-[#20A779]" /> Active Baseline
              </span>
              <button
                onClick={() => setActiveTab('difference-checker')}
                className="text-[#1769AA] dark:text-[#A7D8F0] hover:underline font-medium text-xs"
              >
                Inspect Deltas
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
