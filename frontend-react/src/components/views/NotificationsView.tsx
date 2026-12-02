import React from 'react';
import { Bell, BellOff, CheckCheck, AlertTriangle, Info, CheckCircle2, RotateCcw, Upload } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { HelpTooltip } from '../common/HelpTooltip';

const getTypeIcon = (type?: string) => {
  switch (type) {
    case 'alert':   return <AlertTriangle className="w-4 h-4 text-rose-500" />;
    case 'success': return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
    case 'rollback': return <RotateCcw className="w-4 h-4 text-orange-500" />;
    case 'upload':  return <Upload className="w-4 h-4 text-blue-500" />;
    default:        return <Info className="w-4 h-4 text-blue-500" />;
  }
};

export const NotificationsView: React.FC = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useStore();

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DCEAF2] dark:border-[#1F334A]">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E4F2F9] dark:bg-[#172437] border border-[#A7D8F0] dark:border-[#1F334A] text-[#1769AA] dark:text-[#A7D8F0] flex items-center justify-center font-semibold">
              <Bell className="w-4 h-4" />
            </div>
            <h1 className="text-xl font-bold text-[#142D43] dark:text-[#F0F6FA] tracking-tight">
              System Notifications
            </h1>
            <HelpTooltip
              title="System Notifications"
              explanation="Real-time alerts for document uploads, approval decisions, workflow state changes, rollback events, and pipeline errors."
            />
          </div>
          <p className="text-xs text-[#4A657A] dark:text-[#8EA4B8] mt-1 ml-10.5">
            {unreadCount > 0
              ? `${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}`
              : 'All caught up — no unread notifications'}
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={() => markAllNotificationsRead()}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-white hover:bg-[#EFF8FC] dark:bg-[#111C2B] dark:hover:bg-[#172437] border border-[#DCEAF2] dark:border-[#1F334A] text-[#142D43] dark:text-[#F0F6FA] rounded-lg text-xs font-medium transition-colors shadow-sm self-start md:self-auto"
          >
            <CheckCheck className="w-3.5 h-3.5 text-[#1769AA]" />
            <span>Mark all as read</span>
          </button>
        )}
      </div>

      {/* Notification count badge */}
      {notifications.length > 0 && (
        <div className="flex items-center space-x-3 text-xs text-[#4A657A] dark:text-[#8EA4B8]">
          <span className="font-mono">{notifications.length} total</span>
          <span>·</span>
          <span className="text-[#1769AA] dark:text-[#A7D8F0] font-medium">{unreadCount} unread</span>
          <span>·</span>
          <span>{notifications.length - unreadCount} read</span>
        </div>
      )}

      {/* Notifications List */}
      {notifications.length === 0 ? (
        <div className="p-16 text-center bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] rounded-xl space-y-3">
          <BellOff className="w-8 h-8 text-[#63798B] mx-auto" />
          <p className="text-[#142D43] dark:text-[#F0F6FA] text-sm font-medium">No notifications yet.</p>
          <p className="text-[#63798B] text-xs font-mono">
            Notifications appear here when documents are uploaded, approvals complete, or pipeline events occur.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`flex items-start space-x-3.5 p-4 rounded-xl border transition-all ${
                notif.read
                  ? 'bg-white dark:bg-[#111C2B] border-[#DCEAF2] dark:border-[#1F334A]'
                  : 'bg-[#EFF8FC] dark:bg-[#172437] border-[#A7D8F0] dark:border-[#1F334A] shadow-sm'
              }`}
            >
              {/* Icon */}
              <div className="mt-0.5 shrink-0 w-7 h-7 rounded-lg bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] flex items-center justify-center">
                {getTypeIcon((notif as any).type)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className={`text-xs font-medium leading-snug ${
                  notif.read ? 'text-[#4A657A] dark:text-[#8EA4B8]' : 'text-[#142D43] dark:text-[#F0F6FA]'
                }`}>
                  {notif.message}
                </p>
                {(notif as any).detail && (
                  <p className="text-[11px] text-[#63798B] dark:text-[#8EA4B8] mt-0.5 font-mono leading-relaxed">
                    {(notif as any).detail}
                  </p>
                )}
                <p className="text-[10px] text-[#63798B] font-mono mt-1">
                  {(notif as any).timestamp || (notif as any).time || ''}
                </p>
              </div>

              {/* Unread indicator + mark-read */}
              <div className="flex items-center space-x-2 shrink-0 pt-0.5">
                {!notif.read ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-[#1769AA] animate-pulse" />
                    <button
                      onClick={() => markNotificationRead(notif.id)}
                      className="text-[11px] font-medium text-[#1769AA] dark:text-[#A7D8F0] hover:underline whitespace-nowrap"
                    >
                      Mark read
                    </button>
                  </>
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#63798B]" />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
