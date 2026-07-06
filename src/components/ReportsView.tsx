import React from 'react';
import { 
  FileSpreadsheet, 
  Printer, 
  Download, 
  Cpu, 
  CheckCircle,
  HelpCircle,
  Brain,
  Info,
  Scale,
  Calendar,
  Layers,
  Activity
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from 'recharts';
import { DecisionQuery } from '../types';

interface ReportsViewProps {
  activeDecision: DecisionQuery | null;
}

export default function ReportsView({ activeDecision }: ReportsViewProps) {

  const handlePrint = () => {
    window.print();
  };

  const handleExportJSON = () => {
    if (!activeDecision) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(activeDecision, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Nexora_Decision_Report_${activeDecision.id}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  if (!activeDecision) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-slate-50/50 dark:bg-slate-950/20">
        <FileSpreadsheet className="w-12 h-12 text-slate-300 dark:text-slate-700 mb-4 animate-pulse-subtle" />
        <h2 className="font-display font-bold text-lg mb-1">Awaiting Decision Intelligence Model</h2>
        <p className="text-xs text-slate-400 max-w-sm">
          Run an active query on the Command Console first to compile downloadable executive summaries.
        </p>
      </div>
    );
  }

  // Prep Recharts data for multi-scenario comparative timelines
  const years = ['Y1', 'Y2', 'Y3', 'Y4'];
  const chartData = years.map((yr, idx) => {
    const point: any = { name: `Year ${idx + 1}` };
    activeDecision.scenarios?.forEach(sc => {
      const step = sc.timeSteps?.find(s => s.year === yr || s.year === `Y${idx + 1}`);
      point[sc.name] = step ? step.impact : 0;
    });
    return point;
  });

  const scenarioColors = [
    { fill: 'rgba(99, 102, 241, 0.1)', stroke: '#6366f1' }, // Indigo
    { fill: 'rgba(16, 185, 129, 0.1)', stroke: '#10b981' }, // Emerald
    { fill: 'rgba(239, 68, 68, 0.1)', stroke: '#ef4444' }   // Red
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 dark:bg-slate-950/20 print:bg-white print:text-black print:p-0">
      
      {/* Export Toolbar - hidden on standard paper prints */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/50 dark:border-slate-800/50 pb-5 print:hidden">
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight flex items-center gap-2">
            <FileSpreadsheet className="text-indigo-500 w-6 h-6" />
            <span>Executive Board Reports</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-mono">
            Download summaries, data sheets, and printable briefs
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-150 dark:hover:bg-slate-950 text-slate-700 dark:text-slate-200 rounded-lg cursor-pointer transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Report Brief</span>
          </button>
          <button
            onClick={handleExportJSON}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg cursor-pointer transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Raw Audit (JSON)</span>
          </button>
        </div>
      </div>

      {/* Main Print Container */}
      <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-8 bg-white dark:bg-slate-900/30 shadow-sm space-y-8 leading-normal text-xs print:border-none print:shadow-none print:p-0">
        
        {/* Executive Letterhead */}
        <div className="flex justify-between items-start border-b border-slate-150 dark:border-slate-800 pb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display font-extrabold text-lg tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                NEXORA SYSTEMS
              </span>
              <span className="text-[9px] font-mono uppercase tracking-widest text-slate-400 block">AI DECISION INTELLIGENCE OPERATING CO</span>
            </div>
          </div>
          <div className="text-right font-mono text-[9px] text-slate-400 space-y-0.5">
            <div>REPORT ID: {activeDecision.id}</div>
            <div>GENERATED: {new Date(activeDecision.timestamp).toLocaleString()}</div>
            <div className="text-emerald-500 font-bold">STATUS: AUDIT REGISTERED</div>
          </div>
        </div>

        {/* Section 1: Query Details */}
        <div className="space-y-2">
          <h2 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 uppercase tracking-wide flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-indigo-500" />
            <span>1. Scope of Investigation</span>
          </h2>
          <div className="p-4 border border-slate-150 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-950/20 rounded-xl font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-sm leading-relaxed">
            "{activeDecision.query}"
          </div>
        </div>

        {/* Section 2: Recommendation Synthesis */}
        <div className="space-y-2">
          <h2 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 uppercase tracking-wide flex items-center gap-1.5">
            <Brain className="w-4 h-4 text-indigo-500" />
            <span>2. Director Synthesis & Final Guidance</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
            {activeDecision.recommendation}
          </p>
        </div>

        {/* Section 3: Metric Summary Box */}
        <div className="grid grid-cols-5 gap-3 text-center border-y border-slate-150 dark:border-slate-800/60 py-5">
          <div>
            <div className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block mb-0.5">Confidence</div>
            <span className="font-display font-extrabold text-lg sm:text-xl text-indigo-600 dark:text-indigo-400">{activeDecision.confidence}%</span>
          </div>
          <div>
            <div className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block mb-0.5">Risk Score</div>
            <span className="font-display font-extrabold text-lg sm:text-xl text-red-500">{activeDecision.riskScore}%</span>
          </div>
          <div>
            <div className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block mb-0.5">Eco-Index</div>
            <span className="font-display font-extrabold text-lg sm:text-xl text-emerald-500">{activeDecision.sustainabilityScore}%</span>
          </div>
          <div>
            <div className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block mb-0.5">Ethics score</div>
            <span className="font-display font-extrabold text-lg sm:text-xl text-indigo-500">{activeDecision.ethicalScore}%</span>
          </div>
          <div>
            <div className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block mb-0.5">Well-Being</div>
            <span className="font-display font-extrabold text-lg sm:text-xl text-emerald-500">+{activeDecision.wellBeingDelta}%</span>
          </div>
        </div>

        {/* Section 4: Scenario Outcomes Matrix & Visual Timeline */}
        <div className="space-y-4">
          <h2 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 uppercase tracking-wide flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-indigo-500" />
            <span>3. Future Scenarios Comparative Matrix & Trajectory Chart</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 border border-slate-150 dark:border-slate-800/60 rounded-xl overflow-hidden self-start">
              <div className="grid grid-cols-4 gap-2 bg-slate-50 dark:bg-slate-950/40 border-b border-slate-150 dark:border-slate-800/60 p-3 font-mono font-bold text-[9px] uppercase tracking-wider text-slate-400">
                <span>Scenario Name</span>
                <span>Probability</span>
                <span>Carbon Index</span>
                <span>Overall Well-Being</span>
              </div>
              <div className="divide-y divide-slate-150 dark:divide-slate-800/60">
                {activeDecision.scenarios?.map((sc) => (
                  <div key={sc.id} className="grid grid-cols-4 gap-2 p-3.5 text-xs text-slate-600 dark:text-slate-300">
                    <span className="font-bold text-slate-800 dark:text-slate-100">{sc.name}</span>
                    <span className="font-mono">{sc.probability}%</span>
                    <span className="font-mono">{sc.carbonIndex} ppm</span>
                    <span className="font-bold text-emerald-500">{sc.wellBeingScore}/100</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dynamic Recharts Chart for Multi-Scenario Timelines */}
            <div className="border border-slate-150 dark:border-slate-800/60 rounded-xl p-4 bg-slate-50/20 dark:bg-slate-950/20">
              <span className="font-mono text-[9px] font-bold text-slate-400 block mb-3 uppercase tracking-wider">
                LONG-TERM COGNITIVE TRAJECTORY PLOT
              </span>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(200,200,200,0.1)" />
                    <XAxis dataKey="name" stroke="#888888" fontSize={9} />
                    <YAxis stroke="#888888" fontSize={9} />
                    <Tooltip contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '6px', fontSize: '10px', color: '#fff' }} />
                    {activeDecision.scenarios?.map((sc, index) => (
                      <Area
                        key={sc.id}
                        type="monotone"
                        dataKey={sc.name}
                        stackId={index.toString()}
                        stroke={scenarioColors[index % scenarioColors.length].stroke}
                        fill={scenarioColors[index % scenarioColors.length].fill}
                        strokeWidth={1.5}
                      />
                    ))}
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Section 5: Phased Action Plan (New - Feature 6 Core) */}
        <div className="space-y-3">
          <h2 className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 uppercase tracking-wide flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-indigo-500" />
            <span>4. Operational Action Plan (Phased Roadmap)</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border border-indigo-500/10 dark:border-indigo-500/20 bg-indigo-500/5 p-4 rounded-xl space-y-2">
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 text-[9px] font-mono font-bold uppercase bg-indigo-500 text-white rounded">
                  PHASE 1
                </span>
                <span className="font-bold text-slate-800 dark:text-slate-100 text-[11px]">Tactical Activation (Months 1–6)</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 font-normal">
                Publish initial procurement rules, secure designated green debt bond covenants, and launch standard testbed pilots across highly visible transit nodes.
              </p>
            </div>

            <div className="border border-indigo-500/10 dark:border-indigo-500/20 bg-indigo-500/5 p-4 rounded-xl space-y-2">
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 text-[9px] font-mono font-bold uppercase bg-indigo-500 text-white rounded">
                  PHASE 2
                </span>
                <span className="font-bold text-slate-800 dark:text-slate-100 text-[11px]">Grid & Labor Integration (Months 6–18)</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 font-normal">
                Deploy local utility grid caches, open vocational technical academies for staff mechanical retraining, and standardise maintenance telemetry suites.
              </p>
            </div>

            <div className="border border-indigo-500/10 dark:border-indigo-500/20 bg-indigo-500/5 p-4 rounded-xl space-y-2">
              <div className="flex items-center gap-1.5">
                <span className="px-2 py-0.5 text-[9px] font-mono font-bold uppercase bg-indigo-500 text-white rounded">
                  PHASE 3
                </span>
                <span className="font-bold text-slate-800 dark:text-slate-100 text-[11px]">Systemic Scale-Out (Months 18–36)</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 font-normal">
                Fully integrate vehicle-to-grid (V2G) emergency backup storage capacity, activate standard operational schedules, and publish local pediatric clinical summaries.
              </p>
            </div>
          </div>
        </div>

        {/* Section 6: Signature Blocks */}
        <div className="grid grid-cols-3 gap-8 pt-10 border-t border-slate-150 dark:border-slate-800/60 font-mono text-[9px] text-slate-400 uppercase text-center">
          <div className="space-y-4">
            <div className="h-6 flex items-end justify-center border-b border-dashed border-slate-350">
              <span className="font-bold text-[8px] text-slate-300">NEXORA DIRECTORY AUTOPRINT</span>
            </div>
            <span>NEXORA COGNITIVE SYNTHESIS DIRECTOR</span>
          </div>

          <div className="space-y-4">
            <div className="h-6 flex items-end justify-center border-b border-dashed border-slate-350" />
            <span>EXTERNAL INDEPENDENT AUDIT AUDIENCE</span>
          </div>

          <div className="space-y-4">
            <div className="h-6 flex items-end justify-center border-b border-dashed border-slate-350" />
            <span>ETHICS & EQUITY COMPLIANCE TRUSTEE</span>
          </div>
        </div>

      </div>

    </div>
  );
}
