import React, { useState } from 'react';
import { 
  Library, 
  HelpCircle, 
  Check, 
  ArrowRight, 
  Clock, 
  Sparkles, 
  TrendingUp, 
  TrendingDown, 
  X,
  FileSpreadsheet
} from 'lucide-react';
import { DecisionQuery } from '../types';

interface DecisionHistoryViewProps {
  activeDecision: DecisionQuery | null;
  onSelectDecision: (decision: DecisionQuery) => void;
  historyList: DecisionQuery[];
}

export default function DecisionHistoryView({ activeDecision, onSelectDecision, historyList }: DecisionHistoryViewProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleSelectForCompare = (id: string) => {
    setSelectedIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(x => x !== id);
      }
      if (prev.length >= 3) {
        // limit to max 3 items for side-by-side comparison
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const getMetricColor = (val: number, type: 'risk' | 'standard') => {
    if (type === 'risk') {
      return val > 50 ? 'text-red-500' : val > 30 ? 'text-amber-500' : 'text-emerald-500';
    }
    return val >= 85 ? 'text-emerald-500' : val >= 70 ? 'text-indigo-500' : 'text-amber-500';
  };

  const comparedItems = historyList.filter(item => selectedIds.includes(item.id));

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 dark:bg-slate-950/20">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/50 dark:border-slate-800/50 pb-5">
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight flex items-center gap-2">
            <Library className="text-indigo-500 w-6 h-6 animate-pulse-subtle" />
            <span>Decision History & Comparison</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-mono">
            Compare active and historical decisions side-by-side across principal criteria
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 leading-normal">
        
        {/* Left Side - Past Decisions Directory */}
        <div className="lg:col-span-1 space-y-4">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
            HISTORICAL DECISION LOGS
          </span>

          <div className="space-y-2.5">
            {historyList.map((run) => {
              const isComparing = selectedIds.includes(run.id);
              const isActive = activeDecision?.id === run.id;

              return (
                <div
                  key={run.id}
                  className={`p-4 border rounded-xl transition-all text-left relative overflow-hidden group ${
                    isActive 
                      ? 'border-indigo-500 bg-indigo-500/5' 
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/30'
                  }`}
                >
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">
                      ID: {run.id.toUpperCase()}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => toggleSelectForCompare(run.id)}
                        className={`px-2 py-0.5 rounded font-mono text-[9px] font-bold transition-colors cursor-pointer ${
                          isComparing 
                            ? 'bg-amber-500 text-slate-950 hover:bg-amber-600' 
                            : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-slate-500'
                        }`}
                      >
                        {isComparing ? 'COMPARING ✓' : '+ COMPARE'}
                      </button>
                    </div>
                  </div>

                  <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100 mb-2 leading-tight group-hover:text-indigo-500 transition-colors">
                    {run.query}
                  </h4>

                  <p className="text-[11px] text-slate-400 font-normal line-clamp-2 leading-relaxed">
                    {run.recommendation}
                  </p>

                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-100 dark:border-slate-800/60 text-[10px] text-slate-400">
                    <span className="font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3 text-indigo-400" />
                      {new Date(run.timestamp).toLocaleDateString()}
                    </span>
                    <button
                      onClick={() => onSelectDecision(run)}
                      className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
                    >
                      <span>Load session</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side - Comparative Workbench */}
        <div className="lg:col-span-2 space-y-6">
          <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 bg-white dark:bg-slate-900/30 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-indigo-500" />
                <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-200">
                  Decision Criteria Matrix Workbench
                </h3>
              </div>
              <span className="text-[9px] font-mono font-bold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full uppercase tracking-wider shrink-0">
                {selectedIds.length} select (Max 3)
              </span>
            </div>

            {selectedIds.length === 0 ? (
              <div className="py-16 text-center flex flex-col items-center justify-center space-y-3">
                <Library className="w-12 h-12 text-slate-300 dark:text-slate-700 animate-pulse-subtle" />
                <p className="text-xs text-slate-400 max-w-sm leading-normal">
                  Select up to 3 historical decisions from the sidebar registry to deploy dynamic comparative metrics side-by-side.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                
                {/* Active side-by-side items preview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {comparedItems.map(item => (
                    <div key={item.id} className="p-4 border border-amber-500/20 bg-amber-500/3 dark:bg-amber-500/1 rounded-xl relative">
                      <button 
                        onClick={() => toggleSelectForCompare(item.id)}
                        className="absolute top-2 right-2 p-1 text-slate-400 hover:text-slate-100 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono text-[9px] font-bold text-slate-400 uppercase">RUN ID: {item.id}</span>
                      <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100 mt-1 leading-tight line-clamp-2">
                        {item.query}
                      </h4>
                    </div>
                  ))}
                </div>

                {/* Criteria matrix table */}
                <div className="border border-slate-150 dark:border-slate-800/60 rounded-xl overflow-hidden">
                  
                  {/* Table Header */}
                  <div className="grid grid-cols-4 gap-2 bg-slate-50 dark:bg-slate-950/40 border-b border-slate-150 dark:border-slate-800/60 p-3.5 font-mono font-bold text-[9px] uppercase tracking-wider text-slate-400">
                    <span>Performance Area</span>
                    {comparedItems.map(item => (
                      <span key={item.id} className="truncate text-center">ID: {item.id.toUpperCase()}</span>
                    ))}
                    {Array.from({ length: 3 - comparedItems.length }).map((_, i) => (
                      <span key={i} className="text-slate-600 dark:text-slate-800 text-center">[ Empty Slot ]</span>
                    ))}
                  </div>

                  <div className="divide-y divide-slate-150 dark:divide-slate-800/60 text-xs text-slate-600 dark:text-slate-300">
                    
                    {/* Confidence Score */}
                    <div className="grid grid-cols-4 gap-2 p-4 items-center">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">Confidence Level</span>
                      {comparedItems.map(item => (
                        <span key={item.id} className={`font-mono font-bold text-center ${getMetricColor(item.confidence, 'standard')}`}>
                          {item.confidence}%
                        </span>
                      ))}
                      {Array.from({ length: 3 - comparedItems.length }).map((_, i) => (
                        <span key={i} className="text-center text-slate-600">-</span>
                      ))}
                    </div>

                    {/* Risk Index */}
                    <div className="grid grid-cols-4 gap-2 p-4 items-center">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">Risk Vulnerability</span>
                      {comparedItems.map(item => (
                        <span key={item.id} className={`font-mono font-bold text-center ${getMetricColor(item.riskScore, 'risk')}`}>
                          {item.riskScore}%
                        </span>
                      ))}
                      {Array.from({ length: 3 - comparedItems.length }).map((_, i) => (
                        <span key={i} className="text-center text-slate-600">-</span>
                      ))}
                    </div>

                    {/* Well-Being Delta */}
                    <div className="grid grid-cols-4 gap-2 p-4 items-center">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">Community Well-Being</span>
                      {comparedItems.map(item => (
                        <span key={item.id} className="font-mono font-bold text-center text-emerald-500">
                          {item.wellBeingDelta >= 0 ? '+' : ''}{item.wellBeingDelta}%
                        </span>
                      ))}
                      {Array.from({ length: 3 - comparedItems.length }).map((_, i) => (
                        <span key={i} className="text-center text-slate-600">-</span>
                      ))}
                    </div>

                    {/* Sustainability Score */}
                    <div className="grid grid-cols-4 gap-2 p-4 items-center">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">Eco-Sustainability</span>
                      {comparedItems.map(item => (
                        <span key={item.id} className={`font-mono font-bold text-center ${getMetricColor(item.sustainabilityScore, 'standard')}`}>
                          {item.sustainabilityScore}/100
                        </span>
                      ))}
                      {Array.from({ length: 3 - comparedItems.length }).map((_, i) => (
                        <span key={i} className="text-center text-slate-600">-</span>
                      ))}
                    </div>

                    {/* Ethical Score */}
                    <div className="grid grid-cols-4 gap-2 p-4 items-center">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">Ethical Sourcing score</span>
                      {comparedItems.map(item => (
                        <span key={item.id} className={`font-mono font-bold text-center ${getMetricColor(item.ethicalScore, 'standard')}`}>
                          {item.ethicalScore}/100
                        </span>
                      ))}
                      {Array.from({ length: 3 - comparedItems.length }).map((_, i) => (
                        <span key={i} className="text-center text-slate-600">-</span>
                      ))}
                    </div>

                    {/* Decision Score Composite card */}
                    <div className="grid grid-cols-4 gap-2 p-4 items-center bg-slate-50/50 dark:bg-slate-900/10">
                      <span className="font-semibold text-slate-800 dark:text-slate-100">Cost Efficiency Star Metric</span>
                      {comparedItems.map(item => {
                        const stars = item.decisionScores?.costEfficiency || 3;
                        return (
                          <span key={item.id} className="font-mono font-bold text-center text-amber-500">
                            {stars}/5 Stars
                          </span>
                        );
                      })}
                      {Array.from({ length: 3 - comparedItems.length }).map((_, i) => (
                        <span key={i} className="text-center text-slate-600">-</span>
                      ))}
                    </div>

                  </div>
                </div>

                <div className="p-4 border border-indigo-500/10 bg-indigo-500/5 rounded-xl text-slate-400 text-[11px] leading-relaxed flex items-start gap-2 font-normal">
                  <Sparkles className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5 animate-pulse-subtle" />
                  <span>
                    Select any decision and click <strong>"Load session"</strong> in the directory column to restore active timelines, sandbox models, compliance audit sheets, and action roadmaps.
                  </span>
                </div>

              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
