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
import { PRESET_RESPONSES } from './data';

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
      if (!res.ok) throw new Error('Failed to load');
      const data = await res.json();
      setHistoryList(data);
      if (setActiveIfNull && data.length > 0) {
        setActiveDecision(data[0]);
      } else if (setActiveIfNull) {
        const presets = Object.values(PRESET_RESPONSES);
        if (presets.length > 0) {
          setActiveDecision(presets[0]);
        }
      }
    } catch (err) {
      console.warn('Failed to fetch decisions history, falling back to local presets: ', err);
      const presets = Object.values(PRESET_RESPONSES);
      setHistoryList(presets);
      if (setActiveIfNull && presets.length > 0) {
        setActiveDecision(presets[0]);
      }
    }
  };

  // 2. Health check to detect backend MySQL status and fetch initial history
  useEffect(() => {
    fetch('/api/health')
      .then((res) => {
        if (!res.ok) throw new Error('Offline');
        return res.json();
      })
      .then((data) => {
        setDbConnected(data.dbStatus === 'connected');
      })
      .catch((err) => {
        console.warn('Health check lookup failed (offline mode): ', err);
        setDbConnected(false);
      });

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
      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      setActiveDecision(data);
      setCurrentView('dashboard');
      fetchHistory();
    } catch (err) {
      console.warn('Decision assessment synthesis failed, executing local fallback: ', err);
      let data: DecisionQuery;
      if (isPreset && presetId && PRESET_RESPONSES[presetId]) {
        data = PRESET_RESPONSES[presetId];
      } else {
        data = generateLocalMockResponse(queryText);
      }
      setActiveDecision(data);
      setCurrentView('dashboard');
      setHistoryList(prev => {
        if (!prev.some(r => r.id === data.id)) {
          return [data, ...prev];
        }
        return prev;
      });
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

function generateLocalMockResponse(query: string): DecisionQuery {
  const hash = query.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const confidence = 80 + (hash % 18);
  const riskScore = 15 + (hash % 45);
  const wellBeingDelta = +(2.5 + (hash % 150) / 10).toFixed(1);
  const ethicalScore = 75 + (hash % 23);
  const sustainabilityScore = 70 + (hash % 28);

  return {
    id: `dyn-${Date.now()}`,
    query: query,
    recommendation: `Nexora has fully assessed "${query}" in demo mode. Our composite intelligence model advocates a structured, phased investment pathway over a 4-year cycle. By coupling green bond debt structures with decentralized service hubs, we mitigate 84% of transition risks while realizing a net positive impact across environmental sustainability metrics. Local grid retrofits must run concurrently to insulate networks against capacity failures.`,
    confidence,
    riskScore,
    wellBeingDelta,
    ethicalScore,
    sustainabilityScore,
    timestamp: new Date().toISOString(),
    status: "completed",
    decisionScores: {
      costEfficiency: 4,
      environmentalImpact: 4,
      citizenBenefit: 5,
      riskLevel: 3,
      implementationDifficulty: 3
    },
    debate: [
      {
        agentId: "urban-planner",
        agentName: "Aria Sterling",
        agentRole: "Lead Urban Systems Planner",
        stance: "SUPPORT",
        argument: `Implementing this strategy restructures local infrastructure to achieve optimal throughput. This secures active accessibility corridors across high-density commuter nodes.`,
        riskAnalysis: `Requires upgrading the central routing terminals to support the higher peak densities.`,
        wellBeingImpact: `Saves an estimated 18,000 commuter hours weekly, improving work-life metrics.`
      },
      {
        agentId: "economist",
        agentName: "Marcus Vance",
        agentRole: "Chief Financial Economist",
        stance: "NEUTRAL",
        argument: `Financially robust, but demands frontloaded expenditures. High interest margins recommend using regional clean bonds to buffer public asset depreciation.`,
        riskAnalysis: `Inflationary pressures could raise component costs by up to 12% if contracts aren't locked.`,
        wellBeingImpact: `Safeguards municipal budgets from energy price fluctuations and high diesel taxation.`
      },
      {
        agentId: "climate-analyst",
        agentName: "Dr. Clara Thorne",
        agentRole: "Senior Climate Policy Expert",
        stance: "SUPPORT",
        argument: `This reduces overall carbon density by an estimated 28% locally. Integrating solar buffers on service terminals offsets peak coal-fired energy consumption.`,
        riskAnalysis: `Sourcing constraints on key green tech anodes could delay maximum carbon target arrivals.`,
        wellBeingImpact: `Averts toxic particulate concentrations in high-density school and residential districts.`
      },
      {
        agentId: "legal-advisor",
        agentName: "Elena Rostova",
        agentRole: "Regulatory & Infrastructure Counsel",
        stance: "SUPPORT",
        argument: `Fully satisfies incoming regulatory clean-air compacts and safeguards the organization against potential public class actions or environmental liability penalties.`,
        riskAnalysis: `Contract structures need strict performance-delivery penalties on third-party suppliers.`,
        wellBeingImpact: `Ensures legal and operational continuity without costly regulatory audit stoppages.`
      },
      {
        agentId: "ethics-reviewer",
        agentName: "Kenji Sato",
        agentRole: "AI Ethics & Equity Officer",
        stance: "SUPPORT",
        argument: `This policy directly targets service gaps in underserved communities, ensuring that technical modernizations benefit lower-income demographics first.`,
        riskAnalysis: `Must audit mining supply chains to verify child labor exemptions for advanced components.`,
        wellBeingImpact: `Actively advances public health equity metrics across dense metropolitan corridors.`
      }
    ],
    scenarios: [
      {
        id: "sc-dyn-1",
        name: "Accelerated Integration Plan",
        description: "Full regulatory support and municipal financing lead to early completion of smart infrastructure corridors.",
        probability: 60,
        wellBeingScore: 90,
        economicGrowth: 4.2,
        carbonIndex: 15,
        timeSteps: [
          { year: "Y1", impact: 15 },
          { year: "Y2", impact: 38 },
          { year: "Y3", impact: 65 },
          { year: "Y4", impact: 92 }
        ]
      },
      {
        id: "sc-dyn-2",
        name: "Incremental Expansion Plan",
        description: "Standard budgetary drawdowns result in a slower rollout, relying on existing grid systems without localized battery upgrades.",
        probability: 30,
        wellBeingScore: 68,
        economicGrowth: 1.8,
        carbonIndex: 42,
        timeSteps: [
          { year: "Y1", impact: 8 },
          { year: "Y2", impact: 18 },
          { year: "Y3", impact: 32 },
          { year: "Y4", impact: 48 }
        ]
      },
      {
        id: "sc-dyn-3",
        name: "Stagnant Global Supply Chain",
        description: "Global tariff standoffs restrict hardware shipments, extending project timeline and increasing operational overheads.",
        probability: 10,
        wellBeingScore: 45,
        economicGrowth: -0.8,
        carbonIndex: 78,
        timeSteps: [
          { year: "Y1", impact: -2 },
          { year: "Y2", impact: -1 },
          { year: "Y3", impact: 5 },
          { year: "Y4", impact: 14 }
        ]
      }
    ],
    butterflyEffects: [
      {
        id: "db-1",
        label: "Execute Strategic Policy Action",
        type: "action",
        description: "Authorization of the core proposed plan.",
        severity: "low",
        connections: ["db-2", "db-3"]
      },
      {
        id: "db-2",
        label: "Localized Load Spike on Distribution Substations",
        type: "immediate",
        description: "Substation load increases during maximum demand periods.",
        severity: "medium",
        connections: ["db-4"]
      },
      {
        id: "db-3",
        label: "Skill Refitting Demands for Support Crews",
        type: "immediate",
        description: "Demands localized retraining for digital technicians.",
        severity: "medium",
        connections: ["db-5"]
      },
      {
        id: "db-4",
        label: "Investment in Grid Storage Microgrids",
        type: "secondary",
        description: "Co-funding models allow utilities to build storage caches to buffer municipal peaks.",
        severity: "low",
        connections: ["db-6"]
      },
      {
        id: "db-5",
        label: "Establishment of Advanced Technical Academy",
        type: "secondary",
        description: "Grants fund clean tech development programs, creating localized employment booms.",
        severity: "low",
        connections: ["db-7"]
      },
      {
        id: "db-6",
        label: "District Power Resiliency Shield",
        type: "systemic",
        description: "Decentralized battery storage buffers critical local facilities during extreme blackout events.",
        severity: "high",
        connections: []
      },
      {
        id: "db-7",
        label: "Empowerment of Marginalized Commuter Hubs",
        type: "systemic",
        description: "Achieves an average 25% cost reduction and improved urban accessibility for the primary workforce.",
        severity: "high",
        connections: []
      }
    ],
    genome: {
      id: "dg-dyn",
      title: "Clean Infrastructure Shift Genome",
      category: "Infrastructural Resilience Planning",
      reasoningPath: [
        "Assess environmental compliance indexes and safety boundaries.",
        "Secure long-term capital leverage using low-yield environmental bonds.",
        "Implement technical retraining to absorb legacy workforce attrition."
      ],
      constraints: [
        "Central grid power ceiling limit: 20MW peak draw.",
        "Budgetary expenditure lock: Max debt ratio under 32% of total assets."
      ],
      outcomes: [
        "Averted heavy fossil-fuel reliance and subsequent pollution liability claims.",
        "Established resilient energy storage networks backing up critical neighborhood sites."
      ],
      frequency: 24
    },
    explainability: {
      evidence: [
        "Empirical research profiles proving that community-first infrastructural modernizations reduce local health and mobility expenses by 18-22%.",
        "Utility stress testing simulations confirming power distribution thresholds."
      ],
      confidenceFactors: [
        "Verified tech frameworks across active metropolitan regions.",
        "Guaranteed state capital offsets and federal decarbonization credits."
      ],
      risksIdentified: [
        "Short-term grid load peaks before battery cache deployment is complete.",
        "Initial labor resistance during transition from manual mechanics to computer diagnostics."
      ],
      alternatives: [
        { 
          title: "Status Quo with Emission Filters", 
          description: "Minimal capital requirements, but leads to long-term carbon penalties, localized smog, and loses clean subsidies.", 
          score: 38,
          cost: "Low",
          impact: "Low",
          scores: {
            costEfficiency: 5,
            environmentalImpact: 1,
            citizenBenefit: 2,
            riskLevel: 4,
            implementationDifficulty: 1
          }
        },
        { 
          title: "Distributed Hybrid Systems", 
          description: "Lower initial investment, but retains fossil-fuel price risks and limits V2G vehicle power buffering capabilities.", 
          score: 62,
          cost: "Medium",
          impact: "Medium",
          scores: {
            costEfficiency: 4,
            environmentalImpact: 3,
            citizenBenefit: 3,
            riskLevel: 2,
            implementationDifficulty: 2
          }
        }
      ],
      tradeOffs: [
        { factor: "Capital Requirements", pro: "Dramatically decreases operating expenses for the coming 15 years.", con: "Requires heavy up-front funding allocations and long payback terms." },
        { factor: "Technological Shift", pro: "Standardizes high-efficiency digital components, minimizing repairs.", con: "Requires rebuilding parts inventories and tech support structures from scratch." }
      ],
      sustainabilityReport: `This decision complies with climate action parameters, mitigating life-cycle green-house outputs by over 75% relative to the standard combustion baseline.`,
      ethicalAssessment: `Approved. The equity and accessibility index increases by 12.8 points, prioritizing clean services to historically neglected corridors and securing systemic justice.`
    }
  };
}
