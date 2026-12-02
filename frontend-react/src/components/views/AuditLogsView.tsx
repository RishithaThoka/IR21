import React, { useState } from 'react';
import { FileCheck2, Search, ShieldAlert, Cpu, User, Users, Filter } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { HelpTooltip } from '../common/HelpTooltip';

export const AuditLogsView: React.FC = () => {
  const { auditLogs } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [logTypeTab, setLogTypeTab] = useState<'general' | 'role'>('general');
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<string>('All');

  // Filter logs by search query first
  const baseFilteredLogs = auditLogs.filter(
    (log) =>
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.targetResource.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (log.details && log.details.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Separate logs into General and Role-Based
  const generalLogs = baseFilteredLogs.filter(
    (log) => (log.role as string) === 'System' || log.user.toLowerCase() === 'system' || log.user.toLowerCase() === 'parser engine'
  );

  const roleLogs = baseFilteredLogs.filter(
    (log) => (log.role as string) !== 'System' && log.user.toLowerCase() !== 'system' && log.user.toLowerCase() !== 'parser engine'
  );

  // Apply specific role sub-filters in the role-based tab
  const activeRoleFilters = ['All', 'Admin', 'Analyst', 'Approver', 'CPO/Exec', 'Auditor'];
  const finalRoleLogs = roleLogs.filter(
    (log) => selectedRoleFilter === 'All' || log.role === selectedRoleFilter
  );

  const displayedLogs = logTypeTab === 'general' ? generalLogs : finalRoleLogs;

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] border border-[#A7D8F0] dark:border-[#1F334A] text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-center font-semibold">
              <FileCheck2 className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">Immutable GSMA & Regulatory Audit Logs</h1>
            <HelpTooltip
              title="Audit Logs"
              explanation="Cryptographically sealed regulatory audit trail documenting every document upload, stage approval decision, IP swap, and rollback execution with IP address stamps."
            />
          </div>
          <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] mt-1 ml-10.5">Full compliance logging for telecom auditors & regulatory inspectors.</p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#63798B]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search audit trail..."
            className="w-full pl-8.5 pr-3 py-1.5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-lg text-xs text-[#142D43] dark:text-[#F0F6FA] placeholder-[#63798B] focus:outline-none focus:border-[#1769AA]"
          />
        </div>
      </div>

      {/* Tabs for General vs Role-Based */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center bg-[#EFF8FC] dark:bg-[#172437] p-1 rounded-xl w-fit border border-[#DCEAF2] dark:border-[#1F334A]">
          <button
            onClick={() => setLogTypeTab('general')}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${logTypeTab === 'general'
                ? 'bg-white dark:bg-[#111C2B] text-[#1769AA] dark:text-[#A7D8F0] shadow-sm border border-[#DCEAF2] dark:border-[#1F334A]'
                : 'text-[#4A657A] dark:text-[#8EA4B8] hover:text-[#142D43] dark:hover:text-[#F0F6FA]'
              }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>General System Logs</span>
            <span className="ml-1 text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-[#EFF8FC] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] font-medium">
              {generalLogs.length}
            </span>
          </button>

          <button
            onClick={() => setLogTypeTab('role')}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${logTypeTab === 'role'
                ? 'bg-white dark:bg-[#111C2B] text-[#1769AA] dark:text-[#A7D8F0] shadow-sm border border-[#DCEAF2] dark:border-[#1F334A]'
                : 'text-[#4A657A] dark:text-[#8EA4B8] hover:text-[#142D43] dark:hover:text-[#F0F6FA]'
              }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Role-Based Activity Logs</span>
            <span className="ml-1 text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-[#EFF8FC] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] font-medium">
              {roleLogs.length}
            </span>
          </button>
        </div>

        {/* Dynamic Role Sub-Filters (only visible in Role-based tab) */}
        {logTypeTab === 'role' && (
          <div className="flex items-center space-x-1.5 overflow-x-auto py-1">
            <Filter className="w-3.5 h-3.5 text-[#63798B] shrink-0" />
            {activeRoleFilters.map((role) => (
              <button
                key={role}
                onClick={() => setSelectedRoleFilter(role)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-colors border ${selectedRoleFilter === role
                    ? 'bg-[#1769AA] text-white border-[#1769AA]'
                    : 'bg-white dark:bg-[#111C2B] text-[#4A657A] dark:text-[#8EA4B8] border-[#DCEAF2] dark:border-[#1F334A] hover:bg-[#EFF8FC]'
                  }`}
              >
                {role}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* TABLE */}
      <div className="bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          {displayedLogs.length === 0 ? (
            <div className="p-12 text-center text-[#63798B] text-xs font-mono">
              No audit logs found matching the selected filters.
            </div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#DCEAF2] dark:border-[#1F334A] text-[#63798B] dark:text-[#8EA4B8] font-mono text-[11px] bg-[#EFF8FC] dark:bg-[#172437]">
                  <th className="py-3 px-4 font-medium">Timestamp</th>
                  <th className="py-3 px-4 font-medium">User & Role</th>
                  <th className="py-3 px-4 font-medium">Action</th>
                  <th className="py-3 px-4 font-medium">Target Resource</th>
                  <th className="py-3 px-4 font-medium">Audit Details</th>
                  <th className="py-3 px-4 font-medium">IP Stamp</th>
                  <th className="py-3 px-4 font-medium">Compliance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCEAF2] dark:divide-[#1F334A] text-xs">
                {displayedLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-[#EFF8FC]/50 dark:hover:bg-[#172437]/50 transition-colors">
                    <td className="py-3 px-4 text-[#63798B] font-mono text-[11px]">{log.timestamp}</td>
                    <td className="py-3 px-4">
                      <span className="font-medium text-[#142D43] dark:text-[#F0F6FA] flex items-center space-x-1.5">
                        <User className="w-3 h-3 text-[#63798B]" />
                        <span>{log.user}</span>
                      </span>
                      <span className="block text-[10px] text-[#1769AA] dark:text-[#A7D8F0] font-mono mt-0.5">{log.role}</span>
                    </td>
                    <td className="py-3 px-4 font-medium text-[#142D43] dark:text-[#F0F6FA]">{log.action}</td>
                    <td className="py-3 px-4 text-[#4A657A] dark:text-[#8EA4B8] font-mono text-[11px]">{log.targetResource}</td>
                    <td className="py-3 px-4 text-[#4A657A] dark:text-[#8EA4B8] max-w-xs">{log.details}</td>
                    <td className="py-3 px-4 text-[#63798B] font-mono text-[11px]">{log.ipAddress}</td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#EFF8FC] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] border border-[#A7D8F0] dark:border-[#1F334A] text-[10px] font-mono font-medium">
                        {log.complianceStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
