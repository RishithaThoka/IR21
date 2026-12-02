import React from 'react';
import {
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  CheckCheck,
  GitBranch,
  Globe,
  Upload,
  GitCompare,
  Activity,
  RotateCcw,
  ShieldCheck,
  ArrowUpRight,
  Play
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { useStore } from '../../store/useStore';
import { HelpTooltip } from '../common/HelpTooltip';
import { StatusBadge } from '../common/StatusBadge';
import { RoleBadge } from '../common/RoleBadge';

const PERFORMANCE_DATA = [
  { time: '08:00', ingested: 12, deltaCount: 3, autoApproved: 9 },
  { time: '10:00', ingested: 24, deltaCount: 8, autoApproved: 18 },
  { time: '12:00', ingested: 18, deltaCount: 4, autoApproved: 15 },
  { time: '14:00', ingested: 35, deltaCount: 11, autoApproved: 28 },
  { time: '16:00', ingested: 29, deltaCount: 6, autoApproved: 23 },
  { time: '18:00', ingested: 15, deltaCount: 2, autoApproved: 14 },
];

export const Dashboard: React.FC = () => {
  const {
    activeRole,
    setActiveTab,
    documents,
    deltas,
    approvalChains,
    rollbackQueue,
    notifications,
    operators,
    auditLogs,
    setQuickUploadOpen,
  } = useStore();

  const totalDocuments = documents.length;
  const pendingReviews = approvalChains.filter((a) => a.status === 'In Progress' || a.status === 'Pending').length;
  const totalApprovals = approvalChains.filter((a) => a.status === 'Approved').length;
  const totalRejected = approvalChains.filter((a) => a.status === 'Rejected').length;
  const totalCompleted = documents.filter((d) => d.status === 'Provisioned' || d.status === 'Approved').length;
  const totalDeltas = deltas.filter((d) => d.status === 'Unresolved').length;
  const activeRollbacks = rollbackQueue.length;

  return (
    <div className="w-full p-4 sm:p-6 lg:p-8 space-y-6 animate-fade-in">
      {/* Top Header & Role Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-[#142D43] dark:text-white tracking-tight">Telecom Operations Dashboard</h1>
            <HelpTooltip
              title="Operations Dashboard"
              explanation="Centralized command center for managing global roaming configurations, IR.21 XML parsing, difference detection, and stage-gated governance approvals."
            />
          </div>
          <p className="text-xs text-[#63798B] dark:text-[#8EA4B8] mt-1">
            Real-time IR.21 XML & RAEX OpData workflow status for Tier-1 mobile network operators.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] shadow-card flex items-center space-x-2 text-xs">
            <span className="text-[#63798B] dark:text-[#8EA4B8]">Active Role:</span>
            <RoleBadge role={activeRole} />
          </div>

          <button
            onClick={() => setQuickUploadOpen(true)}
            className="flex items-center space-x-1.5 px-4 py-2 bg-gradient-to-r from-[#1769AA] to-[#1E7DC5] hover:from-[#135A94] hover:to-[#1769AA] active:scale-[0.98] text-white rounded-xl text-xs font-semibold shadow-telecom transition-all"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Document</span>
          </button>
        </div>
      </div>

      {/* HIGHLIGHTED METRICS TILE GRID - 8 CARDS (Unified Glacier Styling) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3.5">
        {/* Card 1: Documents Received */}
        <div
          onClick={() => setActiveTab('documents')}
          className="p-3.5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] hover:border-[#A7D8F0] dark:hover:border-[#398FC2] rounded-2xl shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between text-[#63798B] mb-1">
            <FileText className="w-4 h-4 text-[#1769AA] dark:text-[#A7D8F0]" />
            <span className="text-[10px] font-mono text-[#20A779] dark:text-[#28C28D] font-bold bg-[#20A779]/10 px-1.5 py-0.5 rounded-md">+12%</span>
          </div>
          <div className="text-2xl font-extrabold text-[#142D43] dark:text-white group-hover:text-[#1769AA] dark:group-hover:text-[#A7D8F0] transition-colors mt-1">
            {totalDocuments}
          </div>
          <div className="text-[11px] text-[#63798B] dark:text-[#8EA4B8] font-medium line-clamp-1 mt-0.5" title="Total IR.21 XML and RAEX OpData files ingested into the system (all statuses)">Docs Ingested</div>
          <div className="mt-2.5 h-1 w-full bg-[#EFF8FC] dark:bg-[#1F334A] rounded-full overflow-hidden">
            <div className="h-full bg-[#1769AA] dark:bg-[#43C6DB] rounded-full" style={{ width: '70%' }} />
          </div>
        </div>

        {/* Card 2: Pending Reviews */}
        <div
          onClick={() => setActiveTab('approval-workflow')}
          className="p-3.5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] hover:border-[#A7D8F0] dark:hover:border-[#398FC2] rounded-2xl shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between text-[#63798B] mb-1">
            <Clock className="w-4 h-4 text-[#E8A33B]" />
            <span className="w-2 h-2 rounded-full bg-[#E8A33B] animate-ping" />
          </div>
          <div className="text-2xl font-extrabold text-[#142D43] dark:text-white group-hover:text-[#E8A33B] transition-colors mt-1">
            {pendingReviews}
          </div>
          <div className="text-[11px] text-[#63798B] dark:text-[#8EA4B8] font-medium line-clamp-1 mt-0.5" title="Approval workflows currently in 'In Progress' or 'Pending' state — waiting for a stage approver to act">Pending Reviews</div>
          <div className="mt-2.5 h-1 w-full bg-[#EFF8FC] dark:bg-[#1F334A] rounded-full overflow-hidden">
            <div className="h-full bg-[#E8A33B] rounded-full" style={{ width: pendingReviews > 0 ? '45%' : '0%' }} />
          </div>
        </div>

        {/* Card 3: Approvals */}
        <div
          onClick={() => setActiveTab('approval-workflow')}
          className="p-3.5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] hover:border-[#A7D8F0] dark:hover:border-[#398FC2] rounded-2xl shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between text-[#63798B] mb-1">
            <CheckCircle2 className="w-4 h-4 text-[#20A779] dark:text-[#28C28D]" />
            <span className="text-[10px] font-mono text-[#20A779] dark:text-[#28C28D] font-bold bg-[#20A779]/10 px-1.5 py-0.5 rounded-md">100%</span>
          </div>
          <div className="text-2xl font-extrabold text-[#142D43] dark:text-white group-hover:text-[#20A779] dark:group-hover:text-[#28C28D] transition-colors mt-1">
            {totalApprovals}
          </div>
          <div className="text-[11px] text-[#63798B] dark:text-[#8EA4B8] font-medium line-clamp-1 mt-0.5" title="Approval workflows where all stages were approved (fully signed-off by all approvers)">Stage Approvals</div>
          <div className="mt-2.5 h-1 w-full bg-[#EFF8FC] dark:bg-[#1F334A] rounded-full overflow-hidden">
            <div className="h-full bg-[#20A779] dark:bg-[#28C28D] rounded-full" style={{ width: '100%' }} />
          </div>
        </div>

        {/* Card 4: Rejected */}
        <div
          onClick={() => setActiveTab('approval-workflow')}
          className="p-3.5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] hover:border-[#A7D8F0] dark:hover:border-[#398FC2] rounded-2xl shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between text-[#63798B] mb-1">
            <XCircle className="w-4 h-4 text-[#D9535D]" />
            <span className="text-[10px] font-mono text-[#D9535D] font-semibold bg-[#D9535D]/10 px-1.5 py-0.5 rounded-md">Flagged</span>
          </div>
          <div className="text-2xl font-extrabold text-[#142D43] dark:text-white group-hover:text-[#D9535D] transition-colors mt-1">
            {totalRejected}
          </div>
          <div className="text-[11px] text-[#63798B] dark:text-[#8EA4B8] font-medium line-clamp-1 mt-0.5" title="Approval workflows where at least one stage was rejected (document requires re-submission or remediation)">Rejected</div>
          <div className="mt-2.5 h-1 w-full bg-[#EFF8FC] dark:bg-[#1F334A] rounded-full overflow-hidden">
            <div className="h-full bg-[#D9535D] rounded-full" style={{ width: totalRejected > 0 ? '60%' : '5%' }} />
          </div>
        </div>

        {/* Card 5: Completed */}
        <div
          onClick={() => setActiveTab('master-repo')}
          className="p-3.5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] hover:border-[#A7D8F0] dark:hover:border-[#398FC2] rounded-2xl shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between text-[#63798B] mb-1">
            <CheckCheck className="w-4 h-4 text-[#398FC2] dark:text-[#43C6DB]" />
            <span className="text-[10px] font-mono text-[#398FC2] dark:text-[#43C6DB] font-semibold bg-[#398FC2]/10 px-1.5 py-0.5 rounded-md">Live</span>
          </div>
          <div className="text-2xl font-extrabold text-[#142D43] dark:text-white group-hover:text-[#398FC2] dark:group-hover:text-[#43C6DB] transition-colors mt-1">
            {totalCompleted}
          </div>
          <div className="text-[11px] text-[#63798B] dark:text-[#8EA4B8] font-medium line-clamp-1 mt-0.5" title="Documents that reached 'Provisioned' or 'Approved' status — baseline configurations confirmed live">Completed Baseline</div>
          <div className="mt-2.5 h-1 w-full bg-[#EFF8FC] dark:bg-[#1F334A] rounded-full overflow-hidden">
            <div className="h-full bg-[#398FC2] dark:bg-[#43C6DB] rounded-full" style={{ width: '85%' }} />
          </div>
        </div>

        {/* Card 6: Delta Anomaly */}
        <div
          onClick={() => setActiveTab('difference-checker')}
          className="p-3.5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] hover:border-[#A7D8F0] dark:hover:border-[#398FC2] rounded-2xl shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between text-[#63798B] mb-1">
            <GitCompare className="w-4 h-4 text-[#D9535D]" />
            <span className="text-[10px] font-mono text-[#E8A33B] font-bold bg-[#E8A33B]/10 px-1.5 py-0.5 rounded-md">High Risk</span>
          </div>
          <div className="text-2xl font-extrabold text-[#142D43] dark:text-white group-hover:text-[#1769AA] dark:group-hover:text-[#A7D8F0] transition-colors mt-1">
            {totalDeltas}
          </div>
          <div className="text-[11px] text-[#63798B] dark:text-[#8EA4B8] font-medium line-clamp-1 mt-0.5" title="Open field-level differences detected between consecutive IR.21/RAEX document versions — unresolved items requiring review">Difference Alerts</div>
          <div className="mt-2.5 h-1 w-full bg-[#EFF8FC] dark:bg-[#1F334A] rounded-full overflow-hidden">
            <div className="h-full bg-[#E8A33B] rounded-full" style={{ width: '55%' }} />
          </div>
        </div>

        {/* Card 7: Rollback Queue */}
        <div
          onClick={() => setActiveTab('rollback-center')}
          className="p-3.5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] hover:border-[#A7D8F0] dark:hover:border-[#398FC2] rounded-2xl shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between text-[#63798B] mb-1">
            <RotateCcw className="w-4 h-4 text-[#398FC2] dark:text-[#A7D8F0]" />
            <span className="text-[10px] font-mono text-[#63798B] dark:text-[#8EA4B8] bg-[#EFF8FC] dark:bg-[#1F334A] px-1.5 py-0.5 rounded-md">Snapshots</span>
          </div>
          <div className="text-2xl font-extrabold text-[#142D43] dark:text-white group-hover:text-[#398FC2] dark:group-hover:text-[#A7D8F0] transition-colors mt-1">
            {activeRollbacks}
          </div>
          <div className="text-[11px] text-[#63798B] dark:text-[#8EA4B8] font-medium line-clamp-1 mt-0.5" title="Eligible version snapshots available in the Rollback Center — each represents a previously deployed and approved baseline that can be restored">Rollback Queue</div>
          <div className="mt-2.5 h-1 w-full bg-[#EFF8FC] dark:bg-[#1F334A] rounded-full overflow-hidden">
            <div className="h-full bg-[#398FC2] rounded-full" style={{ width: '40%' }} />
          </div>
        </div>

        {/* Card 8: System Health */}
        <div
          onClick={() => setActiveTab('audit-logs')}
          className="p-3.5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] hover:border-[#A7D8F0] dark:hover:border-[#398FC2] rounded-2xl shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between text-[#63798B] mb-1">
            <Activity className="w-4 h-4 text-[#20A779] dark:text-[#28C28D]" />
            <span className="text-[10px] font-mono text-[#20A779] dark:text-[#28C28D] font-bold bg-[#20A779]/10 px-1.5 py-0.5 rounded-md">99.98%</span>
          </div>
          <div className="text-2xl font-extrabold text-[#142D43] dark:text-white group-hover:text-[#20A779] dark:group-hover:text-[#28C28D] transition-colors mt-1">
            GSMA
          </div>
          <div className="text-[11px] text-[#63798B] dark:text-[#8EA4B8] font-medium line-clamp-1 mt-0.5">Audit Status</div>
          <div className="mt-2.5 h-1 w-full bg-[#EFF8FC] dark:bg-[#1F334A] rounded-full overflow-hidden">
            <div className="h-full bg-[#20A779] dark:bg-[#28C28D] rounded-full" style={{ width: '99.98%' }} />
          </div>
        </div>
      </div>

      {/* MIDDLE SECTION: PERFORMANCE CHART & DIFFERENCE DETECTION ALERT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recharts Performance Area Chart Tile */}
        <div className="lg:col-span-2 p-6 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-2xl shadow-card space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#DCEAF2] dark:border-[#1F334A]">
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-sm font-bold text-[#142D43] dark:text-[#F0F6FA]">Live Ingestion & Auto-Parsing Throughput</h3>
                <HelpTooltip
                  title="Ingestion Performance"
                  explanation="Real-time chart tracking IR.21 XML and RAEX OpData files ingested vs automatically processed deltas over time."
                />
              </div>
              <p className="text-xs text-[#63798B] dark:text-[#8EA4B8]">Hourly throughput from Email Daemon and Direct Ingest</p>
            </div>
            <span className="px-3 py-1 bg-[#EFF8FC] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] border border-[#DCEAF2] dark:border-[#1F334A] rounded-full text-xs font-mono font-bold">
              24-Hour Metric
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={PERFORMANCE_DATA}>
                <defs>
                  <linearGradient id="colorIngested" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1769AA" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#1769AA" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorAuto" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#20A779" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#20A779" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#63798B" fontSize={11} tickLine={false} />
                <YAxis stroke="#63798B" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#DCEAF2',
                    borderRadius: '10px',
                    fontSize: '12px',
                    color: '#142D43',
                    boxShadow: '0 4px 14px rgba(20,45,67,0.08)'
                  }}
                />
                <Area type="monotone" dataKey="ingested" stroke="#1769AA" strokeWidth={2.5} fillOpacity={1} fill="url(#colorIngested)" name="Ingested Files" />
                <Area type="monotone" dataKey="autoApproved" stroke="#20A779" strokeWidth={2.5} fillOpacity={1} fill="url(#colorAuto)" name="Auto-Validated" />
                <Area type="monotone" dataKey="deltaCount" stroke="#E8A33B" strokeWidth={2} fillOpacity={0} name="Delta Anomalies" strokeDasharray="4 2" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Chart Legend */}
          <div className="flex items-center justify-center space-x-6 pt-1">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1769AA] shrink-0" />
              <span className="text-[11px] text-[#63798B] dark:text-[#8EA4B8] font-mono">Ingested Files</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#20A779] shrink-0" />
              <span className="text-[11px] text-[#63798B] dark:text-[#8EA4B8] font-mono">Auto-Validated</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3.5 border-t-2 border-[#E8A33B] border-dashed inline-block" />
              <span className="text-[11px] text-[#63798B] dark:text-[#8EA4B8] font-mono">Delta Anomalies</span>
            </div>
          </div>
        </div>

        {/* Difference Detection Live Widget Tile */}
        <div className="p-6 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-2xl shadow-card flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#DCEAF2] dark:border-[#1F334A]">
              <div className="flex items-center space-x-2">
                <GitCompare className="w-4 h-4 text-[#1769AA] dark:text-[#43C6DB]" />
                <h3 className="text-sm font-bold text-[#142D43] dark:text-[#F0F6FA]">Live Delta Anomaly Alert</h3>
              </div>
              <button
                onClick={() => setActiveTab('difference-checker')}
                className="text-xs font-semibold text-[#1769AA] dark:text-[#43C6DB] hover:underline flex items-center space-x-1"
              >
                <span>View All ({deltas.length})</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-3.5 space-y-2.5">
              {deltas.slice(0, 3).map((delta) => {
                const isCrit = delta.impactLevel === 'Critical';
                const isMajor = delta.impactLevel === 'Major';
                const badgeCls = isCrit
                  ? 'bg-[#D9535D]/10 text-[#D9535D] border-[#D9535D]/30'
                  : isMajor
                  ? 'bg-[#E8A33B]/10 text-[#E8A33B] border-[#E8A33B]/30'
                  : 'bg-[#E4F2F9] text-[#1769AA] border-[#A7D8F0] dark:bg-[#1769AA]/20 dark:text-[#A7D8F0] dark:border-[#1F334A]';

                return (
                  <div key={delta.id} className="p-3 bg-[#EFF8FC]/50 dark:bg-[#0B131E] rounded-xl border border-[#DCEAF2] dark:border-[#1F334A] space-y-1.5 hover:border-[#A7D8F0] dark:hover:border-[#398FC2] transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#142D43] dark:text-[#F0F6FA]">{delta.operator}</span>
                      <span className={`px-2 py-0.5 text-[10px] rounded-full font-bold border ${badgeCls}`}>
                        {delta.impactLevel}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#63798B] dark:text-[#8EA4B8]">{delta.category}: <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">{delta.parameterName}</span></div>
                    <div className="text-[10px] font-mono text-[#1769AA] dark:text-[#43C6DB] flex items-center justify-between pt-1 border-t border-[#DCEAF2] dark:border-[#1F334A]">
                      <span>Baseline: {delta.oldValue}</span>
                      <span>Incoming: {delta.newValue}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => setActiveTab('difference-checker')}
            className="w-full py-2.5 bg-gradient-to-r from-[#1769AA] to-[#1E7DC5] hover:from-[#135A94] hover:to-[#1769AA] active:scale-[0.98] text-white rounded-xl text-xs font-semibold shadow-telecom transition-all flex items-center justify-center space-x-2"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Launch Difference Checker Engine</span>
          </button>
        </div>
      </div>

      {/* LOWER SECTION: CONNECTED OPERATORS & RECENT ACTIVITY FEED TILES */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Connected Operators Table Tile */}
        <div className="lg:col-span-2 p-6 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-2xl shadow-card space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#DCEAF2] dark:border-[#1F334A]">
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4 text-[#1769AA] dark:text-[#43C6DB]" />
              <h3 className="text-sm font-bold text-[#142D43] dark:text-[#F0F6FA]">Connected Mobile Network Operators (MNOs)</h3>
              <HelpTooltip
                title="Connected Operators"
                explanation="Global roaming partners with active IR.21 data synchronization and 2G/3G/4G/5G/VoLTE roaming agreements."
              />
            </div>
            <button
              onClick={() => setActiveTab('operators')}
              className="text-xs font-semibold text-[#1769AA] dark:text-[#43C6DB] hover:underline"
            >
              Manage ({operators.length})
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#DCEAF2] dark:border-[#1F334A] text-[#63798B] dark:text-[#8EA4B8] font-mono text-[11px]">
                  <th className="pb-2 font-semibold">Operator</th>
                  <th className="pb-2 font-semibold">MCC/MNC</th>
                  <th className="pb-2 font-semibold">Roaming Specs</th>
                  <th className="pb-2 font-semibold">Last IR.21 Sync</th>
                  <th className="pb-2 font-semibold">RAEX Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCEAF2]/60 dark:divide-[#1F334A]">
                {operators.slice(0, 5).map((op) => (
                  <tr key={op.id} className="hover:bg-[#EFF8FC]/50 dark:hover:bg-[#172437]/40 transition-colors">
                    <td className="py-2.5 font-bold text-[#142D43] dark:text-[#F0F6FA] flex items-center space-x-2">
                      <span>{op.flag}</span>
                      <span>{op.name}</span>
                    </td>
                    <td className="py-2.5 font-mono text-[#1769AA] dark:text-[#43C6DB] font-bold">{op.mccMnc}</td>
                    <td className="py-2.5">
                      <div className="flex space-x-1 font-mono text-[10px]">
                        {op.agreements.volte && <span className="px-1.5 py-0.5 rounded bg-[#E4F2F9] text-[#1769AA] border border-[#A7D8F0] dark:bg-[#1769AA]/20 dark:text-[#A7D8F0] dark:border-[#1F334A] font-bold">VoLTE</span>}
                        {op.agreements.nr5G && <span className="px-1.5 py-0.5 rounded bg-[#398FC2]/10 text-[#398FC2] border border-[#398FC2]/30 dark:text-[#43C6DB] font-bold">5G SA</span>}
                      </div>
                    </td>
                    <td className="py-2.5 text-[#63798B] dark:text-[#8EA4B8] text-[11px] font-mono">{op.lastIr21Update}</td>
                    <td className="py-2.5">
                      <StatusBadge status={op.raexStatus} size="sm" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Audit Activities Feed Tile */}
        <div className="p-6 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-2xl shadow-card space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#DCEAF2] dark:border-[#1F334A]">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-[#1769AA] dark:text-[#43C6DB]" />
              <h3 className="text-sm font-bold text-[#142D43] dark:text-[#F0F6FA]">Audit & Security Log</h3>
            </div>
            <button
              onClick={() => setActiveTab('audit-logs')}
              className="text-xs font-semibold text-[#1769AA] dark:text-[#43C6DB] hover:underline"
            >
              Full Log
            </button>
          </div>

          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-0.5">
            {auditLogs.slice(0, 4).map((log) => (
              <div key={log.id} className="p-3 bg-[#EFF8FC]/40 dark:bg-[#0B131E] rounded-xl border border-[#DCEAF2] dark:border-[#1F334A] text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#142D43] dark:text-[#F0F6FA]">{log.action}</span>
                  <span className="text-[10px] text-[#63798B] dark:text-[#8EA4B8] font-mono">{log.timestamp.split(' ')[1]}</span>
                </div>
                <p className="text-[11px] text-[#63798B] dark:text-[#8EA4B8] line-clamp-2">{log.details || log.whyReason}</p>
                <div className="flex items-center justify-between pt-1 border-t border-[#DCEAF2] dark:border-[#1F334A] text-[10px] font-mono text-[#63798B]">
                  <span>By: {log.user}</span>
                  <span className="text-[#1769AA] dark:text-[#43C6DB] font-bold">{log.complianceStatus}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
