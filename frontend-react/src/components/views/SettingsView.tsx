import React, { useState, useEffect } from 'react';
import { Settings, Shield, Bell, Moon, Sun, Mail, RefreshCw, Trash2, CheckCircle, HelpCircle, Activity } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { HelpTooltip } from '../common/HelpTooltip';

export const SettingsView: React.FC = () => {
  const { 
    darkMode, 
    toggleDarkMode, 
    helpMode, 
    toggleHelpMode,
    routingRules,
    saveRoutingRule,
    triggerHeartbeatScan,
    resetAllData,
    smtpStatus,
    heartbeatStatus,
    fetchRoutingRules,
    fetchSmtpStatus,
    fetchHeartbeatStatus
  } = useStore();

  const [editedRules, setEditedRules] = useState<Record<string, { role_title: string; approver_name: string; approver_email: string; step_order: number }>>({});
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    fetchRoutingRules();
    fetchSmtpStatus();
    fetchHeartbeatStatus();
  }, []);

  const handleFieldChange = (category: string, field: string, value: any) => {
    const original = routingRules.find(r => r.category === category);
    if (!original) return;
    const current = editedRules[category] || { 
      role_title: original.role_title, 
      approver_name: original.approver_name, 
      approver_email: original.approver_email,
      step_order: original.step_order 
    };
    setEditedRules({
      ...editedRules,
      [category]: {
        ...current,
        [field]: value
      }
    });
  };

  const handleSave = async (category: string) => {
    const updates = editedRules[category];
    if (!updates) {
      alert('No updates to save for this category.');
      return;
    }
    try {
      await saveRoutingRule(category, updates);
      alert(`Routing rules for category "${category}" updated!`);
    } catch (e: any) {
      alert(e.message || 'Failed to update rules');
    }
  };

  const handleSyncNow = async () => {
    setSyncing(true);
    try {
      await triggerHeartbeatScan();
      alert('Background sync scan triggered successfully!');
    } catch (e: any) {
      alert(e.message || 'Sync failed');
    } finally {
      setSyncing(false);
    }
  };

  const handleResetData = async () => {
    if (confirm('🚨 WARNING: This will permanently delete ALL operators, documents, baselines, and approval logs. This action CANNOT be undone. Are you sure you want to proceed?')) {
      try {
        await resetAllData();
        alert('All database tables successfully wiped.');
      } catch (e: any) {
        alert(e.message || 'Failed to reset database');
      }
    }
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] border border-[#A7D8F0] dark:border-[#1F334A] text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-center font-semibold">
              <Settings className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">Platform Configuration & Governance Settings</h1>
            <HelpTooltip
              title="Settings"
              explanation="Manage platform theme, approval routing rules, SMTP email triggers, manual synchronization, and system resets."
            />
          </div>
          <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] mt-1 ml-10.5">Platform preferences & GSMA API endpoints.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left Column: UI Settings & Systems */}
        <div className="lg:col-span-1 space-y-5">
          {/* General Preference Card */}
          <div className="bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl p-5 space-y-5 shadow-sm">
            <h3 className="text-[11px] font-mono font-semibold text-[#1769AA] dark:text-[#A7D8F0] uppercase tracking-wider">UI & Preference Settings</h3>
            
            {/* Appearance Settings */}
            <div className="flex items-center justify-between pb-3 border-b border-[#DCEAF2] dark:border-[#1F334A]">
              <div>
                <h4 className="text-xs font-semibold text-[#142D43] dark:text-[#F0F6FA]">Dark Mode</h4>
                <p className="text-[11px] text-[#63798B] dark:text-[#8EA4B8]">Toggle dark theme</p>
              </div>
              <button
                onClick={toggleDarkMode}
                className="p-2 bg-[#EFF8FC] dark:bg-[#172437] hover:bg-[#E4F2F9] dark:hover:bg-[#1F334A] border border-[#DCEAF2] dark:border-[#1F334A] rounded-lg text-xs transition-colors"
              >
                {darkMode ? <Sun className="w-4 h-4 text-[#E8A33B]" /> : <Moon className="w-4 h-4 text-[#63798B]" />}
              </button>
            </div>

            {/* Help Mode Settings */}
            <div className="flex items-center justify-between pb-3 border-b border-[#DCEAF2] dark:border-[#1F334A]">
              <div>
                <h4 className="text-xs font-semibold text-[#142D43] dark:text-[#F0F6FA]">Help Context</h4>
                <p className="text-[11px] text-[#63798B] dark:text-[#8EA4B8]">Explanatory tooltips</p>
              </div>
              <button
                onClick={toggleHelpMode}
                className={`px-3 py-1 rounded-lg text-[10px] font-medium border transition-colors ${
                  helpMode ? 'bg-[#EFF8FC] text-[#1769AA] border-[#A7D8F0] dark:bg-[#172437] dark:text-[#A7D8F0] dark:border-[#1F334A]' : 'bg-white dark:bg-[#172437] text-[#63798B] border-[#DCEAF2] dark:border-[#1F334A]'
                }`}
              >
                {helpMode ? 'Active' : 'Disabled'}
              </button>
            </div>

            {/* SMTP Config Status */}
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-semibold text-[#142D43] dark:text-[#F0F6FA]">Email Server (SMTP)</h4>
                <p className="text-[11px] text-[#63798B] dark:text-[#8EA4B8]">Outbound approval delivery</p>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium font-mono border ${
                smtpStatus?.configured 
                  ? 'bg-[#20A779]/10 text-[#20A779] border-[#20A779]/30' 
                  : 'bg-[#EFF8FC] text-[#63798B] border-[#DCEAF2] dark:bg-[#172437] dark:text-[#8EA4B8] dark:border-[#1F334A]'
              }`}>
                {smtpStatus?.configured ? 'Configured' : 'Not Configured'}
              </span>
            </div>
          </div>

          {/* Sync Trigger Card */}
          <div className="bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl p-5 space-y-4 shadow-sm">
            <h3 className="text-[11px] font-mono font-semibold text-[#1769AA] dark:text-[#A7D8F0] uppercase tracking-wider">Heartbeat & MNO Ingestion</h3>
            
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#63798B] dark:text-[#8EA4B8]">Background Poller Status:</span>
                <span className="font-medium text-[#142D43] dark:text-[#F0F6FA] flex items-center space-x-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${heartbeatStatus?.running ? 'bg-[#20A779]' : 'bg-[#63798B]'}`} />
                  <span>{heartbeatStatus?.running ? 'Running' : 'Stopped'}</span>
                </span>
              </div>
              {heartbeatStatus?.last_scan && (
                <div className="text-[11px] text-[#63798B] font-mono">
                  Last Scan: {heartbeatStatus.last_scan.replace('T', ' ').slice(0, 19)}
                </div>
              )}
              {heartbeatStatus?.last_summary && (
                <div className="p-2.5 bg-[#EFF8FC] dark:bg-[#172437] rounded-lg text-xs font-mono text-[#4A657A] dark:text-[#8EA4B8] border border-[#DCEAF2] dark:border-[#1F334A] leading-normal">
                  {heartbeatStatus.last_summary}
                </div>
              )}
            </div>

            <button
              onClick={handleSyncNow}
              disabled={syncing}
              className="w-full py-2 bg-[#1769AA] hover:bg-[#13568c] text-white rounded-lg text-xs font-medium shadow-sm transition-all flex items-center justify-center space-x-2"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
              <span>Sync MNO Watch Folders Now</span>
            </button>
          </div>

          {/* Danger Zone */}
          <div className="bg-[#D9535D]/5 border border-[#D9535D]/30 rounded-xl p-5 space-y-3 shadow-sm">
            <h3 className="text-[11px] font-mono font-semibold text-[#D9535D] uppercase tracking-wider">Danger Zone</h3>
            <p className="text-xs text-[#D9535D] leading-normal">
              Permanently delete every operator, document, version baseline, difference checker item, and approval record. Settings above are kept.
            </p>
            <button
              onClick={handleResetData}
              className="w-full py-2 bg-[#D9535D] hover:bg-[#b83e47] text-white rounded-lg text-xs font-medium shadow-sm transition-all flex items-center justify-center space-x-2"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset all database data</span>
            </button>
          </div>
        </div>

        {/* Right Column: Routing Rules Manager */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center space-x-2 border-b border-[#DCEAF2] dark:border-[#1F334A] pb-3">
              <Shield className="w-4 h-4 text-[#1769AA] dark:text-[#A7D8F0]" />
              <h3 className="text-[11px] font-mono font-semibold text-[#142D43] dark:text-[#F0F6FA] uppercase tracking-wider">
                Category Governance Approver Routing Rules
              </h3>
            </div>

            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[#DCEAF2] dark:border-[#1F334A] text-[10px] text-[#63798B] dark:text-[#8EA4B8] font-mono uppercase font-medium bg-[#EFF8FC] dark:bg-[#172437]">
                    <th className="py-2.5 px-3">Domain Category</th>
                    <th className="py-2.5 px-3">Approval Role Title</th>
                    <th className="py-2.5 px-3">Approver Name</th>
                    <th className="py-2.5 px-3">Approver Email</th>
                    <th className="py-2.5 px-3 text-center">Order</th>
                    <th className="py-2.5 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCEAF2] dark:divide-[#1F334A] font-mono">
                  {routingRules.map((rule) => {
                    const changes = editedRules[rule.category] || {};
                    const role = changes.role_title !== undefined ? changes.role_title : rule.role_title;
                    const name = changes.approver_name !== undefined ? changes.approver_name : rule.approver_name;
                    const email = changes.approver_email !== undefined ? changes.approver_email : rule.approver_email;
                    const order = changes.step_order !== undefined ? changes.step_order : rule.step_order;

                    return (
                      <tr key={rule.category} className="hover:bg-[#EFF8FC]/50 dark:hover:bg-[#172437]/50">
                        <td className="py-2.5 px-3 font-sans font-medium text-[#142D43] dark:text-[#F0F6FA]">{rule.category}</td>
                        <td className="py-1 px-3">
                          <input
                            type="text"
                            value={role}
                            onChange={(e) => handleFieldChange(rule.category, 'role_title', e.target.value)}
                            className="bg-transparent border border-transparent hover:border-[#DCEAF2] focus:border-[#1769AA] focus:bg-white dark:focus:bg-[#111C2B] p-1.5 rounded-lg w-full focus:outline-none text-xs text-[#142D43] dark:text-[#F0F6FA]"
                          />
                        </td>
                        <td className="py-1 px-3">
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => handleFieldChange(rule.category, 'approver_name', e.target.value)}
                            className="bg-transparent border border-transparent hover:border-[#DCEAF2] focus:border-[#1769AA] focus:bg-white dark:focus:bg-[#111C2B] p-1.5 rounded-lg w-full focus:outline-none text-xs text-[#142D43] dark:text-[#F0F6FA]"
                          />
                        </td>
                        <td className="py-1 px-3">
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => handleFieldChange(rule.category, 'approver_email', e.target.value)}
                            className="bg-transparent border border-transparent hover:border-[#DCEAF2] focus:border-[#1769AA] focus:bg-white dark:focus:bg-[#111C2B] p-1.5 rounded-lg w-full focus:outline-none text-xs text-[#142D43] dark:text-[#F0F6FA]"
                          />
                        </td>
                        <td className="py-1 px-3 text-center">
                          <input
                            type="number"
                            value={order}
                            onChange={(e) => handleFieldChange(rule.category, 'step_order', parseInt(e.target.value) || 1)}
                            className="bg-transparent border border-transparent hover:border-[#DCEAF2] focus:border-[#1769AA] focus:bg-white dark:focus:bg-[#111C2B] p-1.5 rounded-lg w-12 text-center focus:outline-none text-xs text-[#142D43] dark:text-[#F0F6FA]"
                          />
                        </td>
                        <td className="py-1 px-3 text-right">
                          <button
                            onClick={() => handleSave(rule.category)}
                            className="px-2.5 py-1.5 bg-[#EFF8FC] hover:bg-[#E4F2F9] text-[#1769AA] border border-[#A7D8F0] dark:bg-[#172437] dark:text-[#A7D8F0] dark:border-[#1F334A] font-medium rounded-lg transition-colors text-xs"
                          >
                            Save
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
