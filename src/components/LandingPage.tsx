import React from 'react';
import { motion } from 'motion/react';
import { 
  Cpu, 
  TrendingUp, 
  ShieldAlert, 
  GitMerge, 
  Globe2, 
  BookOpen, 
  ArrowRight, 
  Sparkles,
  Zap,
  Activity,
  UserCheck
} from 'lucide-react';
import { PRESET_QUERIES } from '../data';

interface LandingPageProps {
  onEnterApp: () => void;
  onGoToAuth: (mode: 'signin' | 'signup') => void;
  isDark: boolean;
}

export default function LandingPage({ onEnterApp, onGoToAuth, isDark }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-grid-glow relative transition-colors duration-300 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 overflow-y-auto">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 dark:bg-purple-600/15 rounded-full filter blur-[100px] pointer-events-none" />

      {/* Header */}
      <header className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/50 relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
            <Cpu className="w-5 h-5" />
          </div>
          <span className="font-display font-extrabold text-xl tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
            NEXORA
          </span>
          <span className="text-[10px] uppercase font-mono tracking-widest bg-slate-200/70 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-1.5 py-0.5 rounded">
            v1.2 Enterprise
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#features" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">OS Architecture</a>
          <a href="#presets" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Simulated Scenarios</a>
          <a href="#demo" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Technical Stack</a>
        </nav>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => onGoToAuth('signin')}
            className="text-sm font-medium hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors px-4 py-2"
          >
            Sign In
          </button>
          <button 
            onClick={onEnterApp}
            className="glow-button flex items-center gap-1.5 text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow-sm shadow-indigo-600/10 hover:shadow-md transition-all"
          >
            <span>Launch Console</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-16 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-indigo-750 dark:text-indigo-400 mb-8"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Next-Generation Decision Intelligence Operating System</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight max-w-5xl mx-auto leading-[1.08] mb-8"
        >
          Architecting Enterprise Futures with{' '}
          <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 dark:from-indigo-400 dark:via-indigo-300 dark:to-purple-400 bg-clip-text text-transparent">
            AI-Driven Composability
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-3xl mx-auto font-normal leading-relaxed mb-12"
        >
          Nexora consolidates expert multi-agent analysis, future timeline simulations, and cascading impact mapping into a single, high-fidelity decision operating environment. Inspired by Google Cloud, Notion AI, and Linear.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
        >
          <button 
            onClick={onEnterApp}
            className="w-full sm:w-auto glow-button flex items-center justify-center gap-2 font-display font-semibold bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/25 transition-all text-base"
          >
            <span>Enter Decision Space</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          <button 
            onClick={() => onGoToAuth('signup')}
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 font-display font-semibold border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 bg-white dark:bg-slate-900/50 text-slate-700 dark:text-slate-200 px-8 py-4 rounded-xl transition-all text-base"
          >
            <UserCheck className="w-5 h-5" />
            <span>Create Demo Account</span>
          </button>
        </motion.div>
      </section>

      {/* Trust & Indicators */}
      <section className="max-w-7xl mx-auto px-6 py-8 border-y border-slate-200/60 dark:border-slate-800/60 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-indigo-600 dark:text-indigo-400 mb-1">98.4%</div>
            <div className="text-xs uppercase tracking-widest font-mono text-slate-400">Model Consensus</div>
          </div>
          <div>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-indigo-600 dark:text-indigo-400 mb-1">&lt; 2.1s</div>
            <div className="text-xs uppercase tracking-widest font-mono text-slate-400">Synthesis Latency</div>
          </div>
          <div>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-indigo-600 dark:text-indigo-400 mb-1">12M+</div>
            <div className="text-xs uppercase tracking-widest font-mono text-slate-400">Decisions Audited</div>
          </div>
          <div>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-indigo-600 dark:text-indigo-400 mb-1">Zero</div>
            <div className="text-xs uppercase tracking-widest font-mono text-slate-400">Key Exposure Risks</div>
          </div>
        </div>
      </section>

      {/* Visual System Highlights */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight mb-4">
            Decision Core Architecture
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Nexora implements a state-of-the-art modular pipeline that deconstructs complex corporate or civil actions into secure, ethical, and predictive dashboards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Multi Agent Debate */}
          <div className="border border-slate-200/70 dark:border-slate-800/70 rounded-2xl p-8 bg-white/50 dark:bg-slate-900/30 glass-panel hover:border-slate-300 dark:hover:border-slate-700 transition-all">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6">
              <GitMerge className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-xl mb-3">Multi-Agent Debate Matrix</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4">
              Watch domain-specific experts (legal advisors, climatologists, economists, ethicists) challenge each other, presenting analytical friction before synthesizing consensus.
            </p>
            <div className="flex gap-1.5 items-center text-xs font-mono text-slate-400">
              <Activity className="w-3.5 h-3.5" />
              <span>Real-time cross-agent verification</span>
            </div>
          </div>

          {/* Card 2: Butterfly Effect Cascading */}
          <div className="border border-slate-200/70 dark:border-slate-800/70 rounded-2xl p-8 bg-white/50 dark:bg-slate-900/30 glass-panel hover:border-slate-300 dark:hover:border-slate-700 transition-all">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6">
              <Globe2 className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-xl mb-3">Butterfly Effect Mapping</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4">
              Visualize downstream ripples of a policy. Map immediate utility loads, secondary retraining demands, and ultimate systemic benefits in an animated flow graph.
            </p>
            <div className="flex gap-1.5 items-center text-xs font-mono text-slate-400">
              <Zap className="w-3.5 h-3.5" />
              <span>Causal inference graphs</span>
            </div>
          </div>

          {/* Card 3: Explainable Decision Genomes */}
          <div className="border border-slate-200/70 dark:border-slate-800/70 rounded-2xl p-8 bg-white/50 dark:bg-slate-900/30 glass-panel hover:border-slate-300 dark:hover:border-slate-700 transition-all">
            <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-xl mb-3">Decision Genome Mapping</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4">
              Log, store, and audit decision frameworks, reasoning paths, constraints, and reusable templates. Fully traceable for audits and regulatory disclosure criteria.
            </p>
            <div className="flex gap-1.5 items-center text-xs font-mono text-slate-400">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Traceable organizational logs</span>
            </div>
          </div>
        </div>
      </section>

      {/* Presets Gallery / Interactive playground trigger */}
      <section id="presets" className="max-w-7xl mx-auto px-6 py-16 border-t border-slate-200/50 dark:border-slate-800/50 relative z-10 bg-slate-100/50 dark:bg-slate-900/10 rounded-3xl mb-24 p-8 sm:p-12">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-1.5 bg-indigo-100/50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 px-3 py-1 rounded-full text-xs font-semibold mb-4">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Demo Scenarios Available</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight mb-6 leading-tight">
              Assess high-stake scenarios instantly
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
              Experience pre-calculated, full-dimension decision intelligence profiles instantly. Tap on a query to boot directly into our simulation workspace, testing future probabilities, multi-agent feedback pipelines, and life-cycle sustainability scores.
            </p>
            <div className="flex flex-col gap-4">
              {PRESET_QUERIES.map((p) => (
                <div 
                  key={p.id} 
                  onClick={onEnterApp}
                  className="flex items-center justify-between p-4 border border-slate-200/70 dark:border-slate-800/70 rounded-xl bg-white/80 dark:bg-slate-950/40 hover:bg-white dark:hover:bg-slate-950 hover:border-indigo-500/50 dark:hover:border-indigo-400/50 cursor-pointer shadow-sm transition-all"
                >
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono uppercase text-indigo-600 dark:text-indigo-400 font-semibold mb-0.5">{p.category}</span>
                    <span className="text-sm font-medium leading-tight text-slate-800 dark:text-slate-200">{p.label}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 hover:text-indigo-500" />
                </div>
              ))}
            </div>
          </div>

          {/* Interactive illustration mockup card */}
          <div className="lg:w-1/2 w-full">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-2xl" />
              
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="text-xs font-mono text-slate-400">workspace_terminal.sh</div>
              </div>

              {/* Mockup debate bubble */}
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-full bg-indigo-500 text-white font-display text-xs flex items-center justify-center font-bold">AS</div>
                  <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl p-3 flex-1 text-xs">
                    <div className="font-semibold text-indigo-500 mb-1">Aria Sterling • Urban Systems</div>
                    Our modeling proves a 100% electric bus fleet reduces corridor pollution by 34% within 24 months.
                  </div>
                </div>

                <div className="flex gap-3 justify-end">
                  <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-xl p-3 flex-1 text-xs max-w-sm">
                    <div className="font-semibold text-amber-500 mb-1">Marcus Vance • Economist</div>
                    Initial bond issuance capital amortizes across 6.8 years, but requires zero fare hikes.
                  </div>
                  <div className="w-7 h-7 rounded-full bg-amber-500 text-white font-display text-xs flex items-center justify-center font-bold">MV</div>
                </div>

                {/* Consensus Indicator */}
                <div className="border border-indigo-500/30 bg-indigo-500/5 rounded-xl p-4 text-xs">
                  <div className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-semibold mb-1">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>Nexora Core Consensus</span>
                  </div>
                  Highly recommended. Direct carbon offset yield: 145,000 tons annually. NPV net positive at Year 7.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/50 dark:border-slate-800/50 py-12 relative z-10 bg-white/30 dark:bg-slate-950/30">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span className="font-display font-extrabold text-lg tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              NEXORA
            </span>
            <span className="text-slate-400 text-sm">© 2026 Nexora Systems Inc.</span>
          </div>
          <div className="flex items-center gap-8 text-sm text-slate-400 hover:text-slate-300">
            <a href="#" className="hover:text-indigo-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">Developer API</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
