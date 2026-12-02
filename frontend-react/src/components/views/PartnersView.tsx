import React from 'react';
import { Users } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { HelpTooltip } from '../common/HelpTooltip';

export const PartnersView: React.FC = () => {
  const { operators } = useStore();

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] border border-[#A7D8F0] dark:border-[#1F334A] text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-center font-semibold">
              <Users className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">Partner Roaming Agreements Directory</h1>
            <HelpTooltip
              title="Partner Agreements"
              explanation="Tracks bilateral wholesale discount contracts, TAP/BEE settlement rules, and IOT tariff rate matrices."
            />
          </div>
          <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] mt-1 ml-10.5">Bilateral commercial & technical SLA contracts.</p>
        </div>
      </div>

      {/* PARTNERS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {operators.map((op) => (
          <div
            key={op.id}
            className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-3.5 shadow-sm hover:border-[#398FC2] hover:shadow-md transition-all relative overflow-hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#142D43] dark:text-[#F0F6FA] text-sm">{op.name} ({op.country})</span>
              <span className="px-2.5 py-0.5 text-[10px] font-medium rounded-full bg-[#20A779]/10 text-[#20A779] border border-[#20A779]/30">
                Agreed SLA
              </span>
            </div>
            <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] font-mono font-normal">Wholesale TAP3.12 Discount Matrix: Active 2026-Q3</p>
            <div className="text-[11px] text-[#63798B] dark:text-[#8EA4B8] font-mono flex justify-between pt-2 border-t border-[#DCEAF2] dark:border-[#1F334A]">
              <span>Bilateral Contract ID: SLA-2026-9904</span>
              <span className="text-[#1769AA] dark:text-[#43C6DB] font-medium">Auto-Renewed</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
