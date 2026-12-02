import React from 'react';
import { StatusType } from '../../types';

interface StatusBadgeProps {
  status: StatusType | string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  let styles = 'bg-[#EFF8FC] text-[#63798B] border-[#DCEAF2] dark:bg-[#111C2B] dark:text-[#8EA4B8] dark:border-[#1F334A]';

  switch (status) {
    case 'Received':
    case 'Auto-Ingested':
      styles = 'bg-[#E4F2F9] text-[#1769AA] border-[#A7D8F0] dark:bg-[#1769AA]/20 dark:text-[#A7D8F0] dark:border-[#1F334A]';
      break;
    case 'In Delta Check':
    case 'Pending Review':
    case 'Pending Ingestion':
      styles = 'bg-[#E8A33B]/10 text-[#E8A33B] border-[#E8A33B]/30 dark:border-[#E8A33B]/40 animate-pulse';
      break;
    case 'Awaiting Sign-off':
      styles = 'bg-[#398FC2]/10 text-[#398FC2] border-[#398FC2]/30 dark:text-[#A7D8F0] dark:border-[#398FC2]/40';
      break;
    case 'Approved':
    case 'Provisioned':
    case 'Synced':
    case 'Active Baseline':
      styles = 'bg-[#20A779]/10 text-[#20A779] border-[#20A779]/30 dark:text-[#28C28D] dark:border-[#20A779]/40';
      break;
    case 'Rejected':
    case 'Action Required':
    case 'Failed Schema Validation':
      styles = 'bg-[#D9535D]/10 text-[#D9535D] border-[#D9535D]/30 dark:border-[#D9535D]/40';
      break;
    case 'Rolled Back':
    case 'Pending Rollback':
      styles = 'bg-[#E8A33B]/10 text-[#E8A33B] border-[#E8A33B]/30 dark:border-[#E8A33B]/40';
      break;
  }

  const px = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  return (
    <span className={`inline-flex items-center font-medium rounded-full border ${px} ${styles}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 shrink-0" />
      {status}
    </span>
  );
};
