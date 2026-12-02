import React from 'react';
import { Workflow } from 'lucide-react';
import { HelpTooltip } from '../common/HelpTooltip';

const PIPELINE_STEPS = [
  { step: '01', title: 'Human Approval', subtitle: 'Analyst & Reviewer Sign-off', status: 'Completed', color: 'border-[#20A779]/30 text-[#142D43] dark:text-[#F0F6FA] bg-[#20A779]/5', badgeColor: 'bg-[#20A779]/10 text-[#20A779] border-[#20A779]/30' },
  { step: '02', title: 'Risk Check', subtitle: 'Automated Risk Engine Score', status: 'Completed', color: 'border-[#20A779]/30 text-[#142D43] dark:text-[#F0F6FA] bg-[#20A779]/5', badgeColor: 'bg-[#20A779]/10 text-[#20A779] border-[#20A779]/30' },
  { step: '03', title: 'Dual Approval', subtitle: 'CMO & CTO Dual Authorization', status: 'Active Stage', color: 'border-[#1769AA] text-[#142D43] dark:text-[#F0F6FA] bg-[#EFF8FC] dark:bg-[#172437]', badgeColor: 'bg-[#1769AA] text-white border-[#1769AA]' },
  { step: '04', title: 'Staging', subtitle: 'DRA Buffer Queue Staging', status: 'Pending', color: 'border-[#DCEAF2] dark:border-[#1F334A] text-[#63798B] dark:text-[#8EA4B8] bg-[#EFF8FC]/40 dark:bg-[#111C2B]', badgeColor: 'bg-white dark:bg-[#172437] text-[#63798B] border-[#DCEAF2] dark:border-[#1F334A]' },
  { step: '05', title: 'Dry Run', subtitle: 'Digital Twin Network Simulation', status: 'Pending', color: 'border-[#DCEAF2] dark:border-[#1F334A] text-[#63798B] dark:text-[#8EA4B8] bg-[#EFF8FC]/40 dark:bg-[#111C2B]', badgeColor: 'bg-white dark:bg-[#172437] text-[#63798B] border-[#DCEAF2] dark:border-[#1F334A]' },
  { step: '06', title: 'Production Write', subtitle: 'NETCONF Core Switch Commit', status: 'Pending', color: 'border-[#DCEAF2] dark:border-[#1F334A] text-[#63798B] dark:text-[#8EA4B8] bg-[#EFF8FC]/40 dark:bg-[#111C2B]', badgeColor: 'bg-white dark:bg-[#172437] text-[#63798B] border-[#DCEAF2] dark:border-[#1F334A]' },
  { step: '07', title: 'Reconciliation', subtitle: 'Signalling SLA Verification', status: 'Pending', color: 'border-[#DCEAF2] dark:border-[#1F334A] text-[#63798B] dark:text-[#8EA4B8] bg-[#EFF8FC]/40 dark:bg-[#111C2B]', badgeColor: 'bg-white dark:bg-[#172437] text-[#63798B] border-[#DCEAF2] dark:border-[#1F334A]' },
  { step: '08', title: 'Rollback if Failed', subtitle: 'Instant Snapshot Restoration', status: 'Standby Safety', color: 'border-[#398FC2]/40 text-[#142D43] dark:text-[#F0F6FA] bg-[#E4F2F9] dark:bg-[#172437]', badgeColor: 'bg-[#EFF8FC] dark:bg-[#111C2B] text-[#398FC2] border-[#398FC2]/40' },
  { step: '09', title: 'Audit Complete', subtitle: 'Cryptographic GSMA Log', status: 'Queued', color: 'border-[#DCEAF2] dark:border-[#1F334A] text-[#63798B] dark:text-[#8EA4B8] bg-[#EFF8FC]/40 dark:bg-[#111C2B]', badgeColor: 'bg-white dark:bg-[#172437] text-[#63798B] border-[#DCEAF2] dark:border-[#1F334A]' },
];

export const GovernancePipelineView: React.FC = () => {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] border border-[#A7D8F0] dark:border-[#1F334A] text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-center font-semibold">
              <Workflow className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">Closed-Loop Governance Pipeline</h1>
            <HelpTooltip
              title="Governance Pipeline"
              explanation="End-to-end stage pipeline orchestrating change authorization down to switch production write, reconciliation, and automated rollback."
            />
          </div>
          <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] mt-1 ml-10.5">Human Approval ➔ Risk Check ➔ Dual Approval ➔ Staging ➔ Dry Run ➔ Production Write ➔ Reconciliation ➔ Rollback ➔ Audit.</p>
        </div>
      </div>

      {/* PIPELINE PROGRESS FLOW */}
      <div className="bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl p-5 space-y-5 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-9 gap-3">
          {PIPELINE_STEPS.map((item, idx) => (
            <div key={idx} className={`p-3 rounded-lg border ${item.color} space-y-1.5 flex flex-col justify-between transition-all`}>
              <div>
                <span className="text-[10px] font-mono font-medium block text-[#63798B] dark:text-[#8EA4B8]">STEP {item.step}</span>
                <h4 className="text-xs font-semibold leading-tight mt-0.5">{item.title}</h4>
                <p className="text-[10px] text-[#4A657A] dark:text-[#8EA4B8] mt-1 leading-snug">{item.subtitle}</p>
              </div>
              <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-full border font-medium self-start mt-2 ${item.badgeColor}`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>

        <div className="p-3.5 bg-[#EFF8FC] dark:bg-[#172437] rounded-lg border border-[#DCEAF2] dark:border-[#1F334A] text-xs font-mono text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-between">
          <span className="font-medium">PIPELINE ENGINE: Closed-Loop NETCONF Orchestrator v14.2</span>
          <span className="text-[#20A779] font-semibold">DRY-RUN READY</span>
        </div>
      </div>
    </div>
  );
};
