import React from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  Layers,
  Bot,
  Server,
  Cpu,
  Workflow,
  FileText,
  Database,
  GitBranch,
  GitCompare,
  CheckSquare,
  Bell,
  Mail,
  FileCheck2,
  RotateCcw,
  Globe,
  Users,
  BarChart3,
  Settings,
  Sparkles,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Activity,
  Eye,
  Shield,
  BookOpen,
  Sliders,
  ChevronDown,
  XCircle
} from 'lucide-react';
import { useStore, canAccessTab } from '../../store/useStore';
import { NavigationTab } from '../../types';
import { MobileumLogo } from '../common/MobileumLogo';

interface SidebarItem {
  id: NavigationTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number | string;
  badgeColor?: string;
  category: 'Control Panel' | 'Baseline Pipeline (Steps 1-11)' | 'Network & Systems';
}

interface OwnershipEngineItem {
  id: NavigationTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, activeRole, approvalChains, deltas, notifications, emails } = useStore();
  const [collapsed, setCollapsed] = React.useState(false);
  const [ownershipExpanded, setOwnershipExpanded] = React.useState(true);

  const pendingApprovalsCount = approvalChains.filter((a) => a.status === 'In Progress' || a.status === 'Pending').length;
  const rejectedWorkflowsCount = approvalChains.filter((a) => a.status === 'Rejected').length;
  const unresolvedDeltasCount = deltas.filter((d) => d.status === 'Unresolved').length;
  const unreadNotifsCount = notifications.filter((n) => !n.read).length;
  const pendingEmailsCount = emails.filter((e) => e.processedStatus === 'Pending Ingestion').length;

  const SIDEBAR_ITEMS: SidebarItem[] = [
    // Control Panel
    { id: 'dashboard', label: 'Operations Dashboard', icon: LayoutDashboard, category: 'Control Panel' },
    { id: 'workflow-viz', label: 'Workflow Flowchart', icon: Workflow, badge: 'React Flow', badgeColor: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400', category: 'Control Panel' },
    { id: 'master-repo', label: 'Master Repository', icon: Database, category: 'Control Panel' },

    // Baseline Pipeline (Steps 1-11)
    { id: 'documents', label: '01. Documents Ingest', icon: FileText, category: 'Baseline Pipeline (Steps 1-11)' },
    { id: 'ai-roadmap', label: '02. AI Ingest Roadmap', icon: Bot, category: 'Baseline Pipeline (Steps 1-11)' },
    { id: 'version-control', label: '03. Version Control Tree', icon: GitBranch, category: 'Baseline Pipeline (Steps 1-11)' },
    { id: 'difference-checker', label: '04. Difference Checker', icon: GitCompare, badge: unresolvedDeltasCount > 0 ? unresolvedDeltasCount : undefined, badgeColor: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400', category: 'Baseline Pipeline (Steps 1-11)' },
    { id: 'executive-dashboard', label: '05. Executive Risk Matrix', icon: TrendingUp, category: 'Baseline Pipeline (Steps 1-11)' },
    { id: 'approval-workflow', label: '06. Approval Sign-offs', icon: CheckSquare, badge: pendingApprovalsCount > 0 ? pendingApprovalsCount : undefined, badgeColor: 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400', category: 'Baseline Pipeline (Steps 1-11)' },
    { id: 'rejected-items', label: '   ↳ Rejected Items', icon: XCircle, badge: rejectedWorkflowsCount > 0 ? rejectedWorkflowsCount : undefined, badgeColor: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400', category: 'Baseline Pipeline (Steps 1-11)' },
    { id: 'governance-pipeline', label: '07. Staging Script Buffer', icon: Layers, category: 'Baseline Pipeline (Steps 1-11)' },
    { id: 'integration-matrix', label: '08. Switch Provisioning', icon: Server, category: 'Baseline Pipeline (Steps 1-11)' },
    { id: 'digital-twin', label: '09. Digital Twin Diagnostics', icon: Activity, category: 'Baseline Pipeline (Steps 1-11)' },
    { id: 'rollback-center', label: '10. Rollback Safety', icon: RotateCcw, category: 'Baseline Pipeline (Steps 1-11)' },
    { id: 'audit-logs', label: '11. Cryptographic Audit Logs', icon: FileCheck2, category: 'Baseline Pipeline (Steps 1-11)' },

    // Network & Systems
    { id: 'operators', label: 'Connected MNO Profiles', icon: Globe, category: 'Network & Systems' },
    { id: 'email-center', label: 'Email Ingestion Daemon', icon: Mail, badge: pendingEmailsCount > 0 ? pendingEmailsCount : undefined, badgeColor: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-400', category: 'Network & Systems' },
    { id: 'notifications', label: 'System Notifications', icon: Bell, badge: unreadNotifsCount > 0 ? unreadNotifsCount : undefined, badgeColor: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400', category: 'Network & Systems' },
    { id: 'settings', label: 'Platform Configuration', icon: Settings, category: 'Network & Systems' },
    { id: 'users', label: 'User Management', icon: Users, category: 'Network & Systems' },
  ];

  // Ownership Engine items (Admin only)
  const OWNERSHIP_ENGINE_ITEMS: OwnershipEngineItem[] = [
    { id: 'admin-rules', label: 'Classification Rules', icon: Shield },
    { id: 'admin-catalog', label: 'Field Catalog', icon: BookOpen },
    { id: 'admin-overrides', label: 'Field Overrides', icon: Sliders },
  ];

  const isOwnershipAdmin = activeRole === 'Admin';

  const categories: ('Control Panel' | 'Baseline Pipeline (Steps 1-11)' | 'Network & Systems')[] = [
    'Control Panel',
    'Baseline Pipeline (Steps 1-11)',
    'Network & Systems',
  ];

  return (
    <aside
      className={`bg-white dark:bg-[#0E1726] border-r border-[#DCEAF2] dark:border-[#1F334A] transition-all duration-300 flex flex-col justify-between sticky top-0 h-screen z-40 ${collapsed ? 'w-20' : 'w-64'
        }`}
    >
      {/* Brand Header */}
      <div>
        <div className="h-16 px-4 flex items-center justify-between border-b border-[#DCEAF2] dark:border-[#1F334A]">
          <div
            onClick={() => setActiveTab('landing')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#EFF8FC] dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] p-2 shadow-sm group-hover:border-[#398FC2] dark:group-hover:border-[#398FC2] transition-colors flex items-center justify-center">
              <MobileumLogo className="w-full h-full" />
            </div>
            {!collapsed && (
              <div>
                <span className="font-extrabold text-base tracking-tight text-[#142D43] dark:text-white block leading-none">
                  MOBILEUM
                </span>
                <span className="text-[10px] text-[#1769AA] dark:text-[#43C6DB] font-mono tracking-wider font-semibold">
                  ROAMING AUTOMATION
                </span>
              </div>
            )}
          </div>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 text-[#63798B] hover:text-[#142D43] dark:hover:text-[#F0F6FA] hover:bg-[#EFF8FC] dark:hover:bg-[#172437] rounded-lg transition-colors hidden sm:block"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation List */}
        <nav className="p-3 space-y-4 overflow-y-auto max-h-[calc(100vh-8.5rem)]">
          {/* Document Viewer shortcut — shown when a doc is selected */}
          {canAccessTab(activeRole, 'document-viewer') && (
            <div className="space-y-1">
              {!collapsed && (
                <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-[#63798B] dark:text-[#8EA4B8] mb-1.5">Document</div>
              )}
              <button
                onClick={() => setActiveTab('document-viewer')}
                title={collapsed ? 'Document Viewer' : undefined}
                className={`w-full flex items-center ${collapsed ? 'justify-center px-2' : 'justify-between px-3'
                  } py-2 rounded-xl text-xs font-semibold transition-all group ${activeTab === 'document-viewer'
                    ? 'bg-[#EFF8FC] dark:bg-[#1769AA]/20 text-[#1769AA] dark:text-[#A7D8F0] border-l-4 border-[#1769AA] dark:border-[#4FA3D9] shadow-sm pl-2.5'
                    : 'text-[#63798B] dark:text-[#8EA4B8] hover:text-[#142D43] dark:hover:text-[#F0F6FA] hover:bg-[#F4FAFD] dark:hover:bg-[#172437]/60'
                  }`}
              >
                <div className="flex items-center space-x-3">
                  <Eye className={`w-4 h-4 transition-colors ${activeTab === 'document-viewer' ? 'text-[#1769AA] dark:text-[#43C6DB]' : 'text-[#63798B] group-hover:text-[#1769AA] dark:group-hover:text-[#A7D8F0]'
                    }`} />
                  {!collapsed && <span>Document Viewer</span>}
                </div>
              </button>
            </div>
          )}

          {categories.map((cat) => {
            const items = SIDEBAR_ITEMS.filter((i) => i.category === cat && canAccessTab(activeRole, i.id));
            return (
              <div key={cat} className="space-y-1">
                {!collapsed && (
                  <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-[#63798B] dark:text-[#8EA4B8] mb-1.5">
                    {cat}
                  </div>
                )}

                {items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      title={collapsed ? item.label : undefined}
                      className={`w-full flex items-center ${collapsed ? 'justify-center px-2' : 'justify-between px-3'
                        } py-2 rounded-xl text-xs font-semibold transition-all group ${isActive
                          ? 'bg-[#EFF8FC] dark:bg-[#1769AA]/20 text-[#1769AA] dark:text-[#A7D8F0] border-l-4 border-[#1769AA] dark:border-[#4FA3D9] shadow-sm pl-2.5'
                          : 'text-[#63798B] dark:text-[#8EA4B8] hover:text-[#142D43] dark:hover:text-[#F0F6FA] hover:bg-[#F4FAFD] dark:hover:bg-[#172437]/60'
                        }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon
                          className={`w-4 h-4 transition-colors ${isActive ? 'text-[#1769AA] dark:text-[#43C6DB]' : 'text-[#63798B] group-hover:text-[#1769AA] dark:group-hover:text-[#A7D8F0]'
                            }`}
                        />
                        {!collapsed && <span>{item.label}</span>}
                      </div>

                      {!collapsed && item.badge !== undefined && (
                        <span
                          className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded-full border ${item.badgeColor || 'bg-[#E4F2F9] text-[#1769AA] border-[#DCEAF2] dark:bg-[#1769AA]/30 dark:text-[#A7D8F0] dark:border-[#1F334A]'
                            }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}

          {/* ⚙ Ownership Engine — Admin only */}
          {isOwnershipAdmin && (
            <div className="space-y-1">
              {!collapsed && (
                <button
                  onClick={() => setOwnershipExpanded(v => !v)}
                  className="w-full px-3 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#398FC2] dark:text-[#A7D8F0] mb-1.5 hover:text-[#1769AA] dark:hover:text-white transition-colors"
                >
                  <span>⚙ Ownership Engine</span>
                  {ownershipExpanded
                    ? <ChevronDown className="w-3 h-3" />
                    : <ChevronRight className="w-3 h-3" />
                  }
                </button>
              )}
              {collapsed && <div className="px-3 py-1"><Sliders className="w-3.5 h-3.5 text-[#398FC2]" /></div>}

              {(ownershipExpanded || collapsed) && OWNERSHIP_ENGINE_ITEMS.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    title={collapsed ? item.label : undefined}
                    className={`w-full flex items-center ${collapsed ? 'justify-center px-2' : 'justify-start px-3'
                      } py-2 rounded-xl text-xs font-semibold transition-all group ${isActive
                        ? 'bg-[#EFF8FC] dark:bg-[#1769AA]/20 text-[#1769AA] dark:text-[#A7D8F0] border-l-4 border-[#1769AA] dark:border-[#4FA3D9] shadow-sm pl-2.5'
                        : 'text-[#63798B] dark:text-[#8EA4B8] hover:text-[#142D43] dark:hover:text-[#F0F6FA] hover:bg-[#F4FAFD] dark:hover:bg-[#172437]/60'
                      }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-[#1769AA] dark:text-[#43C6DB]' : 'text-[#63798B] group-hover:text-[#1769AA] dark:group-hover:text-[#A7D8F0]'
                        }`} />
                      {!collapsed && <span>{item.label}</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </nav>
      </div>

      {/* Footer Info */}
      {!collapsed && (
        <div className="p-3 border-t border-[#DCEAF2] dark:border-[#1F334A] bg-[#F8FCFE] dark:bg-[#0B131E] text-xs">
          <div className="p-2.5 rounded-xl bg-white dark:bg-[#111C2B] border border-[#DCEAF2] dark:border-[#1F334A] flex items-center justify-between shadow-card">
            <div>
              <div className="text-[10px] text-[#63798B] dark:text-[#8EA4B8] font-mono uppercase font-semibold">System Health</div>
              <div className="text-xs font-bold text-[#20A779] dark:text-[#28C28D] flex items-center space-x-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-[#20A779] dark:bg-[#28C28D] animate-ping" />
                <span>99.98% Operational</span>
              </div>
            </div>
            <span className="text-[10px] font-mono text-[#63798B] dark:text-[#8EA4B8]">v14.2-GSMA</span>
          </div>
        </div>
      )}
    </aside>
  );
};
