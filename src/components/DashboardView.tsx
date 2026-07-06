import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  Brain, 
  ShieldAlert, 
  Globe2, 
  Scale, 
  HeartHandshake, 
  Loader2,
  HelpCircle,
  TrendingUp,
  Cpu,
  Star,
  Check,
  Zap,
  Info,
  Layers
} from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { DecisionQuery } from '../types';
import { PRESET_QUERIES } from '../data';

interface DashboardViewProps {
  queryInput: string;
  setQueryInput: (val: string) => void;
  isLoading: boolean;
  activeDecision: DecisionQuery | null;
  onRunAnalysis: (queryText: string, isPreset?: boolean, presetId?: string) => void;
  orgName: string;
}

export default function DashboardView({
  queryInput,
  setQueryInput,
  isLoading,
  activeDecision,
  onRunAnalysis,
  orgName
}: DashboardViewProps) {

  const [loadingStep, setLoadingStep] = useState<number>(0);
  const [approvedOption, setApprovedOption] = useState<string | null>(null);

  const cognitiveSteps = [
    { title: "Retrieving Knowledge Matrix", desc: "Executing RAG pipelines on municipal archives & BigQuery telemetry pools..." },
    { title: "Simulating Multi-Agent Friction", desc: "Debating urban, economic, clinical, and ethical models across neural delegates..." },
    { title: "Projecting Multi-Year Timelines", desc: "Running Monte Carlo path simulations to isolate downstream butterfly effects..." },
    { title: "Hardening Ethical Guards", desc: "Verifying resource accessibility bounds and synthesizing executive decision briefs..." }
  ];

  useEffect(() => {
    let interval: any;
    if (isLoading) {
      setLoadingStep(0);
      setApprovedOption(null);
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev < 3 ? prev + 1 : prev));
      }, 1600);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handlePresetClick = (q: typeof PRESET_QUERIES[0]) => {
    setQueryInput(q.query);
    onRunAnalysis(q.query, true, q.id);
  };

  // Setup radar data for comparing indices if activeDecision exists
  const radarData = activeDecision ? [
    { subject: 'Confidence', value: activeDecision.confidence, fullMark: 100 },
    { subject: 'Risk Reduction', value: 100 - activeDecision.riskScore, fullMark: 100 },
    { subject: 'Sustainability', value: activeDecision.sustainabilityScore, fullMark: 100 },
    { subject: 'Ethical Score', value: activeDecision.ethicalScore, fullMark: 100 },
    { subject: 'Well-Being Impact', value: Math.min(100, activeDecision.wellBeingDelta * 5), fullMark: 100 },
  ] : [];

  // Setup bar chart data based on scenario probabilities
  const barData = activeDecision?.scenarios ? activeDecision.scenarios.map(sc => ({
    name: sc.name.substring(0, 16) + '...',
    Probability: sc.probability,
    'Well-Being': sc.wellBeingScore,
  })) : [];

  // Calibrate 5 decision scores (out of 5 stars) for Feature 7 Scorecard
  const costEfficiency = activeDecision?.decisionScores?.costEfficiency || 3;
  const environmentalImpact = activeDecision?.decisionScores?.environmentalImpact || Math.max(1, Math.min(5, Math.round((activeDecision?.sustainabilityScore || 70) / 20)));
  const citizenBenefit = activeDecision?.decisionScores?.citizenBenefit || Math.max(1, Math.min(5, Math.round((activeDecision?.wellBeingDelta && activeDecision.wellBeingDelta > 0) ? activeDecision.wellBeingDelta * 3 : 3)));
  const riskLevel = activeDecision?.decisionScores?.riskLevel || Math.max(1, Math.min(5, Math.round((activeDecision?.riskScore || 30) / 20)));
  const implementationDifficulty = activeDecision?.decisionScores?.implementationDifficulty || 4;

  const scoreMetrics = [
    { label: "Cost Efficiency", value: costEfficiency, color: "text-amber-500", barColor: "bg-amber-500" },
    { label: "Environmental Impact", value: environmentalImpact, color: "text-emerald-500", barColor: "bg-emerald-500" },
    { label: "Citizen Benefit", value: citizenBenefit, color: "text-indigo-500", barColor: "bg-indigo-500" },
    { label: "Risk Level (Inverse)", value: 6 - riskLevel, color: "text-rose-500", barColor: "bg-rose-500" },
    { label: "Implementation Ease", value: 6 - implementationDifficulty, color: "text-sky-500", barColor: "bg-sky-500" },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 dark:bg-slate-950/20">
      
      {/* Dynamic welcome header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/50 dark:border-slate-800/50 pb-5">
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight">
            Decision Control Center
          </h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-mono">
            Active workspace: <span className="font-semibold text-indigo-600 dark:text-indigo-400">{orgName}</span>
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-150/40 dark:border-indigo-900/30 px-3 py-1.5 rounded-lg text-indigo-600 dark:text-indigo-400">
          <Brain className="w-3.5 h-3.5" />
          <span>Nexora Cognitive Agent Engine Active</span>
        </div>
      </div>

      {/* Main input query panel */}
      <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 bg-white dark:bg-slate-900/50 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl" />
        
        <h2 className="font-display font-bold text-lg mb-2 flex items-center gap-2">
          <Sparkles className="text-indigo-500 w-5 h-5 animate-pulse-subtle" />
          <span>Formulate High-Stake Query</span>
        </h2>
        <p className="text-slate-400 text-xs mb-4">
          Submit policy strategies, public capital investments, or resource expansions. Nexora decomposes multi-agent arguments, timelines, and ethics.
        </p>

        <form onSubmit={(e) => { e.preventDefault(); if (queryInput.trim()) onRunAnalysis(queryInput); }} className="space-y-4">
          <div className="relative">
            <textarea
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              disabled={isLoading}
              rows={3}
              placeholder="e.g. Should we approve a regional smart grid investment that redirects surplus micro-generation energy to cooling centers during high heatwaves?"
              className="w-full border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 rounded-xl p-4 pr-12 focus:border-indigo-500/50 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm placeholder:text-slate-400 resize-none leading-relaxed transition-all"
            />
            <button
              type="submit"
              disabled={isLoading || !queryInput.trim()}
              className="absolute bottom-4 right-4 w-9 h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-250 disabled:dark:bg-slate-800 text-white flex items-center justify-center transition-all cursor-pointer shadow-sm hover:shadow-md"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Preset templates carousel */}
          <div>
            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-400 block mb-2">
              Or analyze preset enterprise profiles:
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {PRESET_QUERIES.map((p) => (
                <div
                   key={p.id}
                  onClick={() => !isLoading && handlePresetClick(p)}
                  className="p-3 border border-slate-150 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/20 hover:bg-white dark:hover:bg-slate-900 hover:border-indigo-500/40 dark:hover:border-indigo-400/40 rounded-xl cursor-pointer text-left transition-all"
                >
                  <div className="text-[9px] font-mono uppercase text-indigo-600 dark:text-indigo-400 font-semibold mb-0.5">
                    {p.category}
                  </div>
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                    {p.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </form>
      </div>

      {/* Loading state indicator with staggered cognitive steps */}
      {isLoading && (
        <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-8 bg-white dark:bg-slate-900/40 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800/60 pb-4">
            <div className="flex items-center gap-3">
              <Loader2 className="w-5 h-5 text-indigo-500 animate-spin shrink-0" />
              <div>
                <h3 className="font-display font-bold text-base">Synthesizing Decision Intelligence Matrix</h3>
                <p className="text-[11px] text-slate-400 mt-0.5 font-mono uppercase tracking-wider">
                  Reasoning Stage {loadingStep + 1} of 4 — {Math.round((loadingStep + 1) * 25)}% Complete
                </p>
              </div>
            </div>
            {/* Dynamic mini progress bar */}
            <div className="w-32 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden shrink-0">
              <div 
                className="h-full bg-indigo-600 rounded-full transition-all duration-500" 
                style={{ width: `${(loadingStep + 1) * 25}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {cognitiveSteps.map((step, idx) => {
              const isCompleted = idx < loadingStep;
              const isActive = idx === loadingStep;
              const isUpcoming = idx > loadingStep;

              return (
                <div 
                  key={idx} 
                  className={`p-4 border rounded-xl text-left transition-all space-y-2 ${
                    isActive 
                      ? 'border-indigo-500/40 bg-indigo-500/5 shadow-sm' 
                      : isCompleted 
                        ? 'border-emerald-500/10 bg-emerald-500/2 dark:bg-emerald-500/1 text-slate-500' 
                        : 'border-slate-150 dark:border-slate-800/50 bg-slate-50/10 opacity-40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                      STEP 0{idx + 1}
                    </span>
                    {isCompleted ? (
                      <span className="w-4.5 h-4.5 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-[10px] font-bold">✓</span>
                    ) : isActive ? (
                      <Loader2 className="w-3.5 h-3.5 text-indigo-500 animate-spin" />
                    ) : (
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                    )}
                  </div>
                  <h4 className={`text-xs font-bold leading-tight ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-800 dark:text-slate-200'}`}>
                    {step.title}
                  </h4>
                  <p className="text-[10px] text-slate-400 leading-normal">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Active assessment dashboard */}
      {!isLoading && activeDecision && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main synthesis results - spans 2 columns on desktop */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Top synthesis recommendation */}
            <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 bg-white dark:bg-slate-900/40 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-2 h-full bg-indigo-600" />
              <div className="flex items-center gap-2 mb-4">
                <Brain className="w-5 h-5 text-indigo-600" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  EXECUTIVE INTEGRATED RECOMMENDATION
                </span>
              </div>
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                {activeDecision.recommendation}
              </p>
            </div>

            {/* Quick KPI indicators grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              {/* Confidence Indicator */}
              <div className="border border-slate-200/50 dark:border-slate-800/50 rounded-xl p-4 bg-white dark:bg-slate-900/30">
                <div className="flex items-center justify-between mb-2 text-slate-400">
                  <span className="text-[10px] font-mono uppercase tracking-wider">Confidence</span>
                  <HelpCircle className="w-3.5 h-3.5" />
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="font-display font-extrabold text-2xl text-indigo-600 dark:text-indigo-400">{activeDecision.confidence}%</span>
                  <span className="text-[10px] font-semibold text-emerald-500">OPTIMAL</span>
                </div>
              </div>

              {/* Risk Level Indicator */}
              <div className="border border-slate-200/50 dark:border-slate-800/50 rounded-xl p-4 bg-white dark:bg-slate-900/30">
                <div className="flex items-center justify-between mb-2 text-slate-400">
                  <span className="text-[10px] font-mono uppercase tracking-wider">Risk Level</span>
                  <ShieldAlert className="w-3.5 h-3.5" />
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="font-display font-extrabold text-2xl text-red-500">{activeDecision.riskScore}%</span>
                  <span className="text-[10px] font-semibold uppercase text-amber-500">
                    {activeDecision.riskScore < 35 ? 'LOW' : activeDecision.riskScore < 70 ? 'MEDIUM' : 'SEVERE'}
                  </span>
                </div>
              </div>

              {/* Ecological Sustainability */}
              <div className="border border-slate-200/50 dark:border-slate-800/50 rounded-xl p-4 bg-white dark:bg-slate-900/30">
                <div className="flex items-center justify-between mb-2 text-slate-400">
                  <span className="text-[10px] font-mono uppercase tracking-wider">Eco-Index</span>
                  <Globe2 className="w-3.5 h-3.5" />
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="font-display font-extrabold text-2xl text-emerald-500">{activeDecision.sustainabilityScore}%</span>
                  <span className="text-[10px] font-semibold text-emerald-500">A+ RATING</span>
                </div>
              </div>

              {/* Ethical Compliance */}
              <div className="border border-slate-200/50 dark:border-slate-800/50 rounded-xl p-4 bg-white dark:bg-slate-900/30">
                <div className="flex items-center justify-between mb-2 text-slate-400">
                  <span className="text-[10px] font-mono uppercase tracking-wider">Ethics Index</span>
                  <Scale className="w-3.5 h-3.5" />
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="font-display font-extrabold text-2xl text-indigo-500">{activeDecision.ethicalScore}%</span>
                  <span className="text-[10px] font-semibold text-indigo-500">AUDITED</span>
                </div>
              </div>

            </div>

            {/* Well-being Index focus */}
            <div className="border border-slate-200/50 dark:border-slate-800/50 rounded-xl p-5 bg-white dark:bg-slate-900/30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest">COMMUNITY WELL-BEING METRIC DELTA</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">Projected life-satisfaction impact ratio across regional voter sectors.</p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-display font-extrabold text-3xl text-emerald-500">
                  {activeDecision.wellBeingDelta >= 0 ? '+' : ''}{activeDecision.wellBeingDelta}%
                </span>
              </div>
            </div>

            {/* STRATEGIC OPTION COMPARATOR (Feature 3) */}
            <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 bg-white dark:bg-slate-900/30 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-150 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-indigo-500" />
                  <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-200">
                    Smart Recommendation Comparator
                  </h3>
                </div>
                <div className="flex items-center gap-2 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-[9px] font-bold px-2 py-0.5 rounded">
                  <Zap className="w-3 h-3" />
                  <span>3 PATHS COMPILED</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                Compare the principal recommended pathway (Option A) side-by-side with secondary AI-modeled alternatives. Lock in your choice to queue procurement.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Option A */}
                <div className={`p-4 rounded-xl border transition-all relative overflow-hidden flex flex-col justify-between ${
                  approvedOption === 'opt-a' 
                    ? 'border-emerald-500 bg-emerald-500/5 shadow-md' 
                    : 'border-indigo-500/20 bg-indigo-500/2 hover:bg-indigo-500/5 hover:border-indigo-500/30'
                }`}>
                  {approvedOption === 'opt-a' && (
                    <div className="absolute top-0 right-0 bg-emerald-500 text-white font-mono text-[8px] font-bold px-1.5 py-0.5 rounded-bl">APPROVED</div>
                  )}
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono font-bold uppercase text-indigo-600 dark:text-indigo-400">Option A (Recommended)</span>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100 text-xs">Phased Transition Path</h4>
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-400">
                      Adopting the complete phased execution model, fully back-buffered by microgrid battery solar networks and localized vocational technical retrainings.
                    </p>
                    
                    {/* Matrix tags */}
                    <div className="flex flex-wrap gap-1">
                      <span className="px-1.5 py-0.5 text-[8px] font-mono font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded">
                        Cost: Medium
                      </span>
                      <span className="px-1.5 py-0.5 text-[8px] font-mono font-bold uppercase bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 rounded">
                        Impact: V. High
                      </span>
                      <span className="px-1.5 py-0.5 text-[8px] font-mono font-bold uppercase bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded">
                        Score: 94/100
                      </span>
                    </div>

                    {/* Miniature score bars */}
                    <div className="border-t border-slate-100 dark:border-slate-800/60 pt-2.5 space-y-1 text-[10px] text-slate-400 font-mono">
                      <div className="flex justify-between">
                        <span>Cost Eff:</span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">3/5</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Eco-Impact:</span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">5/5</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Citizen Ben:</span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">5/5</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setApprovedOption('opt-a')}
                    className={`mt-4 w-full py-1 rounded font-mono text-[10px] font-bold transition-all cursor-pointer ${
                      approvedOption === 'opt-a' 
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {approvedOption === 'opt-a' ? '✓ APPROVED' : 'SELECT PATH'}
                  </button>
                </div>

                {/* Option B */}
                <div className={`p-4 rounded-xl border transition-all relative overflow-hidden flex flex-col justify-between ${
                  approvedOption === 'opt-b' 
                    ? 'border-emerald-500 bg-emerald-500/5 shadow-md' 
                    : 'border-slate-200 dark:border-slate-800/70 bg-slate-50/10 hover:bg-slate-50 hover:border-slate-350'
                }`}>
                  {approvedOption === 'opt-b' && (
                    <div className="absolute top-0 right-0 bg-emerald-500 text-white font-mono text-[8px] font-bold px-1.5 py-0.5 rounded-bl">APPROVED</div>
                  )}
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono font-bold uppercase text-slate-400">Option B (Alternative)</span>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100 text-xs">
                        {activeDecision.explainability?.alternatives?.[0]?.title || 'Accelerated Diesel Refit'}
                      </h4>
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-400">
                      {activeDecision.explainability?.alternatives?.[0]?.description || 'Immediate mechanical exhaust filters installation with negligible upfront grid modifications.'}
                    </p>
                    
                    {/* Matrix tags */}
                    <div className="flex flex-wrap gap-1">
                      <span className="px-1.5 py-0.5 text-[8px] font-mono font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded">
                        Cost: {activeDecision.explainability?.alternatives?.[0]?.cost || 'Low'}
                      </span>
                      <span className="px-1.5 py-0.5 text-[8px] font-mono font-bold uppercase bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 rounded">
                        Impact: {activeDecision.explainability?.alternatives?.[0]?.impact || 'Medium'}
                      </span>
                      <span className="px-1.5 py-0.5 text-[8px] font-mono font-bold uppercase bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded">
                        Score: {activeDecision.explainability?.alternatives?.[0]?.score || 68}/100
                      </span>
                    </div>

                    {/* Miniature score bars */}
                    <div className="border-t border-slate-100 dark:border-slate-800/60 pt-2.5 space-y-1 text-[10px] text-slate-400 font-mono">
                      <div className="flex justify-between">
                        <span>Cost Eff:</span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">
                          {activeDecision.explainability?.alternatives?.[0]?.scores?.costEfficiency || 4}/5
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Eco-Impact:</span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">
                          {activeDecision.explainability?.alternatives?.[0]?.scores?.environmentalImpact || 2}/5
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Citizen Ben:</span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">
                          {activeDecision.explainability?.alternatives?.[0]?.scores?.citizenBenefit || 3}/5
                        </span>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setApprovedOption('opt-b')}
                    className={`mt-4 w-full py-1 rounded font-mono text-[10px] font-bold transition-all cursor-pointer ${
                      approvedOption === 'opt-b' 
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {approvedOption === 'opt-b' ? '✓ APPROVED' : 'SELECT PATH'}
                  </button>
                </div>

                {/* Option C */}
                <div className={`p-4 rounded-xl border transition-all relative overflow-hidden flex flex-col justify-between ${
                  approvedOption === 'opt-c' 
                    ? 'border-emerald-500 bg-emerald-500/5 shadow-md' 
                    : 'border-slate-200 dark:border-slate-800/70 bg-slate-50/10 hover:bg-slate-50 hover:border-slate-350'
                }`}>
                  {approvedOption === 'opt-c' && (
                    <div className="absolute top-0 right-0 bg-emerald-500 text-white font-mono text-[8px] font-bold px-1.5 py-0.5 rounded-bl">APPROVED</div>
                  )}
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono font-bold uppercase text-slate-400">Option C (Alternative)</span>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100 text-xs">
                        {activeDecision.explainability?.alternatives?.[1]?.title || 'Ultra Hydrogen Fleet'}
                      </h4>
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-400">
                      {activeDecision.explainability?.alternatives?.[1]?.description || 'Total overhaul of commercial transit corridors to clean liquid hydrogen fuel cell stacks.'}
                    </p>
                    
                    {/* Matrix tags */}
                    <div className="flex flex-wrap gap-1">
                      <span className="px-1.5 py-0.5 text-[8px] font-mono font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded">
                        Cost: {activeDecision.explainability?.alternatives?.[1]?.cost || 'High'}
                      </span>
                      <span className="px-1.5 py-0.5 text-[8px] font-mono font-bold uppercase bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 rounded">
                        Impact: {activeDecision.explainability?.alternatives?.[1]?.impact || 'High'}
                      </span>
                      <span className="px-1.5 py-0.5 text-[8px] font-mono font-bold uppercase bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 rounded">
                        Score: {activeDecision.explainability?.alternatives?.[1]?.score || 82}/100
                      </span>
                    </div>

                    {/* Miniature score bars */}
                    <div className="border-t border-slate-100 dark:border-slate-800/60 pt-2.5 space-y-1 text-[10px] text-slate-400 font-mono">
                      <div className="flex justify-between">
                        <span>Cost Eff:</span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">
                          {activeDecision.explainability?.alternatives?.[1]?.scores?.costEfficiency || 2}/5
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Eco-Impact:</span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">
                          {activeDecision.explainability?.alternatives?.[1]?.scores?.environmentalImpact || 5}/5
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Citizen Ben:</span>
                        <span className="font-bold text-slate-700 dark:text-slate-300">
                          {activeDecision.explainability?.alternatives?.[1]?.scores?.citizenBenefit || 4}/5
                        </span>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setApprovedOption('opt-c')}
                    className={`mt-4 w-full py-1 rounded font-mono text-[10px] font-bold transition-all cursor-pointer ${
                      approvedOption === 'opt-c' 
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {approvedOption === 'opt-c' ? '✓ APPROVED' : 'SELECT PATH'}
                  </button>
                </div>
              </div>
            </div>

            {/* Scenario probability bar chart */}
            <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-5 bg-white dark:bg-slate-900/30">
              <h3 className="font-display font-bold text-sm mb-4 flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <TrendingUp className="w-4 h-4 text-indigo-500" />
                <span>Future Scenarios Outlook Profile</span>
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                    <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#888888' }} />
                    <YAxis tick={{ fontSize: 10, fill: '#888888' }} />
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                    <Bar dataKey="Probability" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Well-Being" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* Sidebar visual summaries - Radar profile & Quick actions */}
          <div className="space-y-6">
            
            {/* AI COMPOSITE DECISION SCORECARD (Feature 7) */}
            <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-5 bg-white dark:bg-slate-900/30 shadow-sm space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-900 pb-3">
                <Star className="w-4 h-4 text-indigo-500 fill-indigo-500 animate-pulse-subtle" />
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-slate-800 dark:text-slate-200">
                  AI Composite Decision Scorecard
                </h3>
              </div>
              
              <div className="space-y-3.5">
                {scoreMetrics.map((m, idx) => (
                  <div key={idx} className="space-y-1 text-[11px]">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-600 dark:text-slate-400">{m.label}</span>
                      <div className="flex items-center gap-1">
                        <span className="font-mono font-bold text-slate-700 dark:text-slate-300">{m.value}/5</span>
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star 
                              key={star} 
                              className={`w-2.5 h-2.5 ${star <= m.value ? `${m.color} fill-current` : 'text-slate-200 dark:text-slate-800'}`} 
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className={`h-full ${m.barColor} rounded-full transition-all duration-500`} style={{ width: `${m.value * 20}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Radar chart of structural scores */}
            <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-5 bg-white dark:bg-slate-900/30">
              <h3 className="font-display font-bold text-sm mb-4 flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <Cpu className="w-4 h-4 text-indigo-500" />
                <span>Decision Composability Matrix</span>
              </h3>
              <div className="h-64 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: '#64748b' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 8 }} />
                    <Radar name="Nexora Index" dataKey="value" stroke="#6366f1" fill="#818cf8" fillOpacity={0.25} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Quick-links guidance card */}
            <div className="border border-indigo-500/10 bg-indigo-500/5 rounded-2xl p-5 text-xs space-y-3">
              <div className="flex items-center gap-1.5 font-bold text-indigo-600 dark:text-indigo-400">
                <Brain className="w-4 h-4" />
                <span>Interactive Analysis Enabled</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                Nexora has unpacked this query across multiple predictive dashboards. Navigate through the sidebar menu options to audit specific analyses:
              </p>
              <ul className="space-y-1.5 pl-3 list-disc text-slate-500 dark:text-slate-400">
                <li><strong>Multi-Agent Debate</strong> to view expert friction arguments.</li>
                <li><strong>Future Simulator</strong> to track probability timeline paths.</li>
                <li><strong>Butterfly Cascade</strong> to trace downstream system impacts.</li>
                <li><strong>Decision Genome</strong> to explore historical reusable patterns.</li>
              </ul>
            </div>

          </div>

        </div>
      )}

      {/* No active decision placeholder state */}
      {!isLoading && !activeDecision && (
        <div className="flex flex-col items-center justify-center py-20 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white/50 dark:bg-slate-900/20 text-center">
          <Brain className="w-12 h-12 text-slate-300 dark:text-slate-700 animate-pulse-subtle mb-4" />
          <h3 className="font-display font-bold text-base mb-1">Nexora Operating Console Sleep Mode</h3>
          <p className="text-xs text-slate-400 max-w-sm px-4 leading-normal">
            Awaiting query input. Enter a custom enterprise strategy above or click one of the preset profiles to initialize the intelligence assessment environment.
          </p>
        </div>
      )}

    </div>
  );
}
