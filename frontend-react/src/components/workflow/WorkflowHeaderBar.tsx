import React from 'react';
import { ChevronRight, CheckCircle2, MinusCircle, AlertTriangle, Loader2, Layers, Clock, FileText, X } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { mapWorkflowSteps } from '../../utils/mapWorkflowSteps';
import { StepStatus } from '../../types';

interface WorkflowHeaderBarProps {
  title?: string;
  subtitle?: string;
}

export const WorkflowHeaderBar: React.FC<WorkflowHeaderBarProps> = () => {
  const {
    activeTab,
    currentWorkflowStepId,
    workflowSteps,
    activeRole,
    documents,
    selectedDocWorkflow,
    workflowLoading,
    selectedDocId,
    setSelectedDocId,
  } = useStore();

  const computedSteps = mapWorkflowSteps(selectedDocWorkflow, workflowLoading);

  // Current workflow pipeline step
  const matchedStep = workflowSteps.find((s) => s.tabKey === activeTab);
  const currentStep = matchedStep || workflowSteps.find((s) => s.id === currentWorkflowStepId) || workflowSteps[0];
  const stepId = matchedStep ? matchedStep.id : currentWorkflowStepId;
  const currentComputed = computedSteps.find((s) => s.id === stepId);
  const currentStatus: StepStatus = currentComputed?.status ?? 'upcoming';

  const selectedDoc = selectedDocId ? documents.find(d => d.id === selectedDocId) : null;

  // Badge configuration per real status — 'upcoming' is explicitly omitted
  const badgeConfig: Record<StepStatus, { text: string; classes: string; Icon: React.ElementType } | null> = {
    completed: { text: 'Completed', classes: 'bg-[#20A779]/10 text-[#20A779] border border-[#20A779]/30 dark:text-[#28C28D]', Icon: CheckCircle2 },
    not_applicable: { text: 'Not Applicable', classes: 'bg-[#EFF8FC] text-[#63798B] border border-[#DCEAF2] dark:bg-[#111C2B] dark:text-[#8EA4B8] dark:border-[#1F334A]', Icon: MinusCircle },
    current: { text: 'Active', classes: 'bg-[#1769AA]/10 text-[#1769AA] border border-[#A7D8F0] dark:text-[#A7D8F0] dark:border-[#1769AA]/40 animate-pulse', Icon: Layers },
    waiting: { text: 'Awaiting Approval', classes: 'bg-[#E8A33B]/10 text-[#E8A33B] border border-[#E8A33B]/30 dark:border-[#E8A33B]/40', Icon: Clock },
    rejected: { text: 'Rejected', classes: 'bg-[#D9535D]/10 text-[#D9535D] border border-[#D9535D]/30 dark:border-[#D9535D]/40', Icon: AlertTriangle },
    upcoming: null,
  };

  const badge = badgeConfig[currentStatus];
  const BadgeIcon = badge?.Icon;
  const badgeText = (stepId === 11 && currentStatus === 'completed') ? 'Live from ingest' : badge?.text;

  return (
    <div className="bg-white/95 dark:bg-[#0E1726]/95 backdrop-blur-md border-b border-[#DCEAF2] dark:border-[#1F334A] px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
      {/* Left: Breadcrumbs & Step indicator */}
      <div className="flex items-center space-x-2 text-[#63798B]">
        <span className="font-semibold text-[#63798B] dark:text-[#8EA4B8]">Workflow Engine</span>
        <ChevronRight className="w-3.5 h-3.5 text-[#63798B]" />
        <span className="text-[#1769AA] dark:text-[#A7D8F0] font-bold">
          Step {stepId} of 11: {currentStep.title}
        </span>

        {/* Operational status badge (only when active/completed/waiting — never upcoming) */}
        {badge && currentStatus !== 'upcoming' && (
          <span
            className={`ml-2 px-2.5 py-0.5 rounded-full text-[11px] font-bold font-mono flex items-center space-x-1 ${badge.classes}`}
          >
            {workflowLoading
              ? <Loader2 className="w-3 h-3 animate-spin" />
              : BadgeIcon && <BadgeIcon className="w-3 h-3" />
            }
            <span>{workflowLoading ? 'Loading…' : badgeText}</span>
          </span>
        )}
      </div>

      {/* Right: Active Document Context & Role */}
      <div className="flex items-center space-x-2">
        {selectedDoc ? (
          <div className="px-3 py-1 bg-[#EFF8FC] dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl text-[#142D43] dark:text-[#F0F6FA] flex items-center space-x-1.5 shadow-sm">
            <FileText className="w-3.5 h-3.5 text-[#1769AA] dark:text-[#43C6DB]" />
            <span className="text-[#63798B] dark:text-[#8EA4B8]">Active Doc:</span>
            <span className="font-extrabold text-[#1769AA] dark:text-[#A7D8F0]">
              {selectedDoc.operatorName} ({selectedDoc.version})
            </span>
            <button
              onClick={() => setSelectedDocId(null)}
              title="Deselect document (switch to all documents)"
              className="ml-1 text-[#63798B] hover:text-[#D9535D] transition-colors p-0.5 rounded"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <div className="px-3 py-1 bg-[#EFF8FC] dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl text-[#142D43] dark:text-[#F0F6FA] flex items-center space-x-1.5 shadow-sm">
            <span className="text-[#63798B] dark:text-[#8EA4B8]">Pipeline Doc:</span>
            <select
              value=""
              onChange={(e) => {
                if (e.target.value) setSelectedDocId(e.target.value);
              }}
              className="bg-transparent font-bold text-[#1769AA] dark:text-[#A7D8F0] border-none outline-none cursor-pointer text-xs pr-1"
              title="Select a specific partner document to inspect in this workflow step"
            >
              <option value="" className="text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900">
                Select Partner Document ({documents.length} Available) ▾
              </option>
              {documents.map((d) => (
                <option key={d.id} value={d.id} className="text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900">
                  {d.operatorName} ({d.version})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="px-3 py-1 bg-[#EFF8FC] dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl text-[#142D43] dark:text-[#F0F6FA] flex items-center space-x-1.5 shadow-sm">
          <span className="text-[#63798B] dark:text-[#8EA4B8]">Role:</span>
          <span className="font-extrabold text-[#1769AA] dark:text-[#A7D8F0]">{activeRole}</span>
        </div>
      </div>
    </div>
  );
};
