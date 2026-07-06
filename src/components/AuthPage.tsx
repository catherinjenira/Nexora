import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, ArrowLeft, Mail, Lock, User, Building2, CheckCircle } from 'lucide-react';

interface AuthPageProps {
  onSuccess: (orgName: string, email: string) => void;
  onBack: () => void;
  initialMode: 'signin' | 'signup';
}

export default function AuthPage({ onSuccess, onBack, initialMode }: AuthPageProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [email, setEmail] = useState('demo.analyst@nexora.ai');
  const [password, setPassword] = useState('••••••••••••');
  const [name, setName] = useState('Alex Carter');
  const [org, setOrg] = useState('Global Cities Initiative');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      onSuccess(org, email);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-grid-glow relative transition-colors duration-300 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col justify-center py-12 px-6 lg:px-8">
      {/* Background radial highlights */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-purple-500/10 dark:bg-purple-600/15 rounded-full filter blur-[100px] pointer-events-none" />

      {/* Back button */}
      <div className="absolute top-6 left-6 z-20">
        <button 
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Landing</span>
        </button>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center mb-6">
        <div className="inline-flex w-12 h-12 rounded-xl bg-indigo-600 items-center justify-center text-white shadow-lg shadow-indigo-500/10 mb-4">
          <Cpu className="w-6 h-6 animate-pulse-subtle" />
        </div>
        <h2 className="font-display font-extrabold text-3xl tracking-tight">
          {mode === 'signin' ? 'Sign in to Nexora' : 'Register Enterprise Workspace'}
        </h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          {mode === 'signin' ? "Access Nexora's Decision Operating System" : "Establish your secure multi-agent dashboard environment"}
        </p>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <motion.div 
          layout
          className="border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-8 bg-white/75 dark:bg-slate-900/60 glass-panel shadow-xl"
        >
          {success ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12 text-center flex flex-col items-center justify-center"
            >
              <CheckCircle className="w-16 h-16 text-emerald-500 mb-4 animate-bounce" />
              <h3 className="font-display font-extrabold text-xl mb-2">Authentication Secure</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Provisioning secure AI nodes for <span className="font-semibold text-indigo-600 dark:text-indigo-400">{org}</span>...
              </p>
            </motion.div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              {mode === 'signup' && (
                <>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="block w-full pl-10 pr-4 py-3 border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-950/40 rounded-xl focus:border-indigo-500/60 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm"
                        placeholder="Alex Carter"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                      Organization / Entity Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={org}
                        onChange={(e) => setOrg(e.target.value)}
                        className="block w-full pl-10 pr-4 py-3 border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-950/40 rounded-xl focus:border-indigo-500/60 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm"
                        placeholder="Global Cities Initiative"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                  Enterprise Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-4 py-3 border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-950/40 rounded-xl focus:border-indigo-500/60 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm"
                    placeholder="demo.analyst@nexora.ai"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-400">
                    Security Keyphrase
                  </label>
                  {mode === 'signin' && (
                    <a href="#" className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">
                      Reset
                    </a>
                  )}
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-4 py-3 border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-950/40 rounded-xl focus:border-indigo-500/60 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm animate-none"
                    placeholder="••••••••••••"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full glow-button flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-indigo-500/15 text-sm font-display font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all cursor-pointer"
                >
                  {mode === 'signin' ? 'Verify Credentials & Initialize' : 'Provision Secure Workspace'}
                </button>
              </div>

              <div className="text-center pt-4 border-t border-slate-150 dark:border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
                  className="text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  {mode === 'signin' ? 'Request new enterprise workspace' : 'Back to standard sign-in'}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
