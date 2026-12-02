import React, { useState, useEffect } from 'react';
import { GitCompare, AlertTriangle, ShieldCheck, ArrowRight, Filter, Search, Code, Check, Globe, Folder, FileText, ChevronDown, ChevronRight } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { HelpTooltip } from '../common/HelpTooltip';
import { ParameterDelta } from '../../types';

const REGION_MAPPING: Record<string, string> = {
  'Saudi Arabia': 'Middle East',
  'Kuwait': 'Middle East',
  'Bahrain': 'Middle East',
  'Qatar': 'Middle East',
  'Oman': 'Middle East',
  'United Arab Emirates': 'Middle East',
  'Germany': 'Europe',
  'United Kingdom': 'Europe',
  'Netherlands': 'Europe',
  'France': 'Europe',
  'Switzerland': 'Europe',
  'United States': 'North America',
  'Canada': 'North America',
  'India': 'Asia Pacific',
  'Singapore': 'Asia Pacific',
  'Australia': 'Asia Pacific',
};

const getRegionForCountry = (country: string): string => {
  return REGION_MAPPING[country] || 'Global';
};

export const DifferenceChecker: React.FC = () => {
  const { deltas, documents, routingRules, setActiveTab, setFocusedApprovalDoc, setFocusedApprovalDiff, selectedDocId, setSelectedDocId } = useStore();
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedRole, setSelectedRole] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [expandedRegions, setExpandedRegions] = useState<Record<string, boolean>>({
    'Europe': true,
    'Middle East': true,
    'Asia Pacific': true,
    'North America': true,
    'Global': true,
  });

  const [expandedOperators, setExpandedOperators] = useState<Record<string, boolean>>({});

  // Derive category options from actual delta values (DB domain strings), not hardcoded UI labels
  const activeDocCategories = ['All', ...Array.from(new Set(
    deltas.filter(d => d.docId === activeDocId).map(d => d.category).filter(Boolean)
  )).sort()];
  const roles = ['All', ...Array.from(new Set(routingRules.map(r => r.role_title)))].filter(Boolean);

  // Group documents by Region -> Operator
  const groupedDocs: Record<string, Record<string, typeof documents>> = {};
  documents.forEach((doc) => {
    const region = getRegionForCountry(doc.country);
    const operator = doc.operatorName || 'Unknown Operator';
    if (!groupedDocs[region]) groupedDocs[region] = {};
    if (!groupedDocs[region][operator]) groupedDocs[region][operator] = [];
    groupedDocs[region][operator].push(doc);
  });

  const regionsList = Object.keys(groupedDocs).sort();

  // Set default active doc on mount or when selectedDocId changes
  useEffect(() => {
    if (selectedDocId) {
      setActiveDocId(selectedDocId);
    } else if (!activeDocId && documents.length > 0) {
      // Find the first document that has unresolved deltas if possible, or just the first doc
      const docWithDeltas = documents.find(doc => deltas.some(d => d.docId === doc.id && d.status !== 'Approved'));
      if (docWithDeltas) {
        setActiveDocId(docWithDeltas.id);
      } else {
        setActiveDocId(documents[0].id);
      }
    }
  }, [documents, deltas, selectedDocId, activeDocId]);

  const activeDoc = documents.find(d => d.id === activeDocId);
  const activeDocDeltas = activeDoc ? deltas.filter(d => d.docId === activeDocId) : [];

  const filteredDeltas = activeDocDeltas.filter((d) => {
    const matchesCategory = selectedCategory === 'All' || d.category === selectedCategory;
    const matchesSearch = d.parameterName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.oldValue.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.newValue.toLowerCase().includes(searchQuery.toLowerCase());
    const rule = routingRules.find(r => r.category === d.category);
    const deltaRole = rule ? rule.role_title : 'Admin';
    const matchesRole = selectedRole === 'All' || deltaRole === selectedRole;
    return matchesCategory && matchesSearch && matchesRole;
  });

  const toggleRegion = (region: string) => {
    setExpandedRegions((prev) => ({ ...prev, [region]: !prev[region] }));
  };

  const toggleOperator = (opKey: string) => {
    setExpandedOperators((prev) => ({ ...prev, [opKey]: !prev[opKey] }));
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] border border-[#A7D8F0] dark:border-[#1F334A] flex items-center justify-center text-[#1769AA] dark:text-[#A7D8F0]">
              <GitCompare className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">Smart Delta Difference Engine</h1>
            <HelpTooltip
              title="Difference Checker"
              explanation="Compares incoming GSMA IR.21 XML & RAEX OpData updates line-by-line against your active Master Repository baseline to prevent network outages and billing leaks."
              telecomContext="Automatically highlights MCC/MNC changes, SCCP Global Title rerouting, APN updates, and wholesale tariff rate modifications."
            />
          </div>
          <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] mt-1 ml-10.5">
            Side-by-side parameter discrepancy identification & risk scoring matrix.
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 bg-white hover:bg-[#EFF8FC] dark:bg-[#111C2B] dark:hover:bg-[#172437] border border-[#DCEAF2] dark:border-[#1F334A] text-[#142D43] dark:text-[#F0F6FA] rounded-lg font-medium transition-colors flex items-center space-x-1.5 print:hidden shadow-sm"
          >
            <FileText className="w-3.5 h-3.5 text-[#1769AA]" />
            <span>Export PDF</span>
          </button>
          <div className="px-3 py-1.5 bg-[#D9535D]/10 border border-[#D9535D]/30 text-[#D9535D] rounded-lg font-mono font-medium">
            {activeDocDeltas.filter((d) => d.status !== 'Approved').length} Unresolved in View
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-stretch">
        {/* Left Side: Regions / Operators / Documents tree */}
        <div className="w-full lg:w-80 shrink-0 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl p-4 space-y-4 shadow-sm self-start print:hidden">
          <h3 className="text-[11px] font-mono font-semibold text-[#63798B] dark:text-[#8EA4B8] uppercase tracking-wider px-2">Operator Ingestion Tree</h3>
          <div className="space-y-1.5 max-h-[600px] overflow-y-auto pr-1">
            {regionsList.map((region) => {
              const operators = groupedDocs[region];
              const operatorNames = Object.keys(operators).sort();
              const isRegionExpanded = !!expandedRegions[region];

              return (
                <div key={region} className="space-y-1">
                  <button
                    onClick={() => toggleRegion(region)}
                    className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-[#EFF8FC] dark:hover:bg-[#172437] text-left text-[#142D43] dark:text-[#F0F6FA] font-semibold text-xs transition-colors"
                  >
                    <div className="flex items-center space-x-2">
                      <Globe className="w-3.5 h-3.5 text-[#1769AA] dark:text-[#A7D8F0]" />
                      <span>{region}</span>
                    </div>
                    {isRegionExpanded ? <ChevronDown className="w-3.5 h-3.5 text-[#63798B]" /> : <ChevronRight className="w-3.5 h-3.5 text-[#63798B]" />}
                  </button>

                  {isRegionExpanded && (
                    <div className="pl-3.5 border-l border-[#DCEAF2] dark:border-[#1F334A] space-y-1.5 mt-1 ml-2">
                      {operatorNames.map((operator) => {
                        const docs = operators[operator];
                        const opKey = `${region}-${operator}`;
                        const isOpExpanded = expandedOperators[opKey] !== false;

                        return (
                          <div key={operator} className="space-y-1">
                            <button
                              onClick={() => toggleOperator(opKey)}
                              className="w-full flex items-center justify-between p-1.5 rounded-lg hover:bg-[#EFF8FC] dark:hover:bg-[#172437] text-left text-[#4A657A] dark:text-[#8EA4B8] font-medium text-xs transition-colors"
                            >
                              <div className="flex items-center space-x-1.5">
                                <Folder className="w-3.5 h-3.5 text-[#398FC2]" />
                                <span className="truncate max-w-[160px]">{operator}</span>
                              </div>
                              {isOpExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                            </button>

                            {isOpExpanded && (
                              <div className="pl-3 border-l border-[#DCEAF2] dark:border-[#1F334A] space-y-1 mt-0.5 ml-1.5">
                                {docs.map((doc) => {
                                  const isActive = activeDocId === doc.id;
                                  const hasUnresolved = deltas.some(d => d.docId === doc.id && d.status !== 'Approved');

                                  return (
                                    <button
                                      key={doc.id}
                                      onClick={() => {
                                        setActiveDocId(doc.id);
                                        setSelectedDocId(doc.id);
                                      }}
                                      className={`w-full flex items-center justify-between p-1.5 rounded-lg text-left text-[11px] font-mono transition-all ${isActive
                                          ? 'bg-[#EFF8FC] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] font-medium border border-[#A7D8F0] dark:border-[#1F334A]'
                                          : 'text-[#4A657A] dark:text-[#8EA4B8] hover:text-[#142D43] dark:hover:text-[#F0F6FA] hover:bg-[#EFF8FC]/50 dark:hover:bg-[#172437]/50'
                                        }`}
                                    >
                                      <div className="flex items-center space-x-1.5 truncate pr-2">
                                        <FileText className="w-3 h-3 shrink-0 text-[#63798B]" />
                                        <span className="truncate">{doc.title}</span>
                                      </div>
                                      {hasUnresolved && (
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#D9535D] shrink-0" title="Has pending changes" />
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Differences Panel */}
        <div className="flex-1 space-y-4">
          {activeDoc ? (
            <>
              {/* Active Document Details */}
              <div className="p-4 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl shadow-sm space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-sm text-[#142D43] dark:text-[#F0F6FA] flex items-center space-x-2">
                      <span>{activeDoc.operatorName}</span>
                      <span className="text-xs font-mono font-normal text-[#63798B]">({activeDoc.country})</span>
                    </h3>
                    <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] font-mono mt-0.5">{activeDoc.title} • {activeDoc.docType}</p>

                    {activeDocDeltas.length > 0 && activeDocDeltas[0].comparedVersion && (
                      <div className="mt-2 text-xs font-mono bg-[#EFF8FC] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] px-3 py-1.5 rounded-lg inline-block border border-[#DCEAF2] dark:border-[#1F334A]">
                        <span className="font-semibold">Comparing:</span> {activeDocDeltas[0].comparedVersion.current} <span className="opacity-75">({activeDocDeltas[0].comparedVersion.current_filename})</span>
                        <span className="mx-2 text-[#398FC2]">vs</span>
                        {activeDocDeltas[0].comparedVersion.against} <span className="opacity-75">({activeDocDeltas[0].comparedVersion.against_filename})</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-xs font-mono">
                    <div>
                      MCC/MNC: <span className="font-semibold text-[#1769AA] dark:text-[#A7D8F0]">{activeDoc.mccMnc}</span>
                    </div>
                    <div>
                      Version: <span className="font-semibold text-[#142D43] dark:text-[#F0F6FA]">{activeDoc.version}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Filter & Search Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl shadow-sm print:hidden">
                <div className="flex items-center space-x-2.5 w-full sm:w-auto">
                  <div className="flex items-center space-x-1.5 bg-[#EFF8FC] dark:bg-[#172437] px-2.5 py-1.5 rounded-lg border border-[#DCEAF2] dark:border-[#1F334A]">
                    <Filter className="w-3.5 h-3.5 text-[#63798B]" />
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="bg-transparent text-[11px] font-medium text-[#142D43] dark:text-[#F0F6FA] focus:outline-none cursor-pointer"
                    >
                      {activeDocCategories.map((cat) => (
                        <option key={cat} value={cat} className="bg-white dark:bg-[#111C2B]">{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center space-x-1.5 bg-[#EFF8FC] dark:bg-[#172437] px-2.5 py-1.5 rounded-lg border border-[#DCEAF2] dark:border-[#1F334A]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#20A779]" />
                    <select
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="bg-transparent text-[11px] font-medium text-[#142D43] dark:text-[#F0F6FA] focus:outline-none cursor-pointer"
                    >
                      {roles.map((role: string) => (
                        <option key={role} value={role} className="bg-white dark:bg-[#111C2B]">{role}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="relative w-full sm:w-64 shrink-0">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#63798B]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search parameters..."
                    className="w-full pl-8.5 pr-3 py-1.5 bg-[#EFF8FC] dark:bg-[#172437] border border-[#DCEAF2] dark:border-[#1F334A] rounded-lg text-xs text-[#142D43] dark:text-[#F0F6FA] focus:outline-none focus:border-[#1769AA] transition-colors"
                  />
                </div>
              </div>

              {/* Diffs List */}
              <div className="space-y-4">
                {filteredDeltas.length === 0 ? (
                  <div className="p-12 text-center bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl text-[#63798B] text-xs font-mono">
                    No discrepancies detected in this view.
                  </div>
                ) : (
                  filteredDeltas.map((delta) => {
                    const isResolved = delta.status === 'Approved';

                    return (
                      <div
                        key={delta.id}
                        className={`p-5 bg-white dark:bg-[#111C2B] border rounded-xl transition-all shadow-sm space-y-4 ${isResolved
                            ? 'border-[#DCEAF2] dark:border-[#1F334A] opacity-75'
                            : 'border-[#DCEAF2] dark:border-[#1F334A] hover:border-[#398FC2]'
                          }`}
                      >
                        {/* Card Header */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#DCEAF2] dark:border-[#1F334A]">
                          <div className="flex items-center space-x-2.5">
                            <span className="px-2.5 py-0.5 text-[10px] font-mono rounded-full bg-[#EFF8FC] text-[#1769AA] border border-[#A7D8F0] dark:bg-[#172437] dark:text-[#A7D8F0] dark:border-[#1F334A] font-medium">
                              {delta.category}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 text-[10px] font-medium rounded-full border ${delta.impactLevel === 'Critical'
                                  ? 'bg-[#D9535D]/10 text-[#D9535D] border-[#D9535D]/30'
                                  : 'bg-[#E8A33B]/10 text-[#E8A33B] border-[#E8A33B]/30'
                                }`}
                            >
                              {delta.impactLevel} Risk Impact
                            </span>
                          </div>

                          <div className="flex items-center space-x-2 print:hidden">
                            {isResolved ? (
                              <span className="inline-flex items-center px-3 py-1 bg-[#20A779]/10 text-[#20A779] border border-[#20A779]/30 rounded-lg text-xs font-medium">
                                <Check className="w-3.5 h-3.5 mr-1" /> Resolved & Cleared
                              </span>
                            ) : (
                              <button
                                onClick={() => {
                                  // Issue 2 fix: pass both docId and diffId so ApprovalWorkflow
                                  // can match the exact chain even when a document has multiple diffs.
                                  setFocusedApprovalDoc(delta.docId);
                                  setFocusedApprovalDiff((delta as any).diffId || null);
                                  setActiveTab('approval-workflow');
                                }}
                                className="px-3.5 py-1.5 bg-[#1769AA] hover:bg-[#13568c] text-white text-xs font-medium rounded-lg shadow-sm transition-colors flex items-center space-x-1.5"
                              >
                                <ArrowRight className="w-3.5 h-3.5" />
                                <span>Review in Approval Workflow</span>
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Parameter Details */}
                        <div>
                          <h4 className="text-xs font-medium text-[#142D43] dark:text-[#F0F6FA]">
                            Parameter: <span className="text-[#1769AA] dark:text-[#A7D8F0] font-mono font-semibold">{delta.parameterName}</span>
                          </h4>
                          <div className="flex flex-wrap gap-1.5 mt-1.5">
                            {delta.affectedServices.map((srv, idx) => (
                              <span key={idx} className="px-2 py-0.5 bg-[#EFF8FC] dark:bg-[#172437] text-[#4A657A] dark:text-[#8EA4B8] text-[10px] font-mono rounded-md border border-[#DCEAF2] dark:border-[#1F334A]">
                                {srv}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Visual Diffs */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                          {/* Old Baseline */}
                          <div className="p-3.5 bg-[#D9535D]/5 dark:bg-[#172437] border border-[#D9535D]/25 dark:border-[#D9535D]/30 rounded-xl space-y-2">
                            <div className="flex items-center justify-between text-[11px] font-semibold text-[#D9535D] border-b border-[#D9535D]/20 pb-1.5">
                              <span>MASTER REPOSITORY BASELINE</span>
                              <span className="font-mono text-[10px] text-[#63798B]">CURRENT ACTIVE</span>
                            </div>
                            <div className="font-mono text-xs text-[#142D43] dark:text-[#F0F6FA] bg-white dark:bg-[#111C2B] p-2.5 rounded-lg border border-[#D9535D]/20 overflow-x-auto whitespace-pre-wrap font-normal">
                              {delta.oldValue}
                            </div>
                          </div>

                          {/* New Incoming */}
                          <div className="p-3.5 bg-[#20A779]/5 dark:bg-[#172437] border border-[#20A779]/25 dark:border-[#20A779]/30 rounded-xl space-y-2">
                            <div className="flex items-center justify-between text-[11px] font-semibold text-[#20A779] border-b border-[#20A779]/20 pb-1.5">
                              <span>INCOMING CONFIG UPDATE</span>
                              <span className="font-mono text-[10px] text-[#63798B]">PROPOSED NEW</span>
                            </div>
                            <div className="font-mono text-xs text-[#142D43] dark:text-[#F0F6FA] bg-white dark:bg-[#111C2B] p-2.5 rounded-lg border border-[#20A779]/20 overflow-x-auto whitespace-pre-wrap font-normal">
                              {delta.newValue}
                            </div>
                          </div>
                        </div>

                        {/* AI Business Impact */}
                        {delta.aiAnalysis && (
                          <div className="p-3.5 bg-[#EFF8FC] dark:bg-[#172437] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl text-xs space-y-2">
                            <div className="flex items-center space-x-2 text-[#1769AA] dark:text-[#A7D8F0] font-semibold font-mono text-[11px]">
                              <ShieldCheck className="w-4 h-4 text-[#20A779]" />
                              <span>AI ANOMALY ASSESSMENT & CO-PILOT ANALYSIS</span>
                            </div>
                            <div className="text-[#4A657A] dark:text-[#8EA4B8] leading-relaxed">
                              <span className="font-semibold text-[#142D43] dark:text-[#F0F6FA]">Risk Impact Summary:</span> {delta.aiAnalysis.summary}
                            </div>
                            <div className="text-[#4A657A] dark:text-[#8EA4B8] leading-relaxed">
                              <span className="font-semibold text-[#142D43] dark:text-[#F0F6FA]">Wholesale Revenue Impact:</span> {delta.aiAnalysis.businessImpact}
                            </div>
                            <div className="text-[10px] font-mono text-[#63798B] dark:text-[#8EA4B8] bg-white dark:bg-[#111C2B] px-2.5 py-1.5 rounded-lg border border-[#DCEAF2] dark:border-[#1F334A]">
                              <span className="font-semibold text-[#142D43] dark:text-[#F0F6FA]">Rollback Recommendation:</span> {delta.aiAnalysis.rollbackRecommendation}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </>
          ) : (
            <div className="p-16 text-center bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl text-[#63798B] text-xs font-mono">
              Please select a document from the Operator Ingestion Tree to view parameter discrepancies.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
