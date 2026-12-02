import React from 'react';
import { BarChart3, TrendingUp, Activity, CheckCircle2 } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { HelpTooltip } from '../common/HelpTooltip';

const SLA_METRICS = [
  { month: 'Jan', slaPercent: 99.95, diffCount: 14 },
  { month: 'Feb', slaPercent: 99.96, diffCount: 19 },
  { month: 'Mar', slaPercent: 99.98, diffCount: 22 },
  { month: 'Apr', slaPercent: 99.98, diffCount: 18 },
  { month: 'May', slaPercent: 99.99, diffCount: 28 },
  { month: 'Jun', slaPercent: 99.98, diffCount: 31 },
];

export const AnalyticsView: React.FC = () => {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] border border-[#A7D8F0] dark:border-[#1F334A] text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-center font-semibold">
              <BarChart3 className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">Analytics & Roaming SLA Metrics</h1>
            <HelpTooltip
              title="Analytics & SLAs"
              explanation="Performance dashboard tracking IR.21 XML parsing speeds, delta resolution turnaround times, and 99.98% GSMA SLA compliance metrics."
            />
          </div>
          <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] mt-1 ml-10.5">Interconnect SLA compliance performance & delta resolution speed.</p>
        </div>
      </div>

      {/* METRIC CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-2 shadow-sm hover:border-[#398FC2] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#4A657A] dark:text-[#8EA4B8]">GSMA IR.21 SLA Compliance</span>
            <div className="w-7 h-7 rounded-lg bg-[#20A779]/10 text-[#20A779] flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA]">99.98%</div>
          <div className="text-[11px] text-[#20A779] font-medium">Zero signalling downtime during updates</div>
        </div>

        <div className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-2 shadow-sm hover:border-[#398FC2] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#4A657A] dark:text-[#8EA4B8]">Average Delta Resolution</span>
            <div className="w-7 h-7 rounded-lg bg-[#EFF8FC] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA]">12.4 Mins</div>
          <div className="text-[11px] text-[#4A657A] dark:text-[#8EA4B8] font-normal">Accelerated from 5 days down to minutes</div>
        </div>

        <div className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-2 shadow-sm hover:border-[#398FC2] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#4A657A] dark:text-[#8EA4B8]">Auto-Validated Parameters</span>
            <div className="w-7 h-7 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] text-[#398FC2] flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA]">1,420 <span className="text-xs font-normal text-[#63798B]">/ mo</span></div>
          <div className="text-[11px] text-[#4A657A] dark:text-[#8EA4B8] font-normal">AI auto-parsing accuracy: 99.9%</div>
        </div>
      </div>

      {/* SLA BAR CHART */}
      <div className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-4 shadow-sm">
        <h3 className="text-sm font-semibold text-[#142D43] dark:text-[#F0F6FA]">Monthly Parameter Deltas Processed</h3>
        <div className="h-64 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={SLA_METRICS}>
              <XAxis dataKey="month" stroke="#63798B" fontSize={11} tickLine={false} />
              <YAxis stroke="#63798B" fontSize={11} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#DCEAF2', borderRadius: '0.5rem', fontSize: '11px', color: '#142D43', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }} />
              <Bar dataKey="diffCount" fill="#1769AA" radius={[4, 4, 0, 0]} name="Deltas Resolved" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
