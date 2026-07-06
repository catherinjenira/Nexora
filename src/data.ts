import { KnowledgeDocument, DecisionQuery } from './types';

export const INITIAL_KNOWLEDGE_LIBRARY: KnowledgeDocument[] = [
  {
    id: 'doc-1',
    title: 'Urban Transit Fleet Decarbonization Policy',
    category: 'Policy',
    source: 'Department of Urban Infrastructure (2025)',
    summary: 'A policy framework detailing the transition path from diesel-powered municipal bus systems to clean electric alternatives.',
    content: 'This document details the municipal strategy to transition public transit systems away from internal combustion engine vehicles (ICEVs) to zero-emission battery electric buses (BEBs) and hydrogen fuel cell electric buses (FCEBs). Highlighting a phased procurement plan spanning 2026-2032, it sets a mandate for 100% clean fleets by 2030 in urban zones and 2035 in suburban corridors. Principal obstacles examined include utility grid substation upgrades, fast-charging infrastructure, battery recycling pathways, and initial capital expenditure amortization curves.',
    tags: ['Transit', 'Climate', 'Infrastructure', 'Policy']
  },
  {
    id: 'doc-2',
    title: 'Socio-Economic Impacts of Micro-Mobility Subsidies',
    category: 'Research',
    source: 'Nexora Institute of Econometrics (2025)',
    summary: 'A randomized controlled trial study analyzing the effects of micro-mobility voucher programs on lower-income urban workforce mobility.',
    content: 'An intensive longitudinal study tracking 12,000 urban residents across four major metropolitan areas. By providing targeted public vouchers for electric micro-mobility services (e-scooters and e-bikes), researchers observed a 14% average reduction in daily transit commutes, a 9.2% increase in job application response rates from regional employment centers, and an average savings of $42 per week in transportation overheads. The research recommends integration of micro-mobility apps into standard municipal mass transit fare collection platforms.',
    tags: ['Transit', 'Economic', 'Micro-mobility', 'Equity']
  },
  {
    id: 'doc-3',
    title: 'National Cybersecurity Standards for Smart City Grids (v4.2)',
    category: 'Regulation',
    source: 'Federal Cyber Defence Agency (2024)',
    summary: 'Regulatory mandates and operational checklists for securing municipal energy and traffic infrastructure systems against state-sponsored actors.',
    content: 'This regulatory guidance defines mandatory security standards for Internet-of-Things (IoT) sensors, SCADA systems, and edge processors integrated into municipal electrical distribution systems, smart traffic routers, and automated water management facilities. It demands end-to-end zero-trust network architectures, hardware-based cryptographic keys, continuous anomaly detection pipelines, and bi-weekly patch deployment verification. Non-compliance results in civil penalties and withholding of federal infrastructure subsidies.',
    tags: ['Infrastructure', 'Security', 'Regulation', 'Smart City']
  },
  {
    id: 'doc-4',
    title: 'Decentralized Healthcare Delivery Models: A Comparative Analysis',
    category: 'Report',
    source: 'Global Health Commission (2024)',
    summary: 'Evaluation of localized, community-led clinical hubs versus centralized primary care hospital configurations.',
    content: 'An empirical comparison of healthcare outcomes across decentralized micro-clinics versus large, centralized public hospital campuses. Key metrics analyzed include patient intake times, operational expenses per capita, readmission rates, and equity of health access across rural and low-income metropolitan census tracts. Findings demonstrate that micro-clinics with robust telemedicine linkages reduce secondary emergency room demand by 28.5% and score significantly higher in localized patient satisfaction and preventative screening uptake.',
    tags: ['Healthcare', 'Social Impact', 'Report', 'Preventative']
  },
  {
    id: 'doc-5',
    title: 'Climate Adaptation and Floodplain Management Guidelines',
    category: 'Policy',
    source: 'Intergovernmental Panel on Ecological Resilience (2025)',
    summary: 'A framework for establishing natural coastal barriers and green floodways to protect vulnerable industrial-residential areas.',
    content: 'Addressing rising global sea levels and heightened storm surge frequencies, this guideline outlines the transition from hard engineering (concrete seawalls, retention dykes) to natural adaptation strategies. Recommendations focus on restoring native mangrove estuaries, zoning low-lying river delta tracts for recreational wetlands rather than commercial real estate, and integrating high-capacity bioswales alongside transport arterials to channel surplus stormwater runoff without triggering sewage spill events.',
    tags: ['Climate', 'Policy', 'Infrastructure', 'Ecology']
  }
];

