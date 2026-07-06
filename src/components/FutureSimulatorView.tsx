import React, { useState } from 'react';
import { 
  TrendingUp, 
  HelpCircle, 
  Calendar, 
  ShieldAlert, 
  CheckCircle,
  Activity,
  Globe2,
  DollarSign,
  Sliders,
  Sparkles,
  Zap,
  Gauge
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { DecisionQuery, FutureScenario } from '../types';

interface FutureSimulatorViewProps {
  activeDecision: DecisionQuery | null;
}

export default function FutureSimulatorView({ activeDecision }: FutureSimulatorViewProps) {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('');
  
  // Interactive Sandbox Controls
  const [investment, setInvestment] = useState<number>(65); // Millions USD
  const [deploymentRate, setDeploymentRate] = useState<number>(70); // % of system coverage

  if (!activeDecision) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-slate-50/50 dark:bg-slate-950/20">
        <TrendingUp className="w-12 h-12 text-slate-300 dark:text-slate-700 mb-4 animate-pulse-subtle" />
        <h2 className="font-display font-bold text-lg mb-1">Awaiting Decision Intelligence Model</h2>
        <p className="text-xs text-slate-400 max-w-sm">
          Run an active query on the Command Console first to simulate future probability pathways.
        </p>
      </div>
    );
  }

  const scenarios = activeDecision.scenarios || [];
  
  // Set default selected scenario on boot
  const activeScenario = scenarios.find(s => s.id === selectedScenarioId) || scenarios[0];

  // Calculate dynamic Sandbox parameters
  const pollutionReduction = Math.min(95, Math.round(0.35 * investment + 0.45 * deploymentRate));
  const fuelSavings = (investment * 0.09 + deploymentRate * 0.14).toFixed(1);
  const trafficThroughput = Math.min(45, Math.round(0.12 * investment + 0.22 * deploymentRate));
  const paybackYears = (Math.max(2.8, investment / (parseFloat(fuelSavings) + 0.5))).toFixed(1);

  // Dynamic custom sandbox time steps
  const customTimeSteps = [
    { year: 'Y1', impact: Math.round(0.15 * (0.35 * investment + 0.45 * deploymentRate)) },
    { year: 'Y2', impact: Math.round(0.40 * (0.35 * investment + 0.45 * deploymentRate)) },
    { year: 'Y3', impact: Math.round(0.70 * (0.35 * investment + 0.45 * deploymentRate)) },
    { year: 'Y4', impact: Math.round(0.95 * (0.35 * investment + 0.45 * deploymentRate)) },
    { year: 'Y5', impact: Math.round(1.15 * (0.35 * investment + 0.45 * deploymentRate)) }
  ];

  // Create dataset for the Recharts multi-line chart
  const years = ['Y1', 'Y2', 'Y3', 'Y4', 'Y5'];
  const chartData = years.map(yr => {
    const point: any = { name: yr };
    scenarios.forEach(sc => {
      const stepPoint = sc.timeSteps.find(st => st.year === yr || st.year === `Y${yr.substring(1)}`);
      point[sc.name] = stepPoint ? stepPoint.impact : 0;
    });
    // Add our customized sandbox simulation path
    const sandboxStep = customTimeSteps.find(st => st.year === yr);
    point['My Simulated Path'] = sandboxStep ? sandboxStep.impact : 0;
    return point;
  });

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 dark:bg-slate-950/20">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/50 dark:border-slate-800/50 pb-5">
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight flex items-center gap-2">
            <TrendingUp className="text-indigo-500 w-6 h-6" />
            <span>Futuristic Timeline Simulator</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-mono">
            Interactive comparative simulation paths & sandbox stress testing
          </p>
        </div>
      </div>

      {/* Query Banner */}
      <div className="border border-indigo-500/10 bg-indigo-500/5 rounded-xl p-5 text-sm leading-relaxed">
        <span className="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400 block mb-1">
          DECISION BASELINE UNDER EVALUATION:
        </span>
        <span className="font-semibold text-slate-800 dark:text-slate-200">
          "{activeDecision.query}"
        </span>
      </div>

      {/* Simulation Line Chart */}
      <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 bg-white dark:bg-slate-900/30 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display font-bold text-base flex items-center gap-2">
              <Activity className="text-indigo-500 w-5 h-5" />
              <span>Systemic Decarbonization & Impact Trajectories</span>
            </h3>
            <p className="text-slate-400 text-xs mt-0.5">
              This chart projects cumulative societal well-being and decarbonization indices from Year 1 to Year 5 across multiple probability branches.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0">
            <Sparkles className="w-3 h-3 animate-spin-slow" />
            <span>SANDBOX OVERLAY ACTIVE</span>
          </div>
        </div>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(200,200,200,0.1)" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} label={{ value: 'Projected Output Yield', angle: -90, position: 'insideLeft', offset: 10, fontSize: 11 }} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8, background: '#1e293b', color: '#fff', border: 'none' }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              
              {/* Static Scenarios */}
              {scenarios.map((sc, index) => {
                const colors = ['#6366f1', '#10b981', '#ef4444'];
                return (
                  <Line 
                    key={sc.id} 
                    type="monotone" 
                    dataKey={sc.name} 
                    stroke={colors[index % colors.length]} 
                    strokeWidth={selectedScenarioId === sc.id ? 2.5 : 1.2}
                    dot={{ r: selectedScenarioId === sc.id ? 4 : 2 }}
                    activeDot={{ r: 6 }} 
                  />
                );
              })}

              {/* Dynamic Interactive Sandbox Curve */}
              <Line 
                type="monotone" 
                dataKey="My Simulated Path" 
                stroke="#eab308" 
                strokeWidth={3} 
                strokeDasharray="4 4"
                dot={{ r: 4, strokeWidth: 2, stroke: '#eab308', fill: '#fff' }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Selector and detail cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Scenario Selectors & Sliders */}
        <div className="space-y-6 lg:col-span-1">
          
          {/* Preset Selector */}
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
              SELECT PROBABILITY PATHWAY
            </span>
            <div className="space-y-2">
              {scenarios.map((sc) => {
                const isActive = selectedScenarioId === sc.id || (!selectedScenarioId && scenarios[0]?.id === sc.id);
                return (
                  <div
                    key={sc.id}
                    onClick={() => setSelectedScenarioId(sc.id)}
                    className={`p-3.5 border rounded-xl cursor-pointer text-left transition-all relative overflow-hidden ${
                      isActive 
                        ? 'border-indigo-500/50 bg-indigo-500/5 shadow-sm' 
                        : 'border-slate-200/70 dark:border-slate-800/70 bg-white dark:bg-slate-900/10 hover:bg-slate-50 dark:hover:bg-slate-900/30'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-4 mb-1.5">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-tight">
                        {sc.name}
                      </span>
                      <span className="text-[9px] font-mono font-extrabold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/20 px-1.5 py-0.5 rounded shrink-0">
                        {sc.probability}% prob
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed truncate">
                      {sc.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Sandbox Sliders */}
          <div className="border border-indigo-500/10 dark:border-indigo-500/20 bg-indigo-500/5 p-5 rounded-2xl space-y-4">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-500" />
              <span className="text-xs font-display font-bold text-slate-800 dark:text-slate-200">
                COGNITIVE SANDBOX MODELER
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Stress-test the recommendation by fine-tuning variables. Live formulas estimate systemic carbon, traffic impact, and financial breakeven limits.
            </p>

            {/* Slider 1 */}
            <div className="space-y-2">
              <div className="flex justify-between text-[11px]">
                <span className="font-semibold text-slate-600 dark:text-slate-300">Initial Investment</span>
                <span className="font-mono font-bold text-indigo-500">${investment}M USD</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="150" 
                value={investment}
                onChange={(e) => setInvestment(parseInt(e.target.value))}
                className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            {/* Slider 2 */}
            <div className="space-y-2">
              <div className="flex justify-between text-[11px]">
                <span className="font-semibold text-slate-600 dark:text-slate-300">System Coverage Rate</span>
                <span className="font-mono font-bold text-indigo-500">{deploymentRate}%</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="100" 
                value={deploymentRate}
                onChange={(e) => setDeploymentRate(parseInt(e.target.value))}
                className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
          </div>

        </div>

        {/* Selected Scenario Details & Live Sandbox Outputs */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Static scenario info */}
          {activeScenario && (
            <div className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6 bg-white dark:bg-slate-900/30 shadow-sm space-y-6">
              <div className="border-b border-slate-100 dark:border-slate-900 pb-3">
                <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-200">{activeScenario.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {activeScenario.description}
                </p>
              </div>

              {/* Metrics sub-grid */}
              <div className="grid grid-cols-3 gap-4">
                
                <div className="border border-slate-200/50 dark:border-slate-800/50 rounded-xl p-4 bg-slate-50/50 dark:bg-slate-900/10 text-center">
                  <Globe2 className="w-5 h-5 text-emerald-500 mx-auto mb-1.5" />
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-0.5">Carbon Index</span>
                  <span className="font-display font-extrabold text-lg text-slate-800 dark:text-slate-100">{activeScenario.carbonIndex} ppm</span>
                </div>

                <div className="border border-slate-200/50 dark:border-slate-800/50 rounded-xl p-4 bg-slate-50/50 dark:bg-slate-900/10 text-center">
                  <DollarSign className="w-5 h-5 text-indigo-500 mx-auto mb-1.5" />
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-0.5">GDP Growth</span>
                  <span className="font-display font-extrabold text-lg text-slate-800 dark:text-slate-100">+{activeScenario.economicGrowth}%</span>
                </div>

                <div className="border border-slate-200/50 dark:border-slate-800/50 rounded-xl p-4 bg-slate-50/50 dark:bg-slate-900/10 text-center">
                  <Calendar className="w-5 h-5 text-indigo-500 mx-auto mb-1.5" />
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-0.5">Well-Being</span>
                  <span className="font-display font-extrabold text-lg text-slate-800 dark:text-slate-100">{activeScenario.wellBeingScore}/100</span>
                </div>

              </div>

              {/* Timeline checkpoints */}
              <div className="space-y-2.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                  Timeline Impact Checkpoints
                </span>
                <div className="grid grid-cols-5 gap-2 font-mono">
                  {activeScenario.timeSteps.map((st) => (
                    <div key={st.year} className="p-3 border border-slate-150 dark:border-slate-800/50 rounded-lg text-center bg-slate-50/50 dark:bg-slate-900/5">
                      <span className="text-[10px] text-slate-400 font-bold block mb-1">{st.year}</span>
                      <span className={`text-xs font-extrabold ${st.impact >= 50 ? 'text-emerald-500' : st.impact >= 15 ? 'text-indigo-500' : 'text-amber-500'}`}>
                        {st.impact >= 0 ? '+' : ''}{st.impact}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Dynamic Sandbox Modeler Live Calculations */}
          <div className="border border-yellow-500/10 dark:border-yellow-500/20 bg-yellow-500/5 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-200">
                  Sandbox Live Projection Outputs
                </h3>
              </div>
              <span className="font-mono text-[9px] font-bold text-yellow-600 bg-yellow-500/10 px-2 py-0.5 rounded">
                SIMULATION COMPLETE
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              <div className="bg-white dark:bg-slate-900/40 p-4 border border-slate-150 dark:border-slate-800/50 rounded-xl space-y-1">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">Air Pollution</span>
                <span className="font-display font-black text-xl text-emerald-500">-{pollutionReduction}%</span>
                <p className="text-[9px] text-slate-400 leading-normal">Carbon & micro-particulate reduction</p>
              </div>

              <div className="bg-white dark:bg-slate-900/40 p-4 border border-slate-150 dark:border-slate-800/50 rounded-xl space-y-1">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">Fuel Cost Savings</span>
                <span className="font-display font-black text-xl text-indigo-500">${fuelSavings}M</span>
                <p className="text-[9px] text-slate-400 leading-normal">Saved annually vs diesel baseline</p>
              </div>

              <div className="bg-white dark:bg-slate-900/40 p-4 border border-slate-150 dark:border-slate-800/50 rounded-xl space-y-1">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">Traffic Flow</span>
                <span className="font-display font-black text-xl text-indigo-500">+{trafficThroughput}%</span>
                <p className="text-[9px] text-slate-400 leading-normal">Operational corridor efficiency gain</p>
              </div>

              <div className="bg-white dark:bg-slate-900/40 p-4 border border-slate-150 dark:border-slate-800/50 rounded-xl space-y-1">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">Fin Breakeven</span>
                <span className="font-display font-black text-xl text-yellow-500">{paybackYears} yrs</span>
                <p className="text-[9px] text-slate-400 leading-normal">Estimated capital return period</p>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
