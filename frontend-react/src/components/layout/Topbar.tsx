import React, { useState } from 'react';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Upload,
  HelpCircle,
  ChevronDown,
  UserCheck,
  CheckCircle2,
  Shield,
  X,
  LogOut,
  Activity
} from 'lucide-react';
import { useStore } from '../../store/useStore';

/** Derive 1-2 uppercase initials from a full name, e.g. "Rishitha Thoka" → "RT" */
function getInitials(name: string): string {
  if (!name) return '??';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '??';
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const Topbar: React.FC = () => {
  const {
    darkMode,
    toggleDarkMode,
    helpMode,
    toggleHelpMode,
    searchQuery,
    setSearchQuery,
    setQuickUploadOpen,
    notifications,
    markAllNotificationsRead,
    markNotificationRead,
    setActiveTab,
    heartbeatStatus,
    logout,
    userFullName,
    userEmail
  } = useStore();

  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const displayName = userFullName || 'User';
  const displayEmail = userEmail || '';
  const avatarInitials = getInitials(userFullName);

  return (
    <header className="h-16 border-b border-[#DCEAF2] dark:border-[#1F334A] bg-white/95 dark:bg-[#0E1726]/95 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 lg:px-8 shadow-[0_1px_4px_rgba(20,45,67,0.03)]">
      {/* Left: Global Search */}
      <div className="flex items-center space-x-4 flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#63798B] dark:text-[#8EA4B8]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search operators, MCC/MNC, IR.21 documents, GT routing..."
            className="w-full pl-9 pr-12 py-1.5 bg-[#EFF8FC]/70 dark:bg-[#0B131E] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl text-xs text-[#142D43] dark:text-[#F0F6FA] placeholder-[#63798B] dark:placeholder-[#8EA4B8] focus:outline-none focus:border-[#1769AA] focus:ring-2 focus:ring-[#A7D8F0]/40 transition-all"
          />
          <kbd className="hidden sm:inline-flex absolute right-3 top-1/2 -translate-y-1/2 items-center gap-1 px-1.5 py-0.5 text-[10px] font-mono text-[#63798B] dark:text-[#8EA4B8] bg-white dark:bg-[#111C2B] rounded border border-[#DCEAF2] dark:border-[#1F334A]">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right: Actions, Heartbeat Indicator, Help Mode, Notifications, Profile */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* Heartbeat Status Indicator */}
        {heartbeatStatus && (
          <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 bg-[#EFF8FC] dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl text-[11px] font-mono">
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${heartbeatStatus.running ? 'bg-[#20A779]' : 'bg-[#63798B]'}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${heartbeatStatus.running ? 'bg-[#20A779]' : 'bg-[#63798B]'}`}></span>
            </span>
            <span className="text-[#142D43] dark:text-[#F0F6FA] font-medium">
              Heartbeat: {heartbeatStatus.running ? 'Scanning' : 'Idle'}
            </span>
            {heartbeatStatus.last_scan && (
              <span className="text-[#63798B] dark:text-[#8EA4B8] font-bold">
                ({heartbeatStatus.last_scan.slice(11, 16)})
              </span>
            )}
          </div>
        )}

        {/* Help Mode Toggle */}
        <button
          onClick={toggleHelpMode}
          title="Toggle 'What is this?' explanatory mode"
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${helpMode
            ? 'bg-[#E4F2F9] dark:bg-[#1769AA]/20 text-[#1769AA] dark:text-[#A7D8F0] border-[#A7D8F0] dark:border-[#1769AA]/40 shadow-sm'
            : 'bg-[#EFF8FC] dark:bg-[#111C2B] text-[#142D43] dark:text-[#F0F6FA] border-[#DCEAF2] dark:border-[#1F334A] hover:bg-[#E4F2F9] dark:hover:bg-[#172437]'
            }`}
        >
          <HelpCircle className="w-4 h-4 text-[#1769AA] dark:text-[#43C6DB]" />
          <span className="hidden md:inline">Help Mode</span>
        </button>

        {/* Quick Upload Button */}
        <button
          onClick={() => setQuickUploadOpen(true)}
          className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-gradient-to-r from-[#1769AA] to-[#1E7DC5] hover:from-[#135A94] hover:to-[#1769AA] active:scale-[0.98] text-white rounded-xl text-xs font-semibold shadow-telecom transition-all"
        >
          <Upload className="w-4 h-4" />
          <span className="hidden sm:inline">Upload Document</span>
        </button>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
            className="relative p-2 text-[#63798B] dark:text-[#8EA4B8] hover:text-[#142D43] dark:hover:text-[#F0F6FA] bg-[#EFF8FC] dark:bg-[#111C2B] hover:bg-[#E4F2F9] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D9535D] text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {notifDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-2xl shadow-card-hover z-50 overflow-hidden animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between px-4 py-3 bg-[#F8FCFE] dark:bg-[#0B131E] border-b border-[#DCEAF2] dark:border-[#1F334A]">
                <div className="flex items-center space-x-2">
                  <Bell className="w-4 h-4 text-[#1769AA] dark:text-[#43C6DB]" />
                  <span className="text-xs font-bold text-[#142D43] dark:text-[#F0F6FA]">System Notifications</span>
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-[11px] text-[#1769AA] dark:text-[#43C6DB] hover:underline font-semibold"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-[#DCEAF2] dark:divide-[#1F334A]">
                {notifications.length === 0 ? (
                  <div className="p-4 text-center text-xs text-[#63798B]">No notifications</div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        markNotificationRead(n.id);
                        if (n.actionUrl) {
                          setActiveTab(n.actionUrl as any);
                          setNotifDropdownOpen(false);
                        }
                      }}
                      className={`p-3 text-xs cursor-pointer transition-colors ${n.read ? 'bg-white/40 dark:bg-transparent text-[#63798B]' : 'bg-[#EFF8FC]/60 dark:bg-[#1769AA]/10 text-[#142D43] dark:text-[#F0F6FA] hover:bg-[#E4F2F9]/50'
                        }`}
                    >
                      <div className="flex items-start justify-between">
                        <span className="font-bold text-[#142D43] dark:text-[#F0F6FA]">{n.title}</span>
                        <span className="text-[10px] text-[#63798B]">{n.timestamp}</span>
                      </div>
                      <p className="text-[11px] text-[#63798B] dark:text-[#8EA4B8] mt-1">{n.message}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Footer: link to full Notifications page */}
              <div className="border-t border-[#DCEAF2] dark:border-[#1F334A] px-4 py-2 bg-[#F8FCFE] dark:bg-[#0B131E]">
                <button
                  onClick={() => {
                    setActiveTab('notifications');
                    setNotifDropdownOpen(false);
                  }}
                  className="w-full text-center text-[11px] font-semibold text-[#1769AA] dark:text-[#43C6DB] hover:underline"
                >
                  View all notifications →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Dark / Light Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          title="Toggle Light / Dark theme"
          className="p-2 text-[#63798B] dark:text-[#8EA4B8] hover:text-[#142D43] dark:hover:text-[#F0F6FA] bg-[#EFF8FC] dark:bg-[#111C2B] hover:bg-[#E4F2F9] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl transition-colors"
        >
          {darkMode ? <Sun className="w-4 h-4 text-[#E8A33B]" /> : <Moon className="w-4 h-4 text-[#1769AA]" />}
        </button>

        {/* Profile Avatar */}
        <div className="relative">
          <button
            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
            className="flex items-center space-x-2 pl-2"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#1769AA] to-[#43C6DB] p-0.5 shadow-sm hover:scale-105 transition-transform">
              <div className="w-full h-full bg-white dark:bg-[#0B131E] rounded-[10px] flex items-center justify-center text-xs font-bold text-[#1769AA] dark:text-[#43C6DB]">
                {avatarInitials}
              </div>
            </div>
          </button>

          {profileDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-2xl shadow-card-hover p-2 z-50 animate-in fade-in zoom-in-95">
              <div className="px-3 py-2 border-b border-[#DCEAF2] dark:border-[#1F334A]">
                <p className="text-xs font-bold text-[#142D43] dark:text-[#F0F6FA]">{displayName}</p>
                <p className="text-[11px] text-[#63798B] dark:text-[#8EA4B8]">{displayEmail}</p>
              </div>
              <div className="my-1 space-y-1 text-xs">
                <button
                  onClick={() => {
                    setActiveTab('settings');
                    setProfileDropdownOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 rounded-lg text-[#142D43] dark:text-[#F0F6FA] hover:bg-[#EFF8FC] dark:hover:bg-[#172437] transition-colors"
                >
                  Platform Settings
                </button>
                <button
                  onClick={() => {
                    logout();
                    setProfileDropdownOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 rounded-lg text-[#D9535D] hover:bg-[#D9535D]/10 transition-colors flex items-center space-x-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
