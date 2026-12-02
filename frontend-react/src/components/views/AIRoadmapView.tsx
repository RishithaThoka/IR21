import React, { useState } from 'react';
import { Bot, Sparkles, Cpu, Globe, CheckCircle2, ChevronRight, X } from 'lucide-react';
import { HelpTooltip } from '../common/HelpTooltip';

interface RoadmapCard {
  id: string;
  tier: string;
  title: string;
  subtitle: string;
  icon: any;
  badgeColor: string;
  summary: string;
  detailedCapabilities: string[];
  mnoValue: string;
}

const ROADMAP_CARDS: RoadmapCard[] = [
  {
    id: 'card-analyst',
    tier: 'Tier 1 AI',
    title: 'Tier 1 AI Roaming Analyst',
    subtitle: 'Automated IR.21 XML Intake & GSMA Schema Inspection',
    icon: Bot,
    badgeColor: 'bg-[#EFF8FC] text-[#1769AA] border-[#A7D8F0] dark:bg-[#172437] dark:text-[#A7D8F0] dark:border-[#1F334A]',
    summary: 'Ingests inbound partner IR.21 XML feeds & exchange tables. Identifies GT routing & APN anomalies in seconds.',
    detailedCapabilities: [
      'Automated IR.21 GSMA Table 14.2 Schema Validation',
      'Optical Character Recognition (OCR) for legacy PDF tables',
      'SCCP Global Title (GT) prefix anomaly flagging',
      '5G Standalone Security Edge Protection Proxy (SEPP) IP parsing',
      'Automated Risk Assessment Scoring (Low, Medium, High, Critical)'
    ],
    mnoValue: 'Reduces intake processing overhead by 92% across 600+ partner feeds.',
  },
  {
    id: 'card-drafter',
    tier: 'Tier 2 AI',
    title: 'Tier 2 AI Configuration Drafter',
    subtitle: 'NETCONF / RESTCONF Script Generation & Delta Comparison',
    icon: Sparkles,
    badgeColor: 'bg-[#E4F2F9] text-[#1769AA] border-[#398FC2]/40 dark:bg-[#172437] dark:text-[#398FC2] dark:border-[#398FC2]/40',
    summary: 'Generates vendor-neutral NETCONF switch provisioning scripts & side-by-side Git diffs for Master Repository baselines.',
    detailedCapabilities: [
      'Vendor Switch CLI & NETCONF script generation (Ericsson, Huawei, Nokia, Cisco)',
      'Side-by-side Master Baseline configuration diff generation',
      'Wholesale IOT Tariff rate card impact forecasting',
      'Draft approval package assembly for CMO & CTO review',
      'Pre-check syntax validation against DRA (Diameter Routing Agent)'
    ],
    mnoValue: 'Accelerates parameter staging from 5 days down to 12 minutes.',
  },
  {
    id: 'card-governed',
    tier: 'Tier 3 AI',
    title: 'Tier 3 Governed AI Execution',
    subtitle: 'Closed-Loop Switch Provisioning & Digital Twin Simulation',
    icon: Cpu,
    badgeColor: 'bg-[#1769AA]/10 text-[#1769AA] border-[#1769AA]/30 dark:bg-[#1769AA]/25 dark:text-[#A7D8F0] dark:border-[#1769AA]/50',
    summary: 'Orchestrates closed-loop switch updates with real-time KPI monitoring & single-click emergency rollback triggers.',
    detailedCapabilities: [
      'Digital Twin pre-deployment network simulation',
      'Stage-gated multi-role sign-off enforcement (CMO, CTO, Security)',
      'Real-time Diameter/SS7 signalling SLA monitoring post-provisioning',
      'Automated emergency rollback on packet loss detection',
      'Cryptographically sealed GSMA audit log generation'
    ],
    mnoValue: 'Guarantees 99.98% zero-defect network change execution.',
  },
  {
    id: 'card-global',
    tier: 'Tier 4 AI',
    title: 'Global Roaming Network AI',
    subtitle: 'Cross-Operator Alert Grid & Automated Revenue Protection',
    icon: Globe,
    badgeColor: 'bg-[#EFF8FC] text-[#1769AA] border-[#DCEAF2] dark:bg-[#111C2B] dark:text-[#A7D8F0] dark:border-[#1F334A]',
    summary: 'Inter-operator intelligence grid predicting global roaming outages & wholesale billing leaks across connected MNOs.',
    detailedCapabilities: [
      'Cross-partner alert propagation for international GT outages',
      'Automated TAP3.12 wholesale billing mismatch detection',
      'Predictive roaming traffic congestion forecasting',
      'International 5G Standalone mTLS certificate expiry tracking',
      'Executive KPI dashboard reporting'
    ],
    mnoValue: 'Protects up to $2.4M in annual wholesale roaming revenue leaks.',
  }
];