export const PRESET_QUERIES: { id: string; label: string; query: string; category: string }[] = [
  {
    id: 'p-1',
    label: 'Electric Bus Fleet Transition',
    query: 'Should Nexora advise transitioning the municipal transit fleet to 100% electric buses within the next 5 years?',
    category: 'Climate & Infrastructure'
  },
  {
    id: 'p-2',
    label: 'Micro-Clinic Network Expansion',
    query: 'How would decentralizing the regional health infrastructure into 15 neighborhood micro-clinics affect public healthcare accessibility and overall operating costs?',
    category: 'Healthcare & Equity'
  },
  {
    id: 'p-3',
    label: 'Carbon Customs Tariff Impact',
    query: 'What are the systemic impacts and retaliatory trade risks if we implement a 12% Carbon Border Adjustment Tariff on high-emission imported steel and concrete?',
    category: 'Economics & Supply Chain'
  }
];

export const PRESET_RESPONSES: Record<string, DecisionQuery> = {
  'p-1': {
    id: 'p-1',
    query: 'Should Nexora advise transitioning the municipal transit fleet to 100% electric buses within the next 5 years?',
    recommendation: 'Nexora highly recommends adopting a phased, 5-year transition timeline to 100% electric buses, heavily integrated with localized solar-coupled microgrids. While initial Capital Expenditure (CapEx) will increase by 42%, the long-term operational savings, health benefits from localized air quality improvement, and direct reduction of carbon emissions (estimated at 145k tons CO2e annually) outweigh the costs, generating a net-positive NPV in Year 6.8.',
    confidence: 94,
    riskScore: 28,
    wellBeingDelta: 18.4,
    ethicalScore: 92,
    sustainabilityScore: 98,
    timestamp: '2026-07-06T07:50:00Z',
    status: 'completed',
    decisionScores: {
      costEfficiency: 3,
      environmentalImpact: 5,
      citizenBenefit: 5,
      riskLevel: 2,
      implementationDifficulty: 4
    },
    debate: [
      {
        agentId: 'urban-planner',
        agentName: 'Aria Sterling',
        agentRole: 'Lead Urban Systems Planner',
        stance: 'SUPPORT',
        argument: 'A rapid transition is vital for urban air quality index (AQI). We can simultaneously optimize routes based on dynamic charging point locations, improving service reliability in historically underserved outer transit zones.',
        riskAnalysis: 'Grid congestion during peak return hours (4PM - 7PM) could bottleneck operations if depot chargers run on standard power loops.',
        wellBeingImpact: 'Substantial noise reduction in dense residential neighborhoods and direct decrease in childhood respiratory events near corridors.'
      },
      {
        agentId: 'economist',
        agentName: 'Marcus Vance',
        agentRole: 'Chief Financial Economist',
        stance: 'NEUTRAL',
        argument: 'While operational expenses fall by 60% compared to diesel maintenance, the frontloaded upfront capital demands a municipal bond issuance. Subsidies are critical to avoid raising transit fares on low-income commuters.',
        riskAnalysis: 'Early battery degradation or rapid technological obsolescence could alter the amortization modeling.',
        wellBeingImpact: 'Guarantees stable transit fares if funded through green bonds; otherwise, risks regressive pricing structures.'
      },
      {
        agentId: 'climate-analyst',
        agentName: 'Dr. Clara Thorne',
        agentRole: 'Senior Climate Policy Expert',
        stance: 'SUPPORT',
        argument: 'This single decision yields a 34% drop in municipal greenhouse gas emissions. Integrating vehicle-to-grid (V2G) enables buses to act as mobile batteries to support the city grid during extreme heatwaves.',
        riskAnalysis: 'If charging is powered by coal-heavy electricity grids, net carbon savings drop from 94% to just 22%. Grid greening must happen in parallel.',
        wellBeingImpact: 'Secures ecological safeguards for the next generation; reduces regional ambient heat-island index via reduced thermal emissions.'
      },
      {
        agentId: 'legal-advisor',
        agentName: 'Elena Rostova',
        agentRole: 'Regulatory & Infrastructure Counsel',
        stance: 'SUPPORT',
        argument: 'Aligns perfectly with impending federal decarbonization mandates and positions the city to leverage over $45M in federal clean infrastructure grants before they expire in late 2028.',
        riskAnalysis: 'Requires reworking procurement contracts to clear battery supplier liability clauses regarding safety.',
        wellBeingImpact: 'Protects the city against future legal penalties and compliance suits, ensuring steady state backing.'
      },
      {
        agentId: 'ethics-reviewer',
        agentName: 'Kenji Sato',
        agentRole: 'AI Ethics & Equity Officer',
        stance: 'SUPPORT',
        argument: 'Transition must prioritize bus deployments in historically polluted, low-income industrial quadrants. Green transit should not be restricted only to high-income neighborhoods.',
        riskAnalysis: 'Ethical supply chain verification for lithium and cobalt sourcing is highly recommended to prevent indirect complicity in human rights violations.',
        wellBeingImpact: 'Enhances environmental justice across vulnerable census districts, matching transit equity directly with ecological goals.'
      }
    ],
    scenarios: [
      {
        id: 'sc-1-1',
        name: 'Optimized Solar Grid Integration',
        description: 'Buses charge during midday solar peaks, using low-cost clean energy and utilizing V2G discharge during peak evening load cycles.',
        probability: 65,
        wellBeingScore: 92,
        economicGrowth: 4.8,
        carbonIndex: 12,
        timeSteps: [
          { year: 'Y1', impact: 10 },
          { year: 'Y2', impact: 25 },
          { year: 'Y3', impact: 50 },
          { year: 'Y4', impact: 78 },
          { year: 'Y5', impact: 98 }
        ]
      },
      {
        id: 'sc-1-2',
        name: 'Unregulated Grid Charging',
        description: 'Buses are plugged in randomly at night using fossil-fuel base power, leading to local grid overloads and increased overnight carbon footprints.',
        probability: 25,
        wellBeingScore: 64,
        economicGrowth: 2.1,
        carbonIndex: 45,
        timeSteps: [
          { year: 'Y1', impact: 5 },
          { year: 'Y2', impact: 12 },
          { year: 'Y3', impact: 24 },
          { year: 'Y4', impact: 35 },
          { year: 'Y5', impact: 42 }
        ]
      },
      {
        id: 'sc-1-3',
        name: 'Delayed Supply Chain Stalemate',
        description: 'Severe raw mineral bottlenecks restrict battery manufacturing, delaying transition by 4 years and increasing diesel maintenance overheads.',
        probability: 10,
        wellBeingScore: 50,
        economicGrowth: -0.5,
        carbonIndex: 82,
        timeSteps: [
          { year: 'Y1', impact: -2 },
          { year: 'Y2', impact: -1 },
          { year: 'Y3', impact: 5 },
          { year: 'Y4', impact: 12 },
          { year: 'Y5', impact: 18 }
        ]
      }
    ],
    butterflyEffects: [
      {
        id: 'b-1',
        label: 'Approve 5-Year Transit Decarbonization Mandate',
        type: 'action',
        description: 'Immediate regulatory decision to invest in 100% electric fleets and localized charging infrastructure.',
        severity: 'low',
        connections: ['b-2', 'b-3']
      },
      {
        id: 'b-2',
        label: 'Surge in Depot Electricity Demand',
        type: 'immediate',
        description: 'Triggers local substation load increases of up to 14MW during fleet docking cycles.',
        severity: 'medium',
        connections: ['b-4']
      },
      {
        id: 'b-3',
        label: 'Phase-out of Local Diesel Mechanics',
        type: 'immediate',
        description: 'Decreases mechanical labor demand for legacy engines, requiring job retraining platforms.',
        severity: 'medium',
        connections: ['b-5']
      },
      {
        id: 'b-4',
        label: 'Utility Co-Investment in Grid Resiliency',
        type: 'secondary',
        description: 'Encourages the local utility provider to deploy solar-battery microgrids to insulate the urban grid network.',
        severity: 'low',
        connections: ['b-6']
      },
      {
        id: 'b-5',
        label: 'Green Collar Retraining Programs',
        type: 'secondary',
        description: 'Vouchers create a specialized clean engineering cohort, establishing a regional green tech cluster.',
        severity: 'low',
        connections: ['b-7']
      },
      {
        id: 'b-6',
        label: 'Decentralized Grid Antifragility',
        type: 'systemic',
        description: 'The city gains the ability to leverage bus battery reservoirs to back up public hospitals and community centers during severe weather grid failures.',
        severity: 'high',
        connections: []
      },
      {
        id: 'b-7',
        label: 'Regional Social Uplift',
        type: 'systemic',
        description: 'A 15% increase in high-wage jobs for historically sidelined communities and total structural compliance with emission compacts.',
        severity: 'high',
        connections: []
      }
    ],
    genome: {
      id: 'g-1',
      title: 'Active Urban Electrification Pattern',
      category: 'Infrastructure Resilience',
      reasoningPath: [
        'Establish baseline carbon offsets via localized mass transit auditing.',
        'Inject green debt funding channels to offset high initial capital barriers.',
        'Mandate localized workforce training integration alongside vendor contracts.',
        'Audit upstream raw materials before contract completion.'
      ],
      constraints: [
        'Peak grid capacity threshold: 22MW peak load.',
        'Procurement regulatory bounds: Federal Made-in-America supply mandates.',
        'Voter transit fare caps: Rate increases prohibited for first 48 months.'
      ],
      outcomes: [
        'Averted 1.4M tons of CO2 over a 12-year window.',
        'Established regional clean industrial maintenance hub supporting neighboring districts.',
        'Secured long-term operating balance improvements starting Year 7.'
      ],
      frequency: 42
    },
    explainability: {
      evidence: [
        'Operational telemetry reports from Paris Transit Authority showing a 58% lower energy-to-mile expenditure on electric buses compared to Euro-6 diesel engines.',
        'Regional pediatric asthma clinical registries highlighting a direct 22% spike in emergency treatments within 150m of diesel transit pathways.',
        'Financial analysis of Municipal Green Bond coupons demonstrating record-low yields and massive investor oversubscription (4.2x).'
      ],
      confidenceFactors: [
        'Highly mature vehicle design (98% part reliability on target chassis).',
        'State utility grid commitments (12MW excess capacity certified off-peak).',
        'Long-term battery degradation guarantee clauses (8 years / 100,000 miles).'
      ],
      risksIdentified: [
        'Geopolitical gridlocks over rare earth minerals causing battery anode pricing spikes.',
        'Lack of technical readiness in city service centers leading to initial maintenance backlog.',
        'Winter temperature range reductions affecting mileage capacity by up to 30% in freezing months.'
      ],
      alternatives: [
        { 
          title: 'CNG Hybrid Transition', 
          description: 'Transitioning to Compressed Natural Gas hybrid systems. Lower capital expenditure, but yields only 18% carbon reductions and keeps fossil dependence active.', 
          score: 58,
          cost: 'Medium',
          impact: 'Low',
          scores: {
            costEfficiency: 4,
            environmentalImpact: 2,
            citizenBenefit: 3,
            riskLevel: 2,
            implementationDifficulty: 2
          }
        },
        { 
          title: 'Hydrogen Fuel Cell Fleet', 
          description: 'Integrating hydrogen fuel cells. Outstanding range capacity, but constrained by highly immature distribution channels and green hydrogen sourcing limits.', 
          score: 72,
          cost: 'High',
          impact: 'High',
          scores: {
            costEfficiency: 2,
            environmentalImpact: 5,
            citizenBenefit: 4,
            riskLevel: 4,
            implementationDifficulty: 5
          }
        },
        { 
          title: 'Status Quo Diesel Refit', 
          description: 'Retrofitting existing buses with advanced diesel particulate filters. Negligible capital demands, but continues fuel vulnerability, local toxic emissions, and bypasses clean subsidies.', 
          score: 34,
          cost: 'Low',
          impact: 'Low',
          scores: {
            costEfficiency: 5,
            environmentalImpact: 1,
            citizenBenefit: 1,
            riskLevel: 3,
            implementationDifficulty: 1
          }
        }
      ],
      tradeOffs: [
        { factor: 'Financial Horizon', pro: 'Drastic reduction of long-term operating costs and fuel risk volatility.', con: 'Large capital expenditure requiring heavy debt leverage or municipal bond issuance.' },
        { factor: 'Operational Readiness', pro: 'Simplified engine layouts reduce standard daily replacement parts by 70%.', con: 'Complete retraining of technical personnel and complex depot-charging logistics.' },
        { factor: 'Social Equity', pro: 'Immediate reduction of asthma rates and air pollution in lower-income corridors.', con: 'Direct capital strain risks drawing funds from rural connection projects.' }
      ],
      sustainabilityReport: 'This decision is rated A+ in Ecological Transition indices. Over its life cycle, it reduces carbon intensity per passenger-mile by 84% compared to standard clean diesel. It fully adheres to the Net-Zero 2030 municipal target framework.',
      ethicalAssessment: 'Approved by AI Ethics Board. The equity distribution index shows a +14.2% positive improvement in lower-income neighborhoods near major bus lines, actively fulfilling environmental justice goals. Battery sourcing clauses require ethical mining auditing.'
    }
  }
};
