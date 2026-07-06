import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import Sidebar, { ViewType } from './components/Sidebar';
import DashboardView from './components/DashboardView';
import FutureSimulatorView from './components/FutureSimulatorView';
import RecommendationsView from './components/RecommendationsView';
import ExplainabilityView from './components/ExplainabilityView';
import DecisionHistoryView from './components/DecisionHistoryView';
import ReportsView from './components/ReportsView';
import DecisionScorecardView from './components/DecisionScorecardView';
import { DecisionQuery, UserPreferences } from './types';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [appMode, setAppMode] = useState<'landing' | 'auth' | 'app'>('landing');
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');

  const [orgName, setOrgName] = useState('Global Cities Initiative');
  const [email, setEmail] = useState('demo.analyst@nexora.ai');
  const [dbConnected, setDbConnected] = useState<boolean>(false);
  const [historyList, setHistoryList] = useState<DecisionQuery[]>([]);

  // Dashboard Decision States
  const [queryInput, setQueryInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeDecision, setActiveDecision] = useState<DecisionQuery | null>(null);

  // Preference Settings
  const [preferences, setPreferences] = useState<UserPreferences>({
    theme: 'dark',
    notifications: {
      email: true,
      push: false,
      slack: true,
    },
    organizationName: 'Global Cities Initiative',
    aiConfig: {
      defaultConfidenceThreshold: 85,
      agentDebateIntensity: 'standard',
      simulationHorizonYears: 5,
    },
  });

  // 1. Light / Dark Theme toggling
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Sync preferences theme
  useEffect(() => {
    setIsDark(preferences.theme === 'dark');
  }, [preferences.theme]);

  // Sync organization name changes
  useEffect(() => {
    if (preferences.organizationName.trim()) {
      setOrgName(preferences.organizationName);
    }
  }, [preferences.organizationName]);

  // Fetch decisions history from backend MySQL
  const fetchHistory = async (setActiveIfNull = false) => {
    try {
      const res = await fetch('/api/decisions');
      const data = await res.json();
      setHistoryList(data);
      if (setActiveIfNull && data.length > 0) {
        setActiveDecision(data[0]);
      }
    } catch (err) {
      console.error('Failed to fetch decisions history: ', err);
    }
  };

  // 2. Health check to detect backend MySQL status and fetch initial history
  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        setDbConnected(data.dbStatus === 'connected');
      })
      .catch((err) => console.error('Health check lookup failed: ', err));

    fetchHistory(true);
  }, []);

  // 3. Authenticate handler
  const handleAuthSuccess = (selectedOrg: string, userEmail: string) => {
    setOrgName(selectedOrg);
    setEmail(userEmail);
    setPreferences((prev) => ({
      ...prev,
      organizationName: selectedOrg,
    }));
    setAppMode('app');
    setCurrentView('dashboard');
  };

  // 4. Call backend to trigger full intelligence assessment report
  const runAnalysis = async (queryText: string, isPreset: boolean = false, presetId: string = '') => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/decision', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryText, isPreset, presetId }),
      });
      const data = await res.json();
      setActiveDecision(data);
      setCurrentView('dashboard');
      fetchHistory();
    } catch (err) {
      console.error('Decision assessment synthesis failed: ', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = async () => {
    try {
      await fetch('/api/decisions', { method: 'DELETE' });
      setQueryInput('');
      setActiveDecision(null);
      fetchHistory();
    } catch (err) {
      console.error('Failed to clear history: ', err);
    }
  };

  // Render individual active workspace sub-views
  const renderSubView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <DashboardView
            queryInput={queryInput}
            setQueryInput={setQueryInput}
            isLoading={isLoading}
            activeDecision={activeDecision}
            onRunAnalysis={runAnalysis}
            orgName={orgName}
          />
        );
      case 'simulator':
        return <FutureSimulatorView activeDecision={activeDecision} />;
      case 'recommendations':
        return <RecommendationsView activeDecision={activeDecision} />;
      case 'explainability':
        return <ExplainabilityView activeDecision={activeDecision} />;
      case 'history':
        return (
          <DecisionHistoryView 
            activeDecision={activeDecision} 
            onSelectDecision={(dec) => setActiveDecision(dec)} 
            historyList={historyList}
          />
        );
      case 'reports':
        return <ReportsView activeDecision={activeDecision} />;
      case 'scorecard':
        return <DecisionScorecardView activeDecision={activeDecision} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-300 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100">
      
      {/* Route: Landing page */}
      {appMode === 'landing' && (
        <LandingPage
          onEnterApp={() => {
            setAppMode('app');
            setCurrentView('dashboard');
          }}
          onGoToAuth={(mode) => {
            setAuthMode(mode);
            setAppMode('auth');
          }}
          isDark={isDark}
        />
      )}

      {/* Route: Authentication */}
      {appMode === 'auth' && (
        <AuthPage
          initialMode={authMode}
          onSuccess={handleAuthSuccess}
          onBack={() => setAppMode('landing')}
        />
      )}

      {/* Route: Main Application Workspace Console */}
      {appMode === 'app' && (
        <div className="flex h-screen overflow-hidden">
          {/* Sidebar */}
          <Sidebar
            currentView={currentView}
            onViewChange={setCurrentView}
            orgName={orgName}
            email={email}
            isDark={isDark}
            onThemeToggle={() => {
              setPreferences((prev) => ({
                ...prev,
                theme: isDark ? 'light' : 'dark',
              }));
            }}
            onLogOut={() => setAppMode('landing')}
            dbConnected={dbConnected}
          />

          {/* Core Content Body */}
          <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
            {/* Ambient visual background glow details inside the app */}
            <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-blue-500/5 rounded-full filter blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-indigo-500/5 rounded-full filter blur-[100px] pointer-events-none" />
            
            {/* Render view contents with staggered animations */}
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex-1 flex flex-col overflow-hidden relative z-10"
            >
              {renderSubView()}
            </motion.div>
          </main>
        </div>
      )}

    </div>
  );
}
