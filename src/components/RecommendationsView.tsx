import React, { useState } from 'react';
import { 
  Layers, 
  Zap, 
  Check, 
  TrendingUp, 
  DollarSign, 
  Sparkles, 
  Info,
  ShieldAlert
} from 'lucide-react';
import { DecisionQuery } from '../types';

interface RecommendationsViewProps {
  activeDecision: DecisionQuery | null;
}

export default function RecommendationsView({ activeDecision }: RecommendationsViewProps) {
  const [approvedOption, setApprovedOption] = useState<string | null>('opt-a');

  if (!activeDecision) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-slate-50/50 dark:bg-slate-950/20">
        <Layers className="w-12 h-12 text-slate-300 dark:text-slate-700 mb-4 animate-pulse-subtle" />
        <h2 className="font-display font-bold text-lg mb-1">Awaiting Decision Model</h2>
        <p className="text-xs text-slate-400 max-w-sm">
          Run an active query on the Command Console first to synthesize the comparative alternatives and option matrix.
        </p>
      </div>
    );
  }

  // Fallback / default alternatives if not fully populated by server
  const alternatives = activeDecision.explainability?.alternatives || [
    {
      title: "Accelerated Refit Option",
      description: "Immediate exhaust filtration with minimal upfront electrical grid transformations.",
      score: 68,
      cost: "Low",
      impact: "Medium",
      scores: { costEfficiency: 4, environmentalImpact: 2, citizenBenefit: 3, riskLevel: 3, implementationDifficulty: 2 }
    },
    {
      title: "Liquid Hydrogen Corridor",
      description: "Total overhaul of high-capacity mass corridors to clean liquid hydrogen stacks.",
      score: 82,
      cost: "High",
      impact: "High",
      scores: { costEfficiency: 2, environmentalImpact: 5, citizenBenefit: 4, riskLevel: 4, implementationDifficulty: 5 }
    }
  ];

  const optionCards = [
    {
      id: 'opt-a',
      tag: 'Option A (Recommended Pathway)',
      title: 'Phased High-Integration Path',
      description: activeDecision.recommendation.substring(0, 150) + "...",
      cost: 'Medium',
      impact: 'Very High',
      score: 94,
      isRecommended: true,
      scores: {
        costEfficiency: 3,
        environmentalImpact: 5,
        citizenBenefit: 5,
        riskLevel: 2,
        implementationDifficulty: 4
      },
      pro: "Maximizes carbon mitigation index (+98%) and unlocks up to $45M in immediate green infrastructure subsidies.",
      con: "Demands minor municipal debt issuance and requires extensive vocational retraining cycles for local technicians."
    },
    {
      id: 'opt-b',
      tag: 'Option B (Alternative Pathway)',
      title: alternatives[0]?.title || 'Accelerated Refit Model',
      description: alternatives[0]?.description || 'Immediate mechanical exhaust filters installation with negligible upfront grid modifications.',
      cost: alternatives[0]?.cost || 'Low',
      impact: alternatives[0]?.impact || 'Medium',
      score: alternatives[0]?.score || 68,
      isRecommended: false,
      scores: alternatives[0]?.scores || {
        costEfficiency: 4,
        environmentalImpact: 2,
        citizenBenefit: 3,
        riskLevel: 3,
        implementationDifficulty: 2
      },
      pro: "Practically instantaneous timeline footprint, requiring near-zero upfront capital expenditures or public bond votes.",
      con: "Lock-in dependency on diesel combustion corridors; fails to comply with impending federal clean air targets."
    },
    {
      id: 'opt-c',
      tag: 'Option C (Alternative Pathway)',
      title: alternatives[1]?.title || 'Hydrogen Stack Infrastructure',
      description: alternatives[1]?.description || 'Total overhaul of commercial transit corridors to clean liquid hydrogen fuel cell stacks.',
      cost: alternatives[1]?.cost || 'High',
      impact: alternatives[1]?.impact || 'High',
      score: alternatives[1]?.score || 82,
      isRecommended: false,
      scores: alternatives[1]?.scores || {
        costEfficiency: 2,
        environmentalImpact: 5,
        citizenBenefit: 4,
        riskLevel: 4,
        implementationDifficulty: 5
      },
      pro: "Unmatched operational power reserves for extremely cold climates or long-haul suburban mass operations.",
      con: "Prohibitively expensive liquid hydrogen storage equipment; highly volatile transportation supply chain risks."
    }
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 dark:bg-slate-950/20">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/50 dark:border-slate-800/50 pb-5">
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight flex items-center gap-2">
            <Layers className="text-indigo-500 w-6 h-6 animate-pulse-subtle" />
            <span>Smart Recommendation Engine</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-mono">
            Compare active recommendations side-by-side and secure execution paths
          </p>
        </div>
      </div>

      {/* Baseline banner */}
      <div className="border border-indigo-500/10 bg-indigo-500/5 rounded-2xl p-4 flex items-center justify-between text-xs">
        <div className="space-y-0.5">
          <span className="font-mono text-[9px] font-bold text-indigo-600 dark:text-indigo-400 block uppercase tracking-wider">ACTIVE INQUIRY BASELINE:</span>
          <span className="font-semibold text-slate-800 dark:text-slate-200">"{activeDecision.query}"</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-[10px] font-bold text-indigo-600 bg-indigo-500/10 px-2 py-0.5 rounded">
            CONFIDENCE: {activeDecision.confidence}%
          </span>
        </div>
      </div>

      {/* Options Side-By-Side Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 leading-normal">
        {optionCards.map((opt) => {
          const isSelected = approvedOption === opt.id;
          return (
            <div 
              key={opt.id}
              className={`p-6 border rounded-2xl transition-all relative overflow-hidden flex flex-col justify-between ${
                isSelected 
                  ? 'border-emerald-500 bg-emerald-500/5 shadow-md shadow-emerald-500/2' 
                  : opt.isRecommended
                  ? 'border-indigo-500/20 bg-indigo-500/2 hover:border-indigo-500/40 hover:bg-indigo-500/5'
                  : 'border-slate-200 dark:border-slate-800/70 bg-white dark:bg-slate-900/30 hover:border-slate-350 dark:hover:border-slate-700'
              }`}
            >
              {/* Top labels */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`text-[9px] font-mono font-bold uppercase ${opt.isRecommended ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`}>
                    {opt.tag}
                  </span>
                  {isSelected && (
                    <span className="bg-emerald-500 text-white font-mono text-[8px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                      <Check className="w-2 h-2" /> APPROVED
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="font-display font-extrabold text-base text-slate-800 dark:text-slate-100">
                    {opt.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal min-h-[50px]">
                    {opt.description}
                  </p>
                </div>

                {/* Score Indicator Badge */}
                <div className="flex items-center justify-between py-2 border-y border-slate-100 dark:border-slate-800/60 my-2">
                  <span className="text-[11px] text-slate-400 font-mono">Nexora Score:</span>
                  <span className={`font-display font-black text-lg ${opt.score >= 90 ? 'text-emerald-500' : opt.score >= 80 ? 'text-indigo-500' : 'text-amber-500'}`}>
                    {opt.score}/100
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 text-[8px] font-mono font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded">
                    Cost: {opt.cost}
                  </span>
                  <span className="px-2 py-0.5 text-[8px] font-mono font-bold uppercase bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 rounded">
                    Impact: {opt.impact}
                  </span>
                </div>

                {/* Metric Bars */}
                <div className="space-y-2 pt-3">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Metric Breakdown:</span>
                  <div className="space-y-1.5 text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                    
                    {/* Cost Efficiency */}
                    <div className="space-y-0.5">
                      <div className="flex justify-between">
                        <span>Cost Efficiency</span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">{opt.scores.costEfficiency}/5</span>
                      </div>
                      <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-500 rounded-full" style={{ width: `${opt.scores.costEfficiency * 20}%` }} />
                      </div>
                    </div>

                    {/* Environmental Impact */}
                    <div className="space-y-0.5">
                      <div className="flex justify-between">
                        <span>Environmental Impact</span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">{opt.scores.environmentalImpact}/5</span>
                      </div>
                      <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${opt.scores.environmentalImpact * 20}%` }} />
                      </div>
                    </div>

                    {/* Citizen Benefit */}
                    <div className="space-y-0.5">
                      <div className="flex justify-between">
                        <span>Citizen Benefit</span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">{opt.scores.citizenBenefit}/5</span>
                      </div>
                      <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${opt.scores.citizenBenefit * 20}%` }} />
                      </div>
                    </div>

                  </div>
                </div>

                {/* Key Pro and Con */}
                <div className="border-t border-slate-100 dark:border-slate-800/60 pt-4 space-y-3">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono font-bold uppercase text-emerald-600 dark:text-emerald-400 block">KEY ADVANTAGE (PRO):</span>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal font-normal">
                      {opt.pro}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono font-bold uppercase text-red-500 block">KEY VULNERABILITY (CON):</span>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal font-normal">
                      {opt.con}
                    </p>
                  </div>
                </div>

              </div>

              {/* Approve Trigger */}
              <button
                onClick={() => setApprovedOption(opt.id)}
                className={`mt-6 w-full py-2.5 rounded-xl font-display font-bold text-xs tracking-tight transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-500/10' 
                    : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-200 border border-slate-200/50 dark:border-slate-800'
                }`}
              >
                {isSelected ? '✓ APPROVED & QUEUED FOR PROCUREMENT' : 'APPROVE THIS EXECUTION PATHWAY'}
              </button>
            </div>
          );
        })}
      </div>

    </div>
  );
}
