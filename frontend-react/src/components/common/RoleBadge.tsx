import React from 'react';
import { UserRole } from '../../types';

interface RoleBadgeProps {
  role: UserRole;
  showIcon?: boolean;
}

export const RoleBadge: React.FC<RoleBadgeProps> = ({ role }) => {
  const getRoleStyle = (r: UserRole) => {
    switch (r) {
      case 'Admin':
        return 'bg-[#EFF8FC] text-[#1769AA] border-[#A7D8F0] dark:bg-[#1769AA]/20 dark:text-[#A7D8F0] dark:border-[#1F334A] font-bold';
      case 'Analyst':
        return 'bg-[#E4F2F9] text-[#398FC2] border-[#A7D8F0] dark:bg-[#398FC2]/20 dark:text-[#43C6DB] dark:border-[#1F334A] font-semibold';
      case 'Approver':
        return 'bg-[#20A779]/10 text-[#20A779] border-[#20A779]/30 dark:text-[#28C28D] font-semibold';
      case 'CPO/Exec':
        return 'bg-[#1769AA]/10 text-[#1769AA] border-[#1769AA]/30 dark:text-[#A7D8F0] font-semibold';
      case 'Auditor':
        return 'bg-[#E8A33B]/10 text-[#E8A33B] border-[#E8A33B]/30 font-semibold';
      default:
        return 'bg-[#EFF8FC] text-[#1769AA] border-[#DCEAF2] dark:bg-[#111C2B] dark:text-[#A7D8F0] font-semibold';
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 text-xs rounded-full border ${getRoleStyle(role)}`}>
      {role}
    </span>
  );
};
