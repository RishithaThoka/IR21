import React, { useState, useEffect } from 'react';
import { GitBranch, GitCommit, RotateCcw, Globe, Folder, ChevronDown, ChevronRight, FileText } from 'lucide-react';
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

export const VersionControlView: React.FC = () => {
  const { rollbackQueue, executeRollback, setActiveTab, documents } = useStore();
  const [activeOperator, setActiveOperator] = useState<string | null>(null);

  const [expandedRegions, setExpandedRegions] = useState<Record<string, boolean>>({
    'Europe': true,
    'Middle East': true,
    'Asia Pacific': true,
    'North America': true,
    'Global': true,
  });

  // Map each snapshot in the queue to its Region & Operator
  const snapshotsWithRegion = rollbackQueue.map(snap => {
    const doc = documents.find(d => d.operatorName === snap.operator);
    const country = doc ? doc.country : 'Global';
    const region = getRegionForCountry(country);
    return { ...snap, region, country };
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

  // Set default active operator on load
  useEffect(() => {
    if (!activeOperator && rollbackQueue.length > 0) {
      setActiveOperator(rollbackQueue[0].operator);
    }
  }, [rollbackQueue, activeOperator]);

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
              <GitBranch className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">Enterprise Version Control Tree</h1>
            <HelpTooltip
              title="Version Control"
              explanation="Git-like version history tree maintaining historical configuration snapshots with commit logs, author timestamps, compare diffs, and rollback triggers."
            />
          </div>
          <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] mt-1 ml-10.5">Git-like baseline configuration commit timeline.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-stretch">
        {/* Left Side: Tree Navigation */}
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

                          return (
                            <button
                              key={operator}
                              onClick={() => setActiveOperator(operator)}
                              className={`w-full flex items-center space-x-2 p-1.5 rounded-lg text-left text-xs font-medium transition-all ${
                                isActive
                                  ? 'bg-[#EFF8FC] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] border border-[#A7D8F0] dark:border-[#1F334A]'
                                  : 'text-[#4A657A] dark:text-[#8EA4B8] hover:text-[#142D43] dark:hover:text-[#F0F6FA] hover:bg-[#EFF8FC]/50 dark:hover:bg-[#172437]/50'
                              }`}
                            >
                              <Folder className={`w-3.5 h-3.5 ${isActive ? 'text-[#1769AA] dark:text-[#A7D8F0]' : 'text-[#63798B]'}`} />
                              <span className="truncate">{operator}</span>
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

        {/* Right Side: Tree Log Timeline */}
        <div className="flex-1 space-y-4">
          {activeOperator ? (
            <div className="bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl p-6 space-y-6 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-[#DCEAF2] dark:border-[#1F334A]">
                <h3 className="font-semibold text-sm text-[#142D43] dark:text-[#F0F6FA] flex items-center space-x-2">
                  <Folder className="w-4 h-4 text-[#1769AA] dark:text-[#A7D8F0]" />
                  <span>Version Timeline for {activeOperator}</span>
                </h3>
                <span className="px-2.5 py-0.5 text-[10px] font-mono font-medium rounded-full bg-[#EFF8FC] dark:bg-[#172437] border border-[#DCEAF2] dark:border-[#1F334A] text-[#1769AA] dark:text-[#A7D8F0]">
                  {activeSnapshots.length} Snapshots
                </span>
              </div>

              <div className="relative border-l-2 border-[#DCEAF2] dark:border-[#1F334A] ml-4 pl-6 space-y-6 mt-4">
                {activeSnapshots.map((item) => (
                  <div key={item.id} className="relative space-y-2 group">
                    <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-[#1769AA] border-2 border-white dark:border-[#111C2B] shadow-sm" />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="font-semibold text-xs text-[#142D43] dark:text-[#F0F6FA]">{item.operator}</span>
                        <span className="px-2.5 py-0.5 text-[10px] font-mono font-medium rounded-full bg-[#EFF8FC] text-[#1769AA] border border-[#A7D8F0] dark:bg-[#172437] dark:text-[#A7D8F0] dark:border-[#1F334A]">
                          {item.versionNumber}
                        </span>
                        {item.status && (
                          <span className={`px-2 py-0.5 text-[10px] font-mono font-medium rounded-full border ${
                            item.status === 'Active Baseline'
                              ? 'bg-[#20A779]/10 text-[#20A779] border-[#20A779]/30'
                              : 'bg-[#EFF8FC] text-[#63798B] border-[#DCEAF2] dark:bg-[#172437] dark:text-[#8EA4B8] dark:border-[#1F334A]'
                          }`}>
                            {item.status}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-mono text-[#63798B]">{item.timestamp}</span>
                    </div>

                    <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] flex items-center space-x-1.5 font-normal">
                      <GitCommit className="w-3.5 h-3.5 text-[#63798B] shrink-0" />
                      <span>{item.comment}</span>
                    </p>

                    <div className="p-3 bg-[#EFF8FC] dark:bg-[#172437] rounded-lg border border-[#DCEAF2] dark:border-[#1F334A] text-xs font-mono text-[#4A657A] dark:text-[#8EA4B8] flex items-center justify-between">
                      <div>Author: <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">{item.author}</span></div>
                      <div className="flex space-x-4">
                        <button
                          onClick={() => setActiveTab('difference-checker')}
                          className="text-[#1769AA] dark:text-[#A7D8F0] hover:underline font-medium text-xs"
                        >
                          Compare Baseline Diff
                        </button>
                        <button
                          onClick={() => executeRollback(item.id)}
                          className="text-[#E8A33B] hover:underline font-medium flex items-center text-xs"
                        >
                          <RotateCcw className="w-3 h-3 mr-1" /> Restore Snapshot
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-16 text-center bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl text-[#63798B] text-xs font-mono">
              Please select an operator from the left to view version history timeline.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
