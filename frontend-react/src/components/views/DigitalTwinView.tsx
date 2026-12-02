import React, { useState } from 'react';
import { Cpu, ShieldCheck } from 'lucide-react';
import { HelpTooltip } from '../common/HelpTooltip';

export const DigitalTwinView: React.FC = () => {
  const [simulationActive, setSimulationActive] = useState(true);
  const [reconciliationState, setReconciliationState] = useState<'Synced (Success)' | 'Mismatch Detected' | 'Rollback Triggered'>('Synced (Success)');

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] border border-[#A7D8F0] dark:border-[#1F334A] text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-center font-semibold">
              <Cpu className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">Digital Twin & Simulation Dry-Run Sandbox</h1>
            <HelpTooltip
              title="Digital Twin Sandbox"
              explanation="Simulates core network switch parameter updates in a sandboxed Digital Twin environment before touching production DRA switches."
            />
          </div>
          <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] mt-1 ml-10.5">Preview changes before deployment & verify signalling reconciliation.</p>
        </div>

        {/* Simulation Mode Toggle */}
        <div className="flex items-center space-x-3 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] px-3.5 py-2 rounded-xl text-xs shadow-sm">
          <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">Simulation Mode (Dry Run):</span>
          <button
            onClick={() => setSimulationActive(!simulationActive)}
            className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${simulationActive ? 'bg-[#1769AA]' : 'bg-[#DCEAF2] dark:bg-[#1F334A]'
              }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white transition-transform ${simulationActive ? 'translate-x-5' : 'translate-x-0'
                }`}
            />
          </button>
        </div>
      </div>

      {/* DIGITAL TWIN BEFORE VS AFTER COMPARISON */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* BEFORE DEPLOYMENT */}
        <div className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-3.5 shadow-sm">
          <div className="flex items-center justify-between pb-2 border-b border-[#DCEAF2] dark:border-[#1F334A] text-[#D9535D] font-medium text-xs">
            <span>PRODUCTION STATE (BEFORE DEPLOYMENT)</span>
            <span className="font-mono text-[10px] text-[#63798B]">LIVE ROUTING SWITCH</span>
          </div>

          <div className="p-4 bg-[#EFF8FC] dark:bg-[#172437] rounded-lg border border-[#DCEAF2] dark:border-[#1F334A] font-mono text-xs text-[#4A657A] dark:text-[#8EA4B8] leading-relaxed space-y-1.5 font-normal">
            <div>GlobalTitle: <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">447782000100</span></div>
            <div>SCCPTranslator: <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">447782000100</span></div>
            <div>SEPP_Endpoint_IP: <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">195.219.124.10</span></div>
            <div>IMS_APN: <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">ims.mnc015.mcc234.gprs</span></div>
            <div>Encryption: <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">AES-128-CBC</span></div>
          </div>
        </div>

        {/* AFTER DEPLOYMENT (DIGITAL TWIN SIMULATION) */}
        <div className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-3.5 shadow-sm">
          <div className="flex items-center justify-between pb-2 border-b border-[#DCEAF2] dark:border-[#1F334A] text-[#20A779] font-medium text-xs">
            <span>DIGITAL TWIN SIMULATION (AFTER PROPOSED WRITE)</span>
            <span className="font-mono text-[10px] text-[#1769AA] dark:text-[#A7D8F0] font-medium">SIMULATED OK</span>
          </div>

          <div className="p-4 bg-[#EFF8FC] dark:bg-[#172437] rounded-lg border border-[#DCEAF2] dark:border-[#1F334A] font-mono text-xs text-[#4A657A] dark:text-[#8EA4B8] leading-relaxed space-y-1.5 font-normal">
            <div>GlobalTitle: <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">447782000100</span></div>
            <div>SCCPTranslator: <span className="text-[#20A779] font-medium">447782000199 (~ MODIFIED)</span></div>
            <div>SEPP_Endpoint_IP: <span className="text-[#20A779] font-medium">195.219.124.88 (~ MODIFIED)</span></div>
            <div>IMS_APN: <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">ims.mnc015.mcc234.gprs</span></div>
            <div>Encryption: <span className="text-[#20A779] font-medium">AES-256-GCM (+ UPGRADED)</span></div>
          </div>
        </div>
      </div>

      {/* RECONCILIATION TEST ENGINE */}
      <div className="p-5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[#142D43] dark:text-[#F0F6FA] flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[#1769AA] dark:text-[#A7D8F0]" />
            <span>Reconciliation Verification & Signalling Monitor</span>
          </h3>

          <div className="flex space-x-2">
            <button
              onClick={() => setReconciliationState('Synced (Success)')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${reconciliationState === 'Synced (Success)'
                  ? 'bg-[#20A779] text-white shadow-sm'
                  : 'bg-[#EFF8FC] dark:bg-[#172437] text-[#4A657A] dark:text-[#8EA4B8] border border-[#DCEAF2] dark:border-[#1F334A]'
                }`}
            >
              Verify Success
            </button>
            <button
              onClick={() => setReconciliationState('Mismatch Detected')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${reconciliationState === 'Mismatch Detected'
                  ? 'bg-[#E8A33B] text-white shadow-sm'
                  : 'bg-[#EFF8FC] dark:bg-[#172437] text-[#4A657A] dark:text-[#8EA4B8] border border-[#DCEAF2] dark:border-[#1F334A]'
                }`}
            >
              Simulate Mismatch
            </button>
          </div>
        </div>

        <div className="p-3.5 bg-[#EFF8FC] dark:bg-[#172437] rounded-lg border border-[#DCEAF2] dark:border-[#1F334A] flex items-center justify-between text-xs font-mono">
          <div>RECONCILIATION RESULT: <span className="text-[#20A779] font-semibold">{reconciliationState}</span></div>
          <div className="text-[#4A657A] dark:text-[#8EA4B8]">Diameter SLA: <span className="text-[#1769AA] dark:text-[#A7D8F0] font-medium">99.99%</span></div>
        </div>
      </div>
    </div>
  );
};
