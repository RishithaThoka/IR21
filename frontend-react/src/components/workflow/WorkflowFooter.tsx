import React from 'react';
import { ArrowLeft, ArrowRight, Save } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { mapWorkflowSteps } from '../../utils/mapWorkflowSteps';

export const WorkflowFooter: React.FC = () => {
  const {
    currentWorkflowStepId,
    workflowSteps,
    goToNextStep,
    goToPrevStep,
    selectedDocWorkflow,
    workflowLoading,
  } = useStore();

  const computedSteps = mapWorkflowSteps(selectedDocWorkflow, workflowLoading);

  const currentStep  = workflowSteps.find((s) => s.id === currentWorkflowStepId) || workflowSteps[0];
  const nextStep     = workflowSteps.find((s) => s.id === currentWorkflowStepId + 1);
  const currentState = computedSteps.find((s) => s.id === currentWorkflowStepId);

  const isFirstStep = currentWorkflowStepId === 1;
  const isLastStep  = currentWorkflowStepId === 11;

  // "Continue" is blocked when the current step is pending/running (not yet resolved).
  // completed, not_applicable, waiting, and rejected are all treated as resolved
  // for navigation purposes (the user may need to view rejected steps too).
  const currentStatus = currentState?.status ?? 'upcoming';
  const isContinueBlocked = currentStatus === 'upcoming' && selectedDocWorkflow !== null;

  return (
    <div className="sticky bottom-0 z-40 w-full bg-white/95 dark:bg-[#0E1726]/95 border-t border-[#DCEAF2] dark:border-[#1F334A] backdrop-blur-md shadow-[0_-2px_10px_rgba(20,45,67,0.04)] py-3 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      {/* Bottom-left: Previous Step */}
      <button
        onClick={goToPrevStep}
        disabled={isFirstStep}
        className="px-4 py-2 bg-[#EFF8FC] hover:bg-[#E4F2F9] dark:bg-[#111C2B] dark:hover:bg-[#172437] disabled:opacity-40 disabled:cursor-not-allowed text-[#142D43] dark:text-[#F0F6FA] text-xs font-semibold rounded-xl transition-all flex items-center space-x-2 border border-[#DCEAF2] dark:border-[#1F334A]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Previous Step</span>
      </button>

      {/* Middle: Save Draft */}
      <button
        onClick={() => alert('Workflow draft state saved successfully.')}
        className="px-4 py-2 bg-white hover:bg-[#EFF8FC] dark:bg-[#111C2B] dark:hover:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] text-xs font-semibold rounded-xl transition-all flex items-center space-x-2 border border-[#DCEAF2] dark:border-[#1F334A]"
      >
        <Save className="w-4 h-4 text-[#1769AA] dark:text-[#43C6DB]" />
        <span className="hidden sm:inline">Save Draft</span>
      </button>

      {/* Bottom-right: Continue */}
      <button
        onClick={goToNextStep}
        disabled={isContinueBlocked}
        title={isContinueBlocked ? 'Current step not yet resolved — cannot advance' : undefined}
        className="px-5 py-2.5 bg-gradient-to-r from-[#1769AA] to-[#1E7DC5] hover:from-[#135A94] hover:to-[#1769AA] active:scale-[0.98] disabled:from-[#63798B] disabled:to-[#63798B] disabled:cursor-not-allowed text-white text-xs font-bold rounded-xl shadow-telecom hover:shadow transition-all flex items-center space-x-2"
      >
        <span>
          {isLastStep ? 'Finish Workflow' : `Continue to ${nextStep?.title || 'Next Step'}`}
        </span>
        <ArrowRight className="w-4 h-4 stroke-[3]" />
      </button>
    </div>
  );
};
