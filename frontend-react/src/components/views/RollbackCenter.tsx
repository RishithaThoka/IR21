import React, { useState, useEffect, useRef } from 'react';
import { RotateCcw, AlertTriangle, ShieldCheck, Globe, Folder, ChevronDown, ChevronRight } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { HelpTooltip } from '../common/HelpTooltip';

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

export const RollbackCenter: React.FC = () => {
  const { rollbackQueue, executeRollback, documents, focusedRollbackOperator, setFocusedRollbackOperator } = useStore();
  const [activeOperator, setActiveOperator] = useState<string | null>(null);
  const operatorBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [executingId, setExecutingId] = useState<string | null>(null);
  const [rollbackError, setRollbackError] = useState<string | null>(null);

  const handleRollback = async (snapId: string) => {
    setExecutingId(snapId);
    setRollbackError(null);
    try {
      await executeRollback(snapId);
    } catch (err: any) {
      setRollbackError(err?.message || 'Rollback failed — check server logs.');
    } finally {
      setExecutingId(null);
    }
  };

  const [expandedRegions, setExpandedRegions] = useState<Record<string, boolean>>({
    'Europe': true,
    'Middle East': true,
    'Asia Pacific': true,
    'North America': true,
    'Global': true,
  });

  // Map each snapshot to its region
  const snapshotsWithRegion = rollbackQueue.map(snap => {
    const doc = documents.find(d => d.operatorName === snap.operator);
    const country = doc ? doc.country : 'Global';
    const region = getRegionForCountry(country);
    return { ...snap, region };
  });

  // Group by Region -> Operator
  const groupedTree: Record<string, Record<string, typeof snapshotsWithRegion>> = {};
  snapshotsWithRegion.forEach(snap => {
    const region = snap.region;
    const operator = snap.operator || 'Unknown Operator';
    if (!groupedTree[region]) groupedTree[region] = {};
    if (!groupedTree[region][operator]) groupedTree[region][operator] = [];
    groupedTree[region][operator].push(snap);
  });

  const regionsList = Object.keys(groupedTree).sort();

  // Set default active operator
  useEffect(() => {
    if (!activeOperator && rollbackQueue.length > 0) {
      setActiveOperator(rollbackQueue[0].operator);
    }
  }, [rollbackQueue, activeOperator]);

  // Auto-select focused operator from DocumentViewer link
  useEffect(() => {
    if (!focusedRollbackOperator) return;
    setActiveOperator(focusedRollbackOperator);
    // Expand the region containing that operator
    const snap = snapshotsWithRegion.find(s => s.operator === focusedRollbackOperator);
    if (snap) setExpandedRegions(prev => ({ ...prev, [snap.region]: true }));
    // Scroll button into view
    const t1 = setTimeout(() => {
      if (operatorBtnRefs.current[focusedRollbackOperator]) {
        operatorBtnRefs.current[focusedRollbackOperator]!.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
    const t2 = setTimeout(() => setFocusedRollbackOperator(null), 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [focusedRollbackOperator]);

  const activeSnapshots = activeOperator
    ? rollbackQueue.filter(snap => snap.operator === activeOperator)
    : [];

  const toggleRegion = (region: string) => {
    setExpandedRegions((prev) => ({ ...prev, [region]: !prev[region] }));
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] border border-[#A7D8F0] dark:border-[#1F334A] text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-center font-semibold">
              <RotateCcw className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">Automated Rollback Engine</h1>
            <HelpTooltip
              title="Rollback Center"
              explanation="1-click emergency snapshot restoration engine allowing operators to safely revert misconfigured GT, APN, or SEPP parameters within 30 seconds."
            />
          </div>
          <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] mt-1 ml-10.5">1-click baseline snapshot restoration & emergency outage recovery.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-stretch">
        {/* Left Side: Tree Selector */}
        <div className="w-full lg:w-80 shrink-0 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl p-4 space-y-4 shadow-sm self-start">
          <h3 className="text-[11px] font-mono font-semibold text-[#63798B] dark:text-[#8EA4B8] uppercase tracking-wider px-2">Operator Directory</h3>
          <div className="space-y-1.5 max-h-[600px] overflow-y-auto pr-1">
            {regionsList.length === 0 ? (
              <div className="p-4 text-center text-[#63798B] text-xs font-mono">No operators found.</div>
            ) : (
              regionsList.map((region) => {
                const operators = groupedTree[region];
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
                      <div className="pl-3.5 border-l border-[#DCEAF2] dark:border-[#1F334A] space-y-1 mt-1 ml-2">
                        {operatorNames.map((operator) => {
                          const isActive = activeOperator === operator;
                          const isFocused = focusedRollbackOperator === operator;

                          return (
                            <button
                              key={operator}
                              ref={el => { operatorBtnRefs.current[operator] = el; }}
                              onClick={() => setActiveOperator(operator)}
                              className={`w-full flex items-center space-x-2 p-1.5 rounded-lg text-left text-xs font-medium transition-all ${isFocused
                                  ? 'bg-[#E8A33B]/10 text-[#E8A33B] border border-[#E8A33B]/40 ring-1 ring-[#E8A33B]/30'
                                  : isActive
                                    ? 'bg-[#EFF8FC] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] border border-[#A7D8F0] dark:border-[#1F334A]'
                                    : 'text-[#4A657A] dark:text-[#8EA4B8] hover:text-[#142D43] dark:hover:text-[#F0F6FA] hover:bg-[#EFF8FC]/50 dark:hover:bg-[#172437]/50'
                                }`}
                            >
                              <Folder className={`w-3.5 h-3.5 ${isFocused ? 'text-[#E8A33B]' : isActive ? 'text-[#1769AA]' : 'text-[#63798B]'}`} />
                              <span className="truncate">{operator}</span>
                              {isFocused && <span className="ml-auto text-[10px] font-semibold text-[#E8A33B]">←</span>}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side: Rollback Cards */}
        <div className="flex-1 space-y-4">
          {activeOperator ? (
            <div className="space-y-4">
              <div className="p-4 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl shadow-sm flex items-center justify-between">
                <h3 className="font-semibold text-sm text-[#142D43] dark:text-[#F0F6FA] flex items-center space-x-2">
                  <RotateCcw className="w-4 h-4 text-[#1769AA] dark:text-[#A7D8F0]" />
                  <span>Restore Snapshots for {activeOperator}</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {activeSnapshots.map((snap) => (
                  <div key={snap.id} className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-3.5 shadow-sm hover:border-[#398FC2] transition-all">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-[#142D43] dark:text-[#F0F6FA]">{snap.operator}</span>
                      <div className="flex items-center space-x-2">
                        <span className="px-2.5 py-0.5 text-[10px] font-mono font-medium rounded-full bg-[#EFF8FC] text-[#1769AA] border border-[#A7D8F0] dark:bg-[#172437] dark:text-[#A7D8F0] dark:border-[#1F334A]">
                          {snap.versionNumber}
                        </span>
                        {snap.status && (
                          <span className={`px-2 py-0.5 text-[10px] font-mono font-medium rounded-full border ${snap.status === 'Active Baseline'
                              ? 'bg-[#20A779]/10 text-[#20A779] border-[#20A779]/30'
                              : 'bg-[#EFF8FC] text-[#63798B] border-[#DCEAF2] dark:bg-[#172437] dark:text-[#8EA4B8] dark:border-[#1F334A]'
                            }`}>
                            {snap.status}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] font-normal leading-relaxed">{snap.comment}</p>

                    <div className="p-3 bg-[#EFF8FC] dark:bg-[#172437] rounded-lg border border-[#DCEAF2] dark:border-[#1F334A] text-xs font-mono text-[#4A657A] dark:text-[#8EA4B8] space-y-1">
                      <div>Active Config: <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">{snap.activeConfiguration}</span></div>
                      <div>Rollback Risk: <span className="text-[#20A779] font-medium">{snap.rollbackRisk}</span></div>
                    </div>

                    {rollbackError && executingId === null && (
                      <div className="mt-1 p-2.5 bg-[#D9535D]/10 border border-[#D9535D]/30 rounded-lg text-xs font-mono text-[#D9535D]">
                        ⚠ {rollbackError}
                      </div>
                    )}
                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() => handleRollback(snap.id)}
                        disabled={executingId === snap.id}
                        className="px-3.5 py-2 bg-[#1769AA] hover:bg-[#13568c] disabled:opacity-60 text-white text-xs font-medium rounded-lg shadow-sm transition-all flex items-center space-x-1.5"
                      >
                        <RotateCcw className={`w-3.5 h-3.5 ${executingId === snap.id ? 'animate-spin' : ''}`} />
                        <span>{executingId === snap.id ? 'Executing…' : 'Execute Emergency Rollback'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-16 text-center bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl text-[#63798B] text-xs font-mono">
              Please select an operator from the left to view active rollback restore options.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
