import React from 'react';
import { 
  Info, 
  HelpCircle, 
  ShieldAlert, 
  CheckCircle, 
  ListOrdered,
  Scale,
  Globe2,
  TrendingUp,
  Brain
} from 'lucide-react';
import { DecisionQuery } from '../types';

interface ExplainabilityViewProps {
  activeDecision: DecisionQuery | null;
}

export default function ExplainabilityView({ activeDecision }: ExplainabilityViewProps) {

  if (!activeDecision) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-slate-50/50 dark:bg-slate-950/20">
        <Info className="w-12 h-12 text-slate-300 dark:text-slate-700 mb-4 animate-pulse-subtle" />
        <h2 className="font-display font-bold text-lg mb-1">Awaiting Decision Intelligence Model</h2>
        <p className="text-xs text-slate-400 max-w-sm">
          Run an active query on the Command Console first to synthesize the Explainability audit parameters.
        </p>
      </div>
    );
  }

  const exp = activeDecision.explainability || {
    evidence: [],
    confidenceFactors: [],
    risksIdentified: [],
    alternatives: [],
    tradeOffs: [],
    sustainabilityReport: '',
    ethicalAssessment: ''
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 dark:bg-slate-950/20">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/50 dark:border-slate-800/50 pb-5">
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight flex items-center gap-2">
            <Info className="text-indigo-500 w-6 h-6" />
            <span>Explainability & Compliance Audit</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-mono">
            Full compliance logs, trade-offs, and ethical scores
          </p>
        </div>
      </div>

      {/* Query Banner */}
      <div className="border border-indigo-500/10 bg-indigo-500/5 rounded-xl p-5 text-sm leading-relaxed">
        <span className="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400 block mb-1">
          DECISION BASELINE UNDER AUDIT:
        </span>
        <span className="font-semibold text-slate-800 dark:text-slate-200">
          "{activeDecision.query}"
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 leading-normal text-xs">
        
        {/* Column 1 & 2: Evidence, Alternatives, Trade-offs */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Scientific Evidence & Clinical studies */}
          <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 bg-white dark:bg-slate-900/30 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-base flex items-center gap-2 text-slate-700 dark:text-slate-200">
              <ListOrdered className="text-indigo-500 w-4.5 h-4.5" />
              <span>Socio-Economic & Scientific Evidence</span>
            </h3>
            <ul className="space-y-3 pl-4 list-decimal text-slate-500 dark:text-slate-400 text-xs sm:text-sm">
              {exp.evidence.map((ev, idx) => (
                <li key={idx} className="leading-relaxed font-normal">{ev}</li>
              ))}
            </ul>
          </div>

          {/* Trade-Off Matrix */}
          <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 bg-white dark:bg-slate-900/30 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-base flex items-center gap-2 text-slate-700 dark:text-slate-200">
              <Scale className="text-indigo-500 w-4.5 h-4.5" />
              <span>Multi-Dimensional Trade-Off Matrix</span>
            </h3>
            
            <div className="border border-slate-150 dark:border-slate-800/60 rounded-xl overflow-hidden">
              <div className="grid grid-cols-3 gap-2 bg-slate-50 dark:bg-slate-950/40 border-b border-slate-150 dark:border-slate-800/60 p-3 font-mono font-bold text-[9px] uppercase tracking-wider text-slate-400">
                <span>Assessment Dimension</span>
                <span>Pro / Positive Outcome</span>
                <span>Con / Downstream Vulnerability</span>
              </div>
              <div className="divide-y divide-slate-150 dark:divide-slate-800/60">
                {exp.tradeOffs.map((to, idx) => (
                  <div key={idx} className="grid grid-cols-3 gap-2 p-3.5 text-xs">
                    <span className="font-bold text-slate-800 dark:text-slate-200">{to.factor}</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-normal">{to.pro}</span>
                    <span className="text-red-500 dark:text-red-400 font-normal">{to.con}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Alternative Scenarios Evaluator */}
          <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 bg-white dark:bg-slate-900/30 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-base flex items-center gap-2 text-slate-700 dark:text-slate-200">
              <TrendingUp className="text-indigo-500 w-4.5 h-4.5" />
              <span>Evaluated Alternative Paths</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {exp.alternatives.map((alt, idx) => (
                <div key={idx} className="p-4 border border-slate-150 dark:border-slate-800/50 rounded-xl bg-slate-50/50 dark:bg-slate-900/10">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-slate-800 dark:text-slate-200 leading-tight">{alt.title}</span>
                    <span className="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/20 px-2 py-0.5 rounded">
                      {alt.score}/100
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-normal">
                    {alt.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Column 3: Ecological Index, Ethics Index, Risk Warnings */}
        <div className="space-y-6">
          
          {/* Eco-Resilience Card */}
          <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-5 bg-white dark:bg-slate-900/30 space-y-3">
            <div className="flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-emerald-500 shrink-0" />
              <h3 className="font-display font-bold text-sm text-slate-700 dark:text-slate-200">Sustainability & Climate Index</h3>
            </div>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-[11px]">
              {exp.sustainabilityReport}
            </p>
          </div>

          {/* Ethics Assurance Card */}
          <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-5 bg-white dark:bg-slate-900/30 space-y-3">
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 text-indigo-500 shrink-0" />
              <h3 className="font-display font-bold text-sm text-slate-700 dark:text-slate-200">Ethical Audit Assessment</h3>
            </div>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-[11px]">
              {exp.ethicalAssessment}
            </p>
          </div>

          {/* Critical Risk checklist */}
          <div className="border border-red-500/10 bg-red-500/5 rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-red-500 shrink-0" />
              <h3 className="font-display font-bold text-sm text-red-600 dark:text-red-400">Critical Risks Flagged</h3>
            </div>
            
            <div className="space-y-3">
              {exp.risksIdentified.map((risk, idx) => (
                <div key={idx} className="flex gap-2.5">
                  <CheckCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-300 leading-tight block mb-0.5">Vulnerability #{idx+1}</span>
                    <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">{risk}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
