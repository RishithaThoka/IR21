import React from 'react';
import { TrendingUp, Globe, AlertTriangle, Activity } from 'lucide-react';
import { ResponsiveContainer, XAxis, YAxis, Tooltip, AreaChart, Area } from 'recharts';
import { HelpTooltip } from '../common/HelpTooltip';

const REVENUE_TREND_DATA = [
  { month: 'Jan', savedUsd: 85000, riskScore: 18 },
  { month: 'Feb', savedUsd: 110000, riskScore: 14 },
  { month: 'Mar', savedUsd: 125000, riskScore: 12 },
  { month: 'Apr', savedUsd: 142000, riskScore: 8 },
  { month: 'May', savedUsd: 168000, riskScore: 5 },
  { month: 'Jun', savedUsd: 195000, riskScore: 3 },
];

export const ExecutiveDashboardView: React.FC = () => {
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] border border-[#A7D8F0] dark:border-[#1F334A] text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-center font-semibold">
              <TrendingUp className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">Executive Roaming Command Center</h1>
            <HelpTooltip
              title="Executive Dashboard"
              explanation="C-level view summarizing total wholesale revenue protection, pending critical changes, country coverage, risk score trends, and network SLA health."
            />
          </div>
          <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] mt-1 ml-10.5">Executive KPIs, revenue impact protection & global SLA trends.</p>
        </div>

        <span className="px-3 py-1.5 bg-[#EFF8FC] text-[#1769AA] border border-[#A7D8F0] dark:bg-[#172437] dark:border-[#1F334A] dark:text-[#A7D8F0] rounded-lg text-xs font-mono font-medium shadow-sm">
          C-LEVEL EXECUTIVE VIEW
        </span>
      </div>

      {/* HIGHLIGHTED KPI TILE CARDS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Tile 1: Revenue Impact Protected */}
        <div className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-2 shadow-sm hover:shadow-md hover:border-[#398FC2] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#4A657A] dark:text-[#8EA4B8]">Revenue Impact Protected</span>
            <div className="w-7 h-7 rounded-lg bg-[#20A779]/10 text-[#20A779] flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">$ 195,000 <span className="text-xs font-normal text-[#63798B]">/ mo</span></div>
          <div className="text-[11px] text-[#20A779] font-medium">+22% wholesale tariff leakage saved</div>
        </div>

        {/* Tile 2: Pending Critical Changes */}
        <div className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-2 shadow-sm hover:shadow-md hover:border-[#398FC2] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#4A657A] dark:text-[#8EA4B8]">Pending Critical Changes</span>
            <div className="w-7 h-7 rounded-lg bg-[#E8A33B]/10 text-[#E8A33B] flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">2 <span className="text-xs font-normal text-[#63798B]">Requests</span></div>
          <div className="text-[11px] text-[#4A657A] dark:text-[#8EA4B8] font-normal">Awaiting CMO / CTO sign-off</div>
        </div>

        {/* Tile 3: Global Country Footprint */}
        <div className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-2 shadow-sm hover:shadow-md hover:border-[#398FC2] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#4A657A] dark:text-[#8EA4B8]">Global Country Footprint</span>
            <div className="w-7 h-7 rounded-lg bg-[#EFF8FC] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-center">
              <Globe className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">42 <span className="text-xs font-normal text-[#63798B]">Countries</span></div>
          <div className="text-[11px] text-[#4A657A] dark:text-[#8EA4B8] font-normal">600+ operator interconnects</div>
        </div>

        {/* Tile 4: Overall Network Health */}
        <div className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-2 shadow-sm hover:shadow-md hover:border-[#398FC2] transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#4A657A] dark:text-[#8EA4B8]">Overall Network Health</span>
            <div className="w-7 h-7 rounded-lg bg-[#20A779]/10 text-[#20A779] flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">99.98%</div>
          <div className="text-[11px] text-[#4A657A] dark:text-[#8EA4B8] font-normal">Zero packet loss in provisioning</div>
        </div>
      </div>

      {/* HIGHLIGHTED CHART SECTION TILE */}
      <div className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-4 shadow-sm">
        <div className="flex items-center justify-between pb-2 border-b border-[#DCEAF2] dark:border-[#1F334A]">
          <h3 className="text-sm font-semibold text-[#142D43] dark:text-[#F0F6FA]">Monthly Wholesale Revenue Protected ($ USD)</h3>
          <span className="px-2.5 py-1 bg-[#20A779]/10 text-[#20A779] border border-[#20A779]/30 rounded-full text-xs font-mono font-medium">
            + $195,000 / mo Avg
          </span>
        </div>

        <div className="h-64 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={REVENUE_TREND_DATA}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1769AA" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#1769AA" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="#63798B" fontSize={11} tickLine={false} />
              <YAxis stroke="#63798B" fontSize={11} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#DCEAF2', borderRadius: '0.5rem', fontSize: '11px', color: '#142D43', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }} />
              <Area type="monotone" dataKey="savedUsd" stroke="#1769AA" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" name="Protected Revenue ($)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
