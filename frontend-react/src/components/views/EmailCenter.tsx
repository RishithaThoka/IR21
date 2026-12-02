import React, { useState } from 'react';
import { Mail, Paperclip, CheckCircle2, RefreshCw, Send } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { OutlookEmailCategory, EmailMessage } from '../../types';
import { HelpTooltip } from '../common/HelpTooltip';

export const EmailCenter: React.FC = () => {
  const { emails } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedEmailId, setSelectedEmailId] = useState<string>(emails[0]?.id || '');

  const categories: string[] = ['All', 'Pending Approval', 'Approved', 'Rejected', 'Rollback Alert', 'Reminder', 'Completion'];

  const filteredEmails = emails.filter((e) => selectedCategory === 'All' || e.category === selectedCategory);
  const currentEmail = emails.find((e) => e.id === selectedEmailId) || filteredEmails[0] || emails[0];

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] border border-[#A7D8F0] dark:border-[#1F334A] text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-center font-semibold">
              <Mail className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">Outlook Email Notification Center</h1>
            <HelpTooltip
              title="Email Center"
              explanation="Microsoft Outlook split-pane notification hub parsing IR.21 XML and RAEX OpData attachments directly into the Difference Checker pipeline."
            />
          </div>
          <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] mt-1 ml-10.5">Enterprise inbox for GSMA roaming updates & stage authorization alerts.</p>
        </div>
      </div>

      {/* CATEGORY FILTER BAR */}
      <div className="flex items-center space-x-1.5 overflow-x-auto p-1.5 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl shadow-sm">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-[#1769AA] text-white shadow-sm'
                : 'text-[#4A657A] dark:text-[#8EA4B8] hover:bg-[#EFF8FC] dark:hover:bg-[#172437]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* OUTLOOK SPLIT-PANE CONTAINER */}
      <div className="bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl overflow-hidden shadow-sm flex flex-col md:flex-row min-h-[520px]">
        {/* Left Pane: Email List */}
        <div className="w-full md:w-80 border-r border-[#DCEAF2] dark:border-[#1F334A] bg-[#EFF8FC]/30 dark:bg-[#0B131E]/40 overflow-y-auto divide-y divide-[#DCEAF2] dark:divide-[#1F334A] shrink-0">
          {filteredEmails.map((email) => {
            const isSelected = email.id === currentEmail?.id;
            return (
              <div
                key={email.id}
                onClick={() => setSelectedEmailId(email.id)}
                className={`p-3.5 cursor-pointer transition-colors space-y-1 ${
                  isSelected
                    ? 'bg-[#EFF8FC] dark:bg-[#172437] border-l-4 border-[#1769AA]'
                    : 'hover:bg-[#EFF8FC]/60 dark:hover:bg-[#172437]/50'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#142D43] dark:text-[#F0F6FA] line-clamp-1">{email.sender}</span>
                  <span className="text-[10px] text-[#63798B] font-mono">{email.receivedDate.split(' ')[1] || email.receivedDate}</span>
                </div>
                <div className="text-xs font-medium text-[#4A657A] dark:text-[#8EA4B8] line-clamp-1">{email.subject}</div>
                <div className="flex items-center justify-between pt-1">
                  <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] text-[#1769AA] dark:text-[#A7D8F0]">
                    {email.category}
                  </span>
                  {email.hasAttachment && <Paperclip className="w-3.5 h-3.5 text-[#63798B]" />}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Pane: Reading Pane */}
        {currentEmail ? (
          <div className="flex-1 p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="border-b border-[#DCEAF2] dark:border-[#1F334A] pb-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 text-xs font-mono font-medium rounded-full bg-[#EFF8FC] text-[#1769AA] border border-[#A7D8F0] dark:bg-[#172437] dark:text-[#A7D8F0] dark:border-[#1F334A]">
                    {currentEmail.category}
                  </span>
                  <span className="text-xs text-[#63798B] font-mono">{currentEmail.receivedDate}</span>
                </div>

                <h2 className="text-base font-semibold text-[#142D43] dark:text-[#F0F6FA]">{currentEmail.subject}</h2>

                <div className="text-xs text-[#4A657A] dark:text-[#8EA4B8] space-y-0.5 font-mono">
                  <div>From: <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">{currentEmail.sender}</span> ({currentEmail.senderEmail})</div>
                  <div>To: <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">{currentEmail.recipient}</span></div>
                </div>
              </div>

              {/* Email Body */}
              <div 
                className="text-xs text-[#142D43] dark:text-[#F0F6FA] leading-relaxed font-sans bg-[#EFF8FC]/40 dark:bg-[#172437]/40 p-4 rounded-xl border border-[#DCEAF2] dark:border-[#1F334A]"
                dangerouslySetInnerHTML={{ __html: currentEmail.body }}
              />

              {/* ATTACHMENT ACTION BAR */}
              {currentEmail.hasAttachment && (
                <div className="p-4 bg-[#EFF8FC] dark:bg-[#172437] rounded-xl border border-[#A7D8F0] dark:border-[#1F334A] flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Paperclip className="w-4 h-4 text-[#1769AA] dark:text-[#A7D8F0]" />
                    <div>
                      <div className="text-xs font-semibold text-[#142D43] dark:text-[#F0F6FA]">{currentEmail.attachmentName}</div>
                      <div className="text-[11px] text-[#4A657A] dark:text-[#8EA4B8]">{currentEmail.attachmentType} • Auto Schema Inspection Ready</div>
                    </div>
                  </div>

                  {currentEmail.processedStatus === 'Auto-Ingested' ? (
                    <span className="inline-flex items-center px-3 py-1 bg-[#20A779]/10 text-[#20A779] border border-[#20A779]/30 rounded-lg text-xs font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Ingested to Difference Engine
                    </span>
                  ) : (
                    <button
                      onClick={() => {}}
                      className="px-3.5 py-1.5 bg-[#1769AA] hover:bg-[#13568c] text-white text-xs font-medium rounded-lg shadow-sm transition-all flex items-center space-x-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Ingest Attachment to Pipeline</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex-1 p-12 text-center text-xs text-[#63798B] flex items-center justify-center">
            Select an email message to view contents
          </div>
        )}
      </div>
    </div>
  );
};
