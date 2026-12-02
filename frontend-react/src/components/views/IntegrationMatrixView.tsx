import React, { useState } from 'react';
import { CheckCircle2, Cpu } from 'lucide-react';
import { SystemIntegrationItem } from '../../types';
import { HelpTooltip } from '../common/HelpTooltip';

const MOCK_INTEGRATIONS: SystemIntegrationItem[] = [
  { systemName: 'Core Switch Routing (DRA / HLR / HSS)', type: 'Network', readSupport: true, writeSupport: true, vendorWriteSupport: true, notApplicable: false, protocol: 'NETCONF / RESTCONF', status: 'Active' },
  { systemName: 'Roaming Steering of Roaming (SoR)', type: 'Steering', readSupport: true, writeSupport: true, vendorWriteSupport: false, notApplicable: false, protocol: 'REST API / MAP', status: 'Active' },
  { systemName: 'Wholesale TAP3 / BEE Billing System', type: 'Billing', readSupport: true, writeSupport: true, vendorWriteSupport: false, notApplicable: false, protocol: 'SFTP / ASN.1', status: 'Configured' },
  { systemName: 'Digital Partner Portal & Self-Service', type: 'Digital', readSupport: true, writeSupport: true, vendorWriteSupport: true, notApplicable: false, protocol: 'GraphQL / OAuth2', status: 'Active' },
  { systemName: 'Wholesale SMS Gateway (WSMS)', type: 'WSMS', readSupport: true, writeSupport: false, vendorWriteSupport: false, notApplicable: false, protocol: 'SMPP v3.4', status: 'Configured' },
  { systemName: 'Third Party Vendor Provisioning Engine', type: 'Third Party Vendor', readSupport: true, writeSupport: false, vendorWriteSupport: true, notApplicable: false, protocol: 'SOAP / REST', status: 'Standby' },
  { systemName: 'GSMA RAEX OpData / IOT Server', type: 'RAEX', readSupport: true, writeSupport: true, vendorWriteSupport: false, notApplicable: false, protocol: 'XML / InfoExchange API', status: 'Active' },
  { systemName: 'SMTP Ingestion Mailbox Hook', type: 'SMTP', readSupport: true, writeSupport: false, vendorWriteSupport: false, notApplicable: false, protocol: 'IMAPS / OAuth2', status: 'Active' },
];

export const IntegrationMatrixView: React.FC = () => {
  const [integrations] = useState<SystemIntegrationItem[]>(MOCK_INTEGRATIONS);

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] border border-[#A7D8F0] dark:border-[#1F334A] text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-center font-semibold">
              <Cpu className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">Enterprise System Integration Matrix</h1>
            <HelpTooltip
              title="Integration Matrix"
              explanation="Interactive grid mapping read, write, and vendor write capabilities across Network Core, Steering of Roaming, Billing, WSMS, RAEX, and SMTP systems."
            />
          </div>
          <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] mt-1 ml-10.5">Multi-vendor system capabilities & protocol support breakdown.</p>
        </div>
      </div>

      {/* MATRIX TABLE */}
      <div className="bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#DCEAF2] dark:border-[#1F334A] text-[#63798B] dark:text-[#8EA4B8] font-mono text-[11px] bg-[#EFF8FC] dark:bg-[#172437]">
                <th className="py-3 px-4 font-medium">Target System</th>
                <th className="py-3 px-4 font-medium">Category</th>
                <th className="py-3 px-4 font-medium text-center">Read Support</th>
                <th className="py-3 px-4 font-medium text-center">Mobileum Write</th>
                <th className="py-3 px-4 font-medium text-center">Vendor Write</th>
                <th className="py-3 px-4 font-medium">Protocol</th>
                <th className="py-3 px-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCEAF2] dark:divide-[#1F334A] text-xs">
              {integrations.map((item, idx) => (
                <tr key={idx} className="hover:bg-[#EFF8FC]/50 dark:hover:bg-[#172437]/50 transition-colors">
                  <td className="py-3 px-4 font-medium text-[#142D43] dark:text-[#F0F6FA]">{item.systemName}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full bg-[#EFF8FC] dark:bg-[#172437] text-[#1769AA] dark:text-[#A7D8F0] border border-[#A7D8F0] dark:border-[#1F334A] text-[10px] font-mono">
                      {item.type}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    {item.readSupport ? (
                      <span className="inline-flex items-center text-[#20A779] font-medium"><CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Yes</span>
                    ) : (
                      <span className="text-[#63798B]">N/A</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {item.writeSupport ? (
                      <span className="inline-flex items-center text-[#1769AA] dark:text-[#A7D8F0] font-medium"><CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Supported</span>
                    ) : (
                      <span className="text-[#63798B]">N/A</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {item.vendorWriteSupport ? (
                      <span className="inline-flex items-center text-[#398FC2] font-medium"><CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Vendor Write</span>
                    ) : (
                      <span className="text-[#63798B]">N/A</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-[#4A657A] dark:text-[#8EA4B8] font-mono text-[11px]">{item.protocol}</td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#20A779]/10 text-[#20A779] border border-[#20A779]/30 text-[10px] font-medium">
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
