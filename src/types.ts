export interface DecisionQuery {
  id: string;
  query: string;
  recommendation: string;
  confidence: number;
  riskScore: number;
  wellBeingDelta: number;
  ethicalScore: number;
  sustainabilityScore: number;
  timestamp: string;
  status: 'completed' | 'processing' | 'failed';
  debate?: AgentDebate[];
  scenarios?: FutureScenario[];
  butterflyEffects?: ButterflyNode[];
  genome?: DecisionGenomePattern;
  explainability?: ExplainabilityData;
  decisionScores?: {
    costEfficiency: number;
    environmentalImpact: number;
    citizenBenefit: number;
    riskLevel: number;
    implementationDifficulty: number;
  };
}

export interface AgentDebate {
  agentId: string;
  agentName: string;
  agentRole: string;
  stance: 'SUPPORT' | 'OPPOSE' | 'NEUTRAL';
  argument: string;
  riskAnalysis: string;
  wellBeingImpact: string;
}

export interface FutureScenario {
  id: string;
  name: string;
  description: string;
  probability: number;
  wellBeingScore: number;
  economicGrowth: number;
  carbonIndex: number;
  timeSteps: { year: string; impact: number }[];
}

export interface ButterflyNode {
  id: string;
  label: string;
  type: 'action' | 'immediate' | 'secondary' | 'systemic';
  description: string;
  severity: 'low' | 'medium' | 'high';
  connections: string[];
}

export interface DecisionGenomePattern {
  id: string;
  title: string;
  category: string;
  reasoningPath: string[];
  constraints: string[];
  outcomes: string[];
  frequency: number;
}

export interface ExplainabilityData {
  evidence: string[];
  confidenceFactors: string[];
  risksIdentified: string[];
  alternatives: {
    title: string;
    description: string;
    score: number;
    cost: 'Low' | 'Medium' | 'High';
    impact: 'Low' | 'Medium' | 'High' | 'Very High';
    scores: {
      costEfficiency: number;
      environmentalImpact: number;
      citizenBenefit: number;
      riskLevel: number;
      implementationDifficulty: number;
    };
  }[];
  tradeOffs: { factor: string; pro: string; con: string }[];
  sustainabilityReport: string;
  ethicalAssessment: string;
}

export interface KnowledgeDocument {
  id: string;
  title: string;
  category: 'Policy' | 'Report' | 'Research' | 'Regulation';
  source: string;
  summary: string;
  content: string;
  tags: string[];
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  notifications: {
    email: boolean;
    push: boolean;
    slack: boolean;
  };
  organizationName: string;
  aiConfig: {
    defaultConfidenceThreshold: number;
    agentDebateIntensity: 'low' | 'standard' | 'maximum';
    simulationHorizonYears: number;
  };
}
