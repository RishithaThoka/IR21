import React from 'react';
import { Check, Clock, AlertTriangle, ArrowRight, ShieldAlert, MinusCircle, Lock } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { mapWorkflowSteps } from '../../utils/mapWorkflowSteps';

export const GlobalWorkflowTracker: React.FC = () => {
  const { workflowSteps, currentWorkflowStepId, goToWorkflowStep, selectedDocWorkflow, workflowLoading } = useStore();

  // Real per-document statuses. Falls back to all-upcoming when nothing is selected.
  const computedSteps = mapWorkflowSteps(selectedDocWorkflow, workflowLoading);

  // A step is "resolved" when its status is complete, not_applicable, completed, or rejected.
  // Used to enforce frontend gating on unresolved prerequisites.
  const isResolved = (stepId: number) => {
    const s = computedSteps.find(x => x.id === stepId);
    if (!s) return false;
    return s.status === 'completed' || s.status === 'not_applicable' || s.status === 'rejected';
  };

  return (
    <div className="w-full bg-white dark:bg-[#0E1726] border-b border-[#DCEAF2] dark:border-[#1F334A] shadow-[0_1px_3px_rgba(20,45,67,0.03)] sticky top-16 z-30 overflow-x-auto scrollbar-thin">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-2.5 flex items-center space-x-1 sm:space-x-2 min-w-max">
        {computedSteps.map((step, idx) => {
          const isCurrent = step.id === currentWorkflowStepId;
          const isCompleted = step.status === 'completed';
          const isWaiting = step.status === 'waiting';
          const isRejected = step.status === 'rejected';
          const isNotApplicable = step.status === 'not_applicable';

          // Prerequisite gating: a step with unresolved prerequisites is locked.
          const prereqsMet = step.prerequisiteStepIds.every(id => isResolved(id));
          const isLocked = step.status === 'upcoming' && !prereqsMet;

          let badgeBg = 'bg-[#EFF8FC] dark:bg-[#111C2B] text-[#63798B] dark:text-[#8EA4B8] border-[#DCEAF2] dark:border-[#1F334A]';
          let icon: React.ReactNode = <span className="font-mono text-[10px]">{step.id}</span>;

          if (isCurrent) {
            badgeBg = 'bg-[#1769AA] text-white border-[#1769AA] shadow-telecom font-bold scale-[1.02]';
            icon = <span className="font-mono text-[10px] font-bold">{step.id}</span>;
          } else if (isCompleted) {
            badgeBg = 'bg-[#20A779] text-white border-[#20A779] font-bold';
            icon = <Check className="w-3.5 h-3.5 stroke-[3]" />;
          } else if (isNotApplicable) {
            badgeBg = 'bg-[#398FC2] text-white border-[#398FC2] font-bold opacity-90';
            icon = <MinusCircle className="w-3.5 h-3.5" />;
          } else if (isWaiting) {
            badgeBg = 'bg-[#E8A33B] text-white border-[#E8A33B] font-bold';
            icon = <Clock className="w-3.5 h-3.5 animate-pulse" />;
          } else if (isRejected) {
            badgeBg = 'bg-[#D9535D] text-white border-[#D9535D] font-bold';
            icon = <ShieldAlert className="w-3.5 h-3.5" />;
          } else if (isLocked) {
            badgeBg = 'bg-[#EFF8FC] dark:bg-[#111C2B] text-[#63798B] dark:text-[#8EA4B8] border-[#DCEAF2] dark:border-[#1F334A] opacity-60';
            icon = <Lock className="w-3 h-3" />;
          }

          // Step 11 "Live from ingest" label distinction
          const tooltipSuffix = step.id === 11 && isCompleted
            ? ' — Live from ingest'
            : isNotApplicable && step.id === 10
              ? ' — Standing capability, always available'
              : isNotApplicable
                ? ` — ${step.id === 3 ? 'No prior version to compare' :
                  step.id === 4 ? 'No prior version to diff' :
                    step.id === 5 ? 'No diff to assess risk for' : 'Not applicable'
                }`
                : '';

          const statusLabel = isLocked ? 'Locked (prerequisites pending)' : step.status;

          return (
            <React.Fragment key={step.id}>
              <button
                onClick={() => !isLocked && goToWorkflowStep(step.id)}
                disabled={isLocked}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border text-xs transition-all whitespace-nowrap group ${badgeBg} ${isLocked ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                title={`Step ${step.id}: ${step.title}${tooltipSuffix} (${statusLabel})`}
              >
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  {icon}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[11px] font-extrabold leading-tight">{step.title}</span>
                  {step.id === 11 && isCompleted && (
                    <span className="text-[9px] opacity-75 leading-tight">Live from ingest</span>
                  )}
                  {isNotApplicable && step.id === 10 && (
                    <span className="text-[9px] opacity-75 leading-tight">Always available</span>
                  )}
                </div>
              </button>

              {idx < computedSteps.length - 1 && (
                <ArrowRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-700 shrink-0" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
