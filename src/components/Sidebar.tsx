import React from 'react';
import { 
  Cpu, 
  LayoutDashboard, 
  TrendingUp, 
  Layers, 
  Info, 
  Library, 
  FileSpreadsheet, 
  Star,
  LogOut, 
  Sun, 
  Moon, 
  CloudCheck,
  CloudAlert
} from 'lucide-react';

export type ViewType = 
  | 'dashboard' 
  | 'simulator' 
  | 'recommendations' 
  | 'explainability' 
  | 'history' 
  | 'reports' 
  | 'scorecard';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  orgName: string;
  email: string;
  isDark: boolean;
  onThemeToggle: () => void;
  onLogOut: () => void;
  dbConnected: boolean;
}

export default function Sidebar({ 
  currentView, 
  onViewChange, 
  orgName, 
  email, 
  isDark, 
  onThemeToggle, 
  onLogOut,
  dbConnected
}: SidebarProps) {
  
  const navItems = [
    { id: 'dashboard', label: 'AI Decision Assistant', icon: LayoutDashboard, category: 'DECISION ENGINE' },
    { id: 'simulator', label: 'Future Impact Simulator', icon: TrendingUp, category: 'DECISION ENGINE' },
    { id: 'recommendations', label: 'Smart Recommendation Engine', icon: Layers, category: 'DECISION ENGINE' },
    { id: 'explainability', label: 'Explainability AI', icon: Info, category: 'AUDIT & COMPLIANCE' },
    { id: 'history', label: 'Decision History', icon: Library, category: 'AUDIT & COMPLIANCE' },
    { id: 'reports', label: 'AI Report Generator', icon: FileSpreadsheet, category: 'EXECUTIVE TRANSCRIPTS' },
    { id: 'scorecard', label: 'Decision Scorecard', icon: Star, category: 'EXECUTIVE TRANSCRIPTS' },
  ] as const;

  // Group items by category
  const categories = ['DECISION ENGINE', 'AUDIT & COMPLIANCE', 'EXECUTIVE TRANSCRIPTS'] as const;

  return (
    <aside className="w-64 border-r border-slate-900 bg-slate-950 flex flex-col h-full shrink-0 select-none z-10 transition-colors duration-300">
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 gap-2.5 border-b border-slate-900">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-sm shadow-indigo-500/20">
          <Cpu className="w-4.5 h-4.5 animate-pulse-subtle" />
        </div>
        <div className="flex flex-col">
          <span className="font-display font-extrabold text-base tracking-tight leading-none bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            NEXORA
          </span>
          <span className="text-[9px] font-mono uppercase tracking-widest text-slate-500 mt-1">DECISION INTEL</span>
        </div>
      </div>

      {/* User Info Capsule */}
      <div className="px-4 py-3 mx-3 my-3 rounded-xl border border-slate-900 bg-slate-900/40 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-indigo-950/50 border border-indigo-800/40 flex items-center justify-center text-indigo-400 font-display font-bold text-xs">
          {orgName.substring(0, 2).toUpperCase()}
        </div>
        <div className="flex flex-col min-w-0 flex-1">
          <span className="text-xs font-semibold text-slate-200 truncate">{orgName}</span>
          <span className="text-[10px] text-slate-500 truncate">{email}</span>
        </div>
      </div>

      {/* Navigation Items grouped by category */}
      <div className="flex-1 overflow-y-auto px-3 space-y-4 py-2">
        {categories.map((cat) => {
          const items = navItems.filter((item) => item.category === cat);
          if (items.length === 0) return null;

          return (
            <div key={cat} className="space-y-1">
              <h4 className="text-[10px] font-mono font-semibold tracking-widest text-slate-500 px-3 uppercase mb-1">
                {cat}
              </h4>
              {items.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onViewChange(item.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg cursor-pointer transition-all ${
                      isActive 
                        ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/25' 
                        : 'text-slate-400 hover:bg-slate-900/50 hover:text-slate-250 border border-transparent'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-indigo-400' : 'text-slate-500'}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* System Status Indicators & Actions */}
      <div className="p-3 border-t border-slate-900 space-y-2">
        {/* Database connection status bar */}
        <div className="flex items-center justify-between px-3 py-1.5 rounded-lg text-[10px] font-mono border border-indigo-950 bg-indigo-950/20">
          <span className="text-indigo-400/80">Database:</span>
          {dbConnected ? (
            <div className="flex items-center gap-1 text-emerald-400 font-semibold">
              <CloudCheck className="w-3.5 h-3.5" />
              <span>CONNECTED</span>
            </div>
          ) : (
            <div className="flex items-center gap-1 text-amber-400 font-semibold animate-pulse-subtle">
              <CloudAlert className="w-3.5 h-3.5" />
              <span>OFFLINE</span>
            </div>
          )}
        </div>

        {/* Theme and Logout toggles */}
        <div className="grid grid-cols-2 gap-1.5">
          <button
            onClick={onThemeToggle}
            className="flex items-center justify-center gap-1 px-2 py-2 text-xs font-semibold text-slate-400 hover:text-slate-100 bg-slate-900/50 hover:bg-slate-900 border border-slate-900 rounded-lg cursor-pointer transition-colors"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-400" />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            onClick={onLogOut}
            className="flex items-center justify-center gap-1 px-2 py-2 text-xs font-semibold text-red-400 hover:text-red-200 bg-red-950/10 hover:bg-red-950/20 border border-red-950/20 rounded-lg cursor-pointer transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
