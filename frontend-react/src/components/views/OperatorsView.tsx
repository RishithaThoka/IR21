import React, { useState } from 'react';
import { Globe, Filter } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { HelpTooltip } from '../common/HelpTooltip';
import { StatusBadge } from '../common/StatusBadge';

export const OperatorsView: React.FC = () => {
  const { operators, documents } = useStore();
  const [approvedOnly, setApprovedOnly] = useState(false);

  // Operators that have at least one document with approvalStatus = 'Approved'
  const approvedOperatorNames = new Set(
    documents
      .filter(d => d.approvalStatus === 'Approved')
      .map(d => d.operatorName)
  );

  const displayedOperators = approvedOnly
    ? operators.filter(op => approvedOperatorNames.has(op.name))
    : operators;


  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] border border-[#A7D8F0] dark:border-[#1F334A] text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-center font-semibold">
              <Globe className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">Connected Mobile Network Operators (MNOs)</h1>
            <HelpTooltip
              title="Connected MNOs"
              explanation="Directory of international mobile operators with active roaming interconnects, 2G/3G/4G/5G SA roaming agreements, and live IR.21 XML feeds."
            />
          </div>
          <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] mt-1 ml-10.5">Manage global partner operator specifications and roaming agreements.</p>
        </div>
        <div className="flex items-center space-x-2.5">
          <span className="text-xs text-[#63798B] dark:text-[#8EA4B8] font-mono">
            {displayedOperators.length} of {operators.length} operators
          </span>
          <button
            onClick={() => setApprovedOnly(v => !v)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${approvedOnly
                ? 'bg-[#20A779] text-white border-[#20A779] shadow-sm'
                : 'bg-white dark:bg-[#111C2B] text-[#4A657A] dark:text-[#8EA4B8] border-[#DCEAF2] dark:border-[#1F334A] hover:bg-[#EFF8FC] dark:hover:bg-[#172437]'
              }`}
            title="Toggle: show only operators with fully approved documents"
          >
            <Filter className="w-3.5 h-3.5" />
            <span>{approvedOnly ? 'Approved Docs Only' : 'All Connected'}</span>
          </button>
        </div>
      </div>

      {/* HIGHLIGHTED OPERATOR CARDS GRID - WHITE THEME */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {displayedOperators.length === 0 ? (
          <div className="col-span-3 p-16 text-center bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl">
            <p className="text-[#63798B] text-xs">No operators with fully approved documents yet.</p>
          </div>
        ) : displayedOperators.map((op) => (
          <div
            key={op.id}
            className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-4 shadow-sm hover:shadow-md hover:border-[#398FC2] transition-all relative group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{op.flag}</span>
                <div>
                  <h3 className="text-sm font-semibold text-[#142D43] dark:text-[#F0F6FA]">{op.name}</h3>
                  <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8]">{op.country} • TADIG: <span className="font-mono text-[#1769AA] dark:text-[#A7D8F0] font-medium">{op.code}</span></p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={async () => {
                    try {
                      const token = localStorage.getItem('admin_token');
                      const API_BASE = (import.meta as any).env.VITE_API_URL || '';
                      const res = await fetch(`${API_BASE}/api/reports/operators/${op.id}/daily`, {
                        headers: { 'Authorization': `Bearer ${token}` }
                      });
                      if (!res.ok) throw new Error('Failed to download');
                      const blob = await res.blob();
                      const url = window.URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `${op.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_daily_report.pdf`;
                      document.body.appendChild(a);
                      a.click();
                      a.remove();
                      window.URL.revokeObjectURL(url);
                    } catch (e) {
                      console.error(e);
                      alert('Failed to download report. Ensure you are logged in as admin.');
                    }
                  }}
                  className="p-1.5 bg-[#EFF8FC] text-[#1769AA] hover:bg-[#E4F2F9] dark:bg-[#172437] dark:text-[#A7D8F0] dark:hover:bg-[#1F334A] rounded-lg transition-colors border border-[#A7D8F0] dark:border-[#1F334A] flex items-center justify-center"
                  title="Download Daily Report"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                </button>
                <StatusBadge status={op.raexStatus} size="sm" />
              </div>
            </div>

            <div className="p-3 bg-[#EFF8FC] dark:bg-[#172437] rounded-lg border border-[#DCEAF2] dark:border-[#1F334A] space-y-1.5 text-xs font-mono">
              <div className="flex justify-between text-[#4A657A] dark:text-[#8EA4B8]">
                <span>MCC / MNC:</span>
                <span className="text-[#1769AA] dark:text-[#A7D8F0] font-medium">{op.mccMnc}</span>
              </div>
              <div className="flex justify-between text-[#4A657A] dark:text-[#8EA4B8]">
                <span>Partner Networks:</span>
                <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">{op.totalRoamingPartners} MNOs</span>
              </div>
              <div className="flex justify-between text-[#4A657A] dark:text-[#8EA4B8]">
                <span>Last IR.21 Update:</span>
                <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">{op.lastIr21Update}</span>
              </div>
            </div>

            <div>
              <div className="text-[10px] font-mono font-medium text-[#63798B] dark:text-[#8EA4B8] uppercase tracking-wider mb-2">ACTIVE ROAMING SPECS</div>
              <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                {op.agreements.voice2G3G && <span className="px-2 py-0.5 rounded-md bg-[#EFF8FC] dark:bg-[#172437] text-[#142D43] dark:text-[#F0F6FA] border border-[#DCEAF2] dark:border-[#1F334A] font-medium">2G/3G Voice</span>}
                {op.agreements.lte4G && <span className="px-2 py-0.5 rounded-md bg-[#EFF8FC] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] border border-[#A7D8F0] dark:border-[#1F334A] font-medium">4G LTE</span>}
                {op.agreements.volte && <span className="px-2 py-0.5 rounded-md bg-[#E4F2F9] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] border border-[#398FC2]/40 dark:border-[#1F334A] font-medium">VoLTE HD</span>}
                {op.agreements.nr5G && <span className="px-2 py-0.5 rounded-md bg-[#1769AA]/10 dark:bg-[#1769AA]/20 text-[#1769AA] dark:text-[#A7D8F0] border border-[#1769AA]/30 font-medium">5G Standalone</span>}
                {op.agreements.v2x && <span className="px-2 py-0.5 rounded-md bg-[#20A779]/10 text-[#20A779] border border-[#20A779]/30 font-medium">C-V2X IoT</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