export const AIRoadmapView: React.FC = () => {
  const [selectedCard, setSelectedCard] = useState<RoadmapCard | null>(null);

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] border border-[#A7D8F0] dark:border-[#1F334A] flex items-center justify-center text-[#1769AA] dark:text-[#A7D8F0]">
              <Bot className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">Interactive AI & Automation Roadmap</h1>
            <HelpTooltip
              title="AI Roadmap"
              explanation="Generative AI roadmap detailing progression from Tier 1 AI Analyst down to Tier 3 Governed Closed-Loop Automation and Global Network Intelligence."
            />
          </div>
          <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] mt-1 ml-10.5">Click on any AI capability card to inspect detailed enterprise feature specifications.</p>
        </div>
      </div>

      {/* CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ROADMAP_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              onClick={() => setSelectedCard(card)}
              className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] hover:border-[#398FC2] dark:hover:border-[#398FC2] rounded-xl space-y-3.5 transition-all duration-200 cursor-pointer group shadow-sm hover:shadow-md relative"
            >
              <div className="flex items-center justify-between">
                <span className={`px-2.5 py-0.5 text-[11px] font-mono font-medium rounded-full border ${card.badgeColor}`}>
                  {card.tier}
                </span>
                <div className="w-8 h-8 rounded-lg bg-[#EFF8FC] dark:bg-[#172437] border border-[#DCEAF2] dark:border-[#1F334A] flex items-center justify-center text-[#1769AA] dark:text-[#A7D8F0] group-hover:scale-105 transition-transform">
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#142D43] dark:text-[#F0F6FA] group-hover:text-[#1769AA] dark:group-hover:text-[#A7D8F0] transition-colors">{card.title}</h3>
                <p className="text-xs text-[#1769AA] dark:text-[#398FC2] font-mono mt-0.5">{card.subtitle}</p>
              </div>

              <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] leading-relaxed font-normal">{card.summary}</p>

              <div className="pt-3 border-t border-[#DCEAF2] dark:border-[#1F334A] flex items-center justify-between text-xs">
                <span className="text-[#4A657A] dark:text-[#8EA4B8] font-normal">Business ROI: <span className="text-[#20A779] dark:text-[#20A779] font-medium">{card.mnoValue}</span></span>
                <span className="text-[#1769AA] dark:text-[#A7D8F0] font-medium flex items-center space-x-1 group-hover:translate-x-0.5 transition-transform">
                  <span>Details</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* MODAL DETAILED CAPABILITIES DRAWER */}
      {selectedCard && (
        <div className="fixed inset-0 bg-[#0B131E]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-2xl max-w-xl w-full p-6 shadow-2xl relative animate-in fade-in duration-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#DCEAF2] dark:border-[#1F334A]">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-lg bg-[#EFF8FC] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] border border-[#A7D8F0] dark:border-[#1F334A] flex items-center justify-center">
                  {React.createElement(selectedCard.icon, { className: 'w-4 h-4' })}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#142D43] dark:text-[#F0F6FA]">{selectedCard.title}</h3>
                  <p className="text-xs text-[#1769AA] dark:text-[#398FC2] font-mono">{selectedCard.subtitle}</p>
                </div>
              </div>
              <button onClick={() => setSelectedCard(null)} className="text-[#63798B] hover:text-[#142D43] dark:hover:text-[#F0F6FA] p-1.5 rounded-lg hover:bg-[#EFF8FC] dark:hover:bg-[#172437]">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <p className="text-[#4A657A] dark:text-[#8EA4B8] leading-relaxed font-normal">{selectedCard.summary}</p>

              <div className="p-4 bg-[#EFF8FC] dark:bg-[#172437] rounded-xl border border-[#DCEAF2] dark:border-[#1F334A] space-y-2.5">
                <div className="font-semibold text-[#142D43] dark:text-[#F0F6FA] font-mono text-[11px] tracking-wider uppercase">ENTERPRISE CAPABILITIES</div>
                <div className="space-y-2 text-[#4A657A] dark:text-[#8EA4B8] font-normal">
                  {selectedCard.detailedCapabilities.map((cap, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-[#20A779] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-[#E4F2F9] dark:bg-[#111C2B] border border-[#A7D8F0] dark:border-[#1F334A] rounded-xl text-[#142D43] dark:text-[#F0F6FA] text-xs">
                <span className="font-semibold text-[#1769AA] dark:text-[#398FC2]">MNO Value Proposition: </span>
                <span className="font-normal">{selectedCard.mnoValue}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#DCEAF2] dark:border-[#1F334A] flex justify-end">
              <button
                onClick={() => setSelectedCard(null)}
                className="px-4 py-2 bg-[#1769AA] hover:bg-[#13568c] text-white text-xs font-medium rounded-lg shadow-sm transition-colors"
              >
                Close Capability Spec
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
