import React, { useState } from 'react';
import { 
  Star, 
  Sparkles, 
  Info, 
  Activity, 
  Settings2,
  CheckCircle,
  HelpCircle,
  TrendingUp
} from 'lucide-react';
import { DecisionQuery } from '../types';

interface DecisionScorecardViewProps {
  activeDecision: DecisionQuery | null;
}

export default function DecisionScorecardView({ activeDecision }: DecisionScorecardViewProps) {
  // Weights (1 to 5 scale) for recalculating the composite index live
  const [weightCost, setWeightCost] = useState(3);
  const [weightEnv, setWeightEnv] = useState(4);
  const [weightCitizen, setWeightCitizen] = useState(5);
  const [weightRisk, setWeightRisk] = useState(3);
  const [weightEase, setWeightEase] = useState(3);

  if (!activeDecision) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-slate-50/50 dark:bg-slate-950/20">
        <Star className="w-12 h-12 text-slate-300 dark:text-slate-700 mb-4 animate-pulse-subtle" />
        <h2 className="font-display font-bold text-lg mb-1">Awaiting Decision Intelligence Model</h2>
        <p className="text-xs text-slate-400 max-w-sm">
          Run an active query on the Command Console first to calibrate the 5-metric composite scorecard.
        </p>
      </div>
    );
  }

  // Calibrate scores
  const costEfficiency = activeDecision.decisionScores?.costEfficiency || 3;
  const environmentalImpact = activeDecision.decisionScores?.environmentalImpact || Math.max(1, Math.min(5, Math.round((activeDecision.sustainabilityScore || 70) / 20)));
  const citizenBenefit = activeDecision.decisionScores?.citizenBenefit || Math.max(1, Math.min(5, Math.round((activeDecision.wellBeingDelta && activeDecision.wellBeingDelta > 0) ? activeDecision.wellBeingDelta * 3 : 3)));
  const riskLevel = activeDecision.decisionScores?.riskLevel || Math.max(1, Math.min(5, Math.round((activeDecision.riskScore || 30) / 20)));
  const implementationDifficulty = activeDecision.decisionScores?.implementationDifficulty || 4;

  const scoreMetrics = [
    { label: "Cost Efficiency", raw: costEfficiency, weight: weightCost, setWeight: setWeightCost, color: "text-amber-500", barColor: "bg-amber-500" },
    { label: "Environmental Impact", raw: environmentalImpact, weight: weightEnv, setWeight: setWeightEnv, color: "text-emerald-500", barColor: "bg-emerald-500" },
    { label: "Citizen Benefit", raw: citizenBenefit, weight: weightCitizen, setWeight: setWeightCitizen, color: "text-indigo-500", barColor: "bg-indigo-500" },
    { label: "Risk Mitigation (Inverse)", raw: 6 - riskLevel, weight: weightRisk, setWeight: setWeightRisk, color: "text-rose-500", barColor: "bg-rose-500" },
    { label: "Implementation Ease (Inverse)", raw: 6 - implementationDifficulty, weight: weightEase, setWeight: setWeightEase, color: "text-sky-500", barColor: "bg-sky-500" },
  ];

  // Calculate live composite weighted score
  const totalWeight = weightCost + weightEnv + weightCitizen + weightRisk + weightEase;
  const weightedSum = (costEfficiency * weightCost) + 
                      (environmentalImpact * weightEnv) + 
                      (citizenBenefit * weightCitizen) + 
                      ((6 - riskLevel) * weightRisk) + 
                      ((6 - implementationDifficulty) * weightEase);
  
  const compositeIndex = (weightedSum / totalWeight).toFixed(2);

  // Qualitative rank description based on compositeIndex
  const getQualitativeVerdict = (score: number) => {
    if (score >= 4.5) return { text: "Outstanding Strategic Fit", style: "text-emerald-500 border-emerald-500/20 bg-emerald-500/5" };
    if (score >= 3.8) return { text: "Strong Strategic Alignment", style: "text-indigo-500 border-indigo-500/20 bg-indigo-500/5" };
    if (score >= 2.8) return { text: "Viable / Moderately Balanced", style: "text-amber-500 border-amber-500/20 bg-amber-500/5" };
    return { text: "High Vulnerability Path", style: "text-rose-500 border-rose-500/20 bg-rose-500/5" };
  };

  const verdict = getQualitativeVerdict(parseFloat(compositeIndex));

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 dark:bg-slate-950/20">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/50 dark:border-slate-800/50 pb-5">
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight flex items-center gap-2">
            <Star className="text-amber-500 fill-amber-500 w-6 h-6 animate-pulse-subtle" />
            <span>AI Composite Decision Scorecard</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-mono">
            Granular 5-star scoring and interactive stakeholder weighting
          </p>
        </div>
      </div>

      {/* Query Banner */}
      <div className="border border-slate-200 dark:border-slate-800 rounded-2xl p-5 bg-white dark:bg-slate-900/30 shadow-sm leading-relaxed text-xs sm:text-sm">
        <span className="font-mono text-[9px] font-bold text-slate-400 block mb-1">SCORECARD EVALUATION BASELINE:</span>
        <span className="font-semibold text-slate-800 dark:text-slate-200">"{activeDecision.query}"</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 leading-normal">
        
        {/* Left Side (Col 1 & 2): 5 Star metrics + weighted calculator */}
        <div className="lg:col-span-2 space-y-6">
          <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 bg-white dark:bg-slate-900/30 shadow-sm space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-900 pb-3">
              <Settings2 className="w-4.5 h-4.5 text-indigo-500" />
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-slate-800 dark:text-slate-100">
                Calibrate Star Metrics & Criteria Weighting
              </h3>
            </div>

            <div className="space-y-6">
              {scoreMetrics.map((m, idx) => (
                <div key={idx} className="space-y-2 pb-5 border-b border-slate-100/50 dark:border-slate-900/40 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-sm text-slate-800 dark:text-slate-200 block">{m.label}</span>
                      <span className="text-[10px] text-slate-400 font-mono">Current performance: {m.raw}/5 Stars</span>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      {/* Star icons */}
                      <div className="flex gap-0.5 bg-slate-50 dark:bg-slate-950/40 px-2 py-1 rounded-lg border border-slate-150 dark:border-slate-850">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star} 
                            className={`w-4.5 h-4.5 ${star <= m.raw ? `${m.color} fill-current` : 'text-slate-200 dark:text-slate-800'}`} 
                          />
                        ))}
                      </div>

                      {/* Weight slider label */}
                      <div className="text-right w-20">
                        <span className="text-[9px] font-mono text-indigo-400 block uppercase">Weight factor</span>
                        <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-xs">{m.weight}x multiplier</span>
                      </div>
                    </div>
                  </div>

                  {/* Weight Slider */}
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-slate-400 font-mono">Low Priority</span>
                    <input
                      type="range"
                      min="1"
                      max="5"
                      value={m.weight}
                      onChange={(e) => m.setWeight(parseInt(e.target.value))}
                      className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 focus:outline-none"
                    />
                    <span className="text-[10px] text-indigo-400 font-mono">Critical</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side (Col 3): Live recalculated weighted composite index */}
        <div className="space-y-6">
          
          <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 bg-white dark:bg-slate-900/30 shadow-sm text-center space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl" />
            
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                NEXORA COMPOSITE INDEX
              </span>
              <p className="text-xs text-slate-400 max-w-[200px] mx-auto leading-normal">
                Live calculated average weighted score based on your stakeholder preferences.
              </p>
            </div>

            {/* Giant score display */}
            <div className="inline-flex flex-col items-center justify-center p-8 bg-indigo-500/5 border border-indigo-500/15 rounded-full w-40 h-40 mx-auto relative shadow-inner">
              <span className="font-display font-black text-4xl text-indigo-600 dark:text-indigo-400 tracking-tighter leading-none">
                {compositeIndex}
              </span>
              <span className="font-mono text-[10px] text-slate-400 font-bold mt-1.5 uppercase tracking-wider">
                out of 5.0
              </span>
            </div>

            {/* Qualitative Verdict Badges */}
            <div className={`p-4 border rounded-xl text-center space-y-1.5 ${verdict.style}`}>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest block">Stakeholder Rank</span>
              <span className="font-display font-bold text-sm tracking-tight block">
                {verdict.text}
              </span>
            </div>

            {/* Micro details */}
            <div className="divide-y divide-slate-100 dark:divide-slate-900/60 text-[11px] text-slate-400 pt-2 space-y-2">
              <div className="flex justify-between items-center pt-2">
                <span>Weighted Sum:</span>
                <span className="font-mono font-bold text-slate-700 dark:text-slate-300">{weightedSum}</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span>Total Multipliers:</span>
                <span className="font-mono font-bold text-slate-700 dark:text-slate-300">{totalWeight}x</span>
              </div>
            </div>

          </div>

          <div className="border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-5 bg-white/40 dark:bg-slate-900/10 space-y-3">
            <h4 className="font-display font-bold text-xs flex items-center gap-1.5 text-slate-600 dark:text-slate-400 uppercase tracking-wide">
              <Activity className="w-4 h-4 text-indigo-500" />
              <span>How are weights applied?</span>
            </h4>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Different administrations place varying importance on factors. Adjusting the multipliers above recalculates the weighted mathematical mean of the star scores. For example, if minimizing environment impact is your primary mandate, slide Environmental Impact to <strong>5 (Critical)</strong> to let it heavily drive the composite verdict.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
