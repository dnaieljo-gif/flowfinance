import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  History, 
  LineChart, 
  Sliders, 
  Target, 
  StickyNote, 
  Cpu, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Zap,
  Globe2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { UserProfile } from '../types';

export type ActiveView = 
  | 'landing' 
  | 'dashboard' 
  | 'transactions' 
  | 'analytics' 
  | 'budget' 
  | 'goals' 
  | 'notes' 
  | 'ai-coach' 
  | 'settings';

interface SidebarProps {
  currentView: ActiveView;
  onViewChange: (view: ActiveView) => void;
  user: UserProfile | null;
  onLogout: () => void;
}

export default function Sidebar({ currentView, onViewChange, user, onLogout }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  interface MenuItem {
    id: ActiveView;
    name: string;
    icon: React.ComponentType<any>;
    isAi?: boolean;
  }

  const menuItems: MenuItem[] = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', name: 'Transactions', icon: History },
    { id: 'analytics', name: 'Analytics', icon: LineChart },
    { id: 'budget', name: 'Budget Planner', icon: Sliders },
    { id: 'goals', name: 'Financial Goals', icon: Target },
    { id: 'notes', name: 'Notes', icon: StickyNote },
    { id: 'ai-coach', name: 'AI Assistant', icon: Cpu, isAi: true },
    { id: 'settings', name: 'Settings', icon: Settings },
  ];

  if (currentView === 'landing' || !user) return null;

  return (
    <>
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between px-6 py-4 bg-[#0f172a]/90 border-b border-white/[0.08] sticky top-0 z-40 backdrop-blur-xl">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center">
            <Sliders className="w-4 h-4 text-white" />
          </div>
          <span className="font-sans font-bold text-base tracking-tight text-slate-100">FlowFinance</span>
        </div>
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="p-1.5 border border-white/[0.1] rounded-lg text-slate-300 hover:text-white"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Actual Navigation Drawer/Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 border-r border-white/10 bg-[#0f172a]/95 md:bg-[#0f172a]/90 backdrop-blur-xl py-6 flex flex-col justify-between transition-all duration-300 ease-in-out md:translate-x-0 md:static
        ${isCollapsed ? 'md:w-20 px-3' : 'md:w-64 px-5'}
        ${isOpen ? 'translate-x-0 w-64 px-5' : '-translate-x-full md:translate-x-0'}
      `}>
         <div className="space-y-8">
          {/* Logo Branding */}
          {isCollapsed ? (
            <div className="flex flex-col items-center pb-4 border-b border-white/[0.08] space-y-3 relative">
              <div className="w-9 h-9 rounded bg-blue-600 flex items-center justify-center shadow-md cursor-pointer" onClick={() => onViewChange('dashboard')} title="FlowFinance">
                <Sliders className="w-5 h-5 text-white" />
              </div>
              <button
                onClick={() => setIsCollapsed(false)}
                className="hidden md:flex items-center justify-center p-1.5 hover:bg-white/5 border border-transparent hover:border-white/10 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Expand sidebar"
              >
                <ChevronRight className="w-4.5 h-4.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onViewChange('dashboard')}>
                <div className="w-9 h-9 rounded bg-blue-600 flex items-center justify-center shadow-md">
                  <Sliders className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="font-sans font-bold text-base tracking-tight text-slate-100">
                    FlowFinance
                  </span>
                  <div className="text-[10px] text-slate-400">
                    Personal Ledger
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsCollapsed(true)}
                className="hidden md:flex items-center justify-center p-1.5 hover:bg-white/5 border border-transparent hover:border-white/10 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Collapse sidebar"
              >
                <ChevronLeft className="w-4.5 h-4.5" />
              </button>
            </div>
          )}

          {/* Navigation Menu Links */}
          <nav className="space-y-1.5">
            {menuItems.map((item) => {
              const isActive = currentView === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onViewChange(item.id);
                    setIsOpen(false);
                  }}
                  className={`
                    w-full flex items-center rounded-lg transition-all duration-205 relative group cursor-pointer
                    ${isActive 
                      ? 'bg-white/10 border border-white/10 text-white shadow-sm' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                    }
                    ${isCollapsed ? 'md:justify-center md:px-0 py-2.5' : 'justify-between px-4 py-2.5'}
                  `}
                  title={isCollapsed ? item.name : undefined}
                >
                  <div className={`flex items-center ${isCollapsed ? 'md:space-x-0' : 'space-x-3'}`}>
                    <Icon className={`w-4 h-4 transition-transform duration-350 group-hover:scale-105 ${isActive ? 'text-blue-400' : 'text-slate-400 group-hover:text-slate-300'}`} />
                    {!isCollapsed && (
                      <span className="font-sans font-medium text-xs whitespace-nowrap">{item.name}</span>
                    )}
                  </div>
                  {!isCollapsed && item.isAi && (
                    <div className="flex items-center space-x-1 font-mono text-[8px] bg-blue-500/10 border border-blue-400/20 text-blue-300 px-1.5 py-0.5 rounded select-none">
                      <span>AI</span>
                    </div>
                  )}
                  {isCollapsed && item.isAi && (
                    <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" title="AI feature available" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Capsule & Exit */}
        <div className="space-y-4 pt-6 border-t border-white/[0.08]">
          {/* Active Savings Streak Metric */}
          {isCollapsed ? (
            <div className="flex md:justify-center" title={`${user.savingsStreak} Months Active Savings Streak`}>
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 relative">
                <Zap className="w-5 h-5 text-blue-400 fill-blue-400/20" />
                <span className="absolute -top-1.5 -right-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-blue-600 text-[8px] font-bold text-white font-mono border border-slate-900 shadow">
                  {user.savingsStreak}
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                <Zap className="w-4 h-4 text-blue-400 fill-blue-400/20" />
              </div>
              <div className="overflow-hidden">
                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Savings Streak</div>
                <div className="text-xs font-bold text-slate-200 font-mono tracking-tight">
                  {user.savingsStreak} Months Active
                </div>
              </div>
            </div>
          )}

          {isCollapsed ? (
            <div className="flex flex-col items-center space-y-3 pt-1">
              {user.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt="User Profile avatar" 
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full bg-slate-800 border border-white/[0.1] object-cover flex-shrink-0"
                  title={user.displayName || 'Guest User'}
                />
              ) : (
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-xs font-bold text-blue-400 flex-shrink-0 uppercase" title={user.displayName || 'Guest User'}>
                  {(user.displayName || 'G')[0]}
                </div>
              )}
              <button 
                onClick={onLogout} 
                title="Disengage and Logout"
                className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-white/5 border border-transparent hover:border-white/10 rounded-lg transition-colors flex-shrink-0 cursor-pointer"
              >
                <LogOut className="w-4.5 h-4.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between px-2 pt-1 font-sans">
              <div className="flex items-center space-x-2.5 overflow-hidden">
                {user.photoURL ? (
                  <img 
                    src={user.photoURL} 
                    alt="User Profile avatar" 
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full bg-slate-800 border border-white/[0.1] object-cover flex-shrink-0"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-xs font-bold text-blue-400 flex-shrink-0 uppercase">
                    {(user.displayName || 'G')[0]}
                  </div>
                )}
                <div className="overflow-hidden">
                  <div className="text-xs font-bold text-slate-200 truncate">{user.displayName || 'Guest User'}</div>
                  <div className="text-[9px] text-slate-400 font-mono truncate">{user.email || 'offline.mode'}</div>
                </div>
              </div>

              <button 
                onClick={onLogout} 
                title="Disengage and Logout"
                className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-white/5 border border-transparent hover:border-white/10 rounded-lg transition-colors flex-shrink-0 cursor-pointer"
              >
                <LogOut className="w-4.5 h-4.5" />
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
