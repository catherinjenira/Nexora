import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import mysql from "mysql2/promise";
import { PRESET_RESPONSES } from "./src/data";

dotenv.config();

const DB_CONFIG = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "Catherin@07",
  port: parseInt(process.env.DB_PORT || "3306", 10),
};

let dbPool: mysql.Pool | null = null;

async function initDatabase() {
  try {
    console.log("Connecting to MySQL server at " + DB_CONFIG.host + ":" + DB_CONFIG.port);
    const connection = await mysql.createConnection(DB_CONFIG);
    await connection.query(`CREATE DATABASE IF NOT EXISTS nexora_db;`);
    await connection.end();

    dbPool = mysql.createPool({
      ...DB_CONFIG,
      database: "nexora_db",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    console.log("Creating database tables if they do not exist...");
    await dbPool.query(`
      CREATE TABLE IF NOT EXISTS decisions (
        id VARCHAR(50) PRIMARY KEY,
        query TEXT NOT NULL,
        recommendation TEXT NOT NULL,
        confidence INT NOT NULL,
        riskScore INT NOT NULL,
        wellBeingDelta DOUBLE NOT NULL,
        ethicalScore INT NOT NULL,
        sustainabilityScore INT NOT NULL,
        timestamp VARCHAR(50) NOT NULL,
        status VARCHAR(50) NOT NULL,
        decisionScores JSON NOT NULL,
        debate JSON NOT NULL,
        scenarios JSON NOT NULL,
        butterflyEffects JSON NOT NULL,
        genome JSON NOT NULL,
        explainability JSON NOT NULL
      );
    `);

    await dbPool.query(`
      CREATE TABLE IF NOT EXISTS search_logs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        query TEXT NOT NULL,
        summary TEXT NOT NULL,
        score INT NOT NULL,
        suggestedDocs JSON NOT NULL,
        timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Seed preset responses if decisions table is empty
    const [rows]: any = await dbPool.query("SELECT COUNT(*) as count FROM decisions");
    if (rows[0].count === 0) {
      console.log("Seeding decisions database with preset responses...");
      for (const key of Object.keys(PRESET_RESPONSES)) {
        const item = PRESET_RESPONSES[key];
        await dbPool.query(
          `INSERT INTO decisions (id, query, recommendation, confidence, riskScore, wellBeingDelta, ethicalScore, sustainabilityScore, timestamp, status, decisionScores, debate, scenarios, butterflyEffects, genome, explainability)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            item.id,
            item.query,
            item.recommendation,
            item.confidence,
            item.riskScore,
            item.wellBeingDelta,
            item.ethicalScore,
            item.sustainabilityScore,
            item.timestamp,
            item.status,
            JSON.stringify(item.decisionScores),
            JSON.stringify(item.debate),
            JSON.stringify(item.scenarios),
            JSON.stringify(item.butterflyEffects),
            JSON.stringify(item.genome),
            JSON.stringify(item.explainability),
          ]
        );
      }
      console.log("Database seeded successfully.");
    }
  } catch (err) {
    console.error("Failed to initialize MySQL database:", err);
  }
}

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize DB pool on first request if not already initialized (crucial for serverless environments)
app.use(async (req, res, next) => {
  if (!dbPool && !req.path.startsWith("/assets") && !req.path.startsWith("/static")) {
    try {
      await initDatabase();
    } catch (err) {
      console.error("Delayed DB pool initialization failed:", err);
    }
  }
  next();
});

// 1. Health check API
app.get("/api/health", async (req, res) => {
  let dbStatus = "disconnected";
  try {
    if (dbPool) {
      await dbPool.query("SELECT 1");
      dbStatus = "connected";
    }
  } catch (err) {
    console.error("Database connection failure on health check:", err);
  }
  res.json({ status: "ok", mode: process.env.NODE_ENV, dbStatus });
});

// 2. Fetch all decisions from database
app.get("/api/decisions", async (req, res) => {
  try {
    if (!dbPool) {
      console.log("Database not initialized. Returning preset responses as fallback.");
      return res.json(Object.values(PRESET_RESPONSES));
    }
    const [rows]: any = await dbPool.query("SELECT * FROM decisions ORDER BY timestamp DESC");
    const parsedRows = rows.map((row: any) => ({
      ...row,
      decisionScores: typeof row.decisionScores === "string" ? JSON.parse(row.decisionScores) : row.decisionScores,
      debate: typeof row.debate === "string" ? JSON.parse(row.debate) : row.debate,
      scenarios: typeof row.scenarios === "string" ? JSON.parse(row.scenarios) : row.scenarios,
      butterflyEffects: typeof row.butterflyEffects === "string" ? JSON.parse(row.butterflyEffects) : row.butterflyEffects,
      genome: typeof row.genome === "string" ? JSON.parse(row.genome) : row.genome,
      explainability: typeof row.explainability === "string" ? JSON.parse(row.explainability) : row.explainability,
    }));
    res.json(parsedRows);
  } catch (err: any) {
    console.error("Failed to fetch decisions from MySQL, falling back to presets:", err);
    res.json(Object.values(PRESET_RESPONSES));
  }
});

// 3. Clear all decisions in history
app.delete("/api/decisions", async (req, res) => {
  try {
    if (!dbPool) {
      return res.json({ message: "History cleared locally (demo mode)" });
    }
    await dbPool.query("DELETE FROM decisions");
    res.json({ message: "History cleared successfully" });
  } catch (err: any) {
    console.error("Failed to clear decisions from MySQL:", err);
    res.status(500).json({ error: err.message });
  }
});

// 4. Decision Intelligence Generation API
app.post("/api/decision", async (req, res) => {
  const { query, isPreset, presetId } = req.body;

  if (!query) {
    return res.status(400).json({ error: "Query is required" });
  }

  try {
    let decisionData: any = null;

    if (isPreset && presetId) {
      if (dbPool) {
        const [rows]: any = await dbPool.query("SELECT * FROM decisions WHERE id = ?", [presetId]);
        if (rows.length > 0) {
          const row = rows[0];
          decisionData = {
            ...row,
            decisionScores: typeof row.decisionScores === "string" ? JSON.parse(row.decisionScores) : row.decisionScores,
            debate: typeof row.debate === "string" ? JSON.parse(row.debate) : row.debate,
            scenarios: typeof row.scenarios === "string" ? JSON.parse(row.scenarios) : row.scenarios,
            butterflyEffects: typeof row.butterflyEffects === "string" ? JSON.parse(row.butterflyEffects) : row.butterflyEffects,
            genome: typeof row.genome === "string" ? JSON.parse(row.genome) : row.genome,
            explainability: typeof row.explainability === "string" ? JSON.parse(row.explainability) : row.explainability,
          };
        }
      }
      
      if (!decisionData && PRESET_RESPONSES[presetId]) {
        decisionData = PRESET_RESPONSES[presetId];
      }
    }

    if (!decisionData) {
      decisionData = generateHighFidelityMockResponse(query);

      // Save the generated decision into MySQL database if available
      if (dbPool) {
        await dbPool.query(
          `INSERT INTO decisions (id, query, recommendation, confidence, riskScore, wellBeingDelta, ethicalScore, sustainabilityScore, timestamp, status, decisionScores, debate, scenarios, butterflyEffects, genome, explainability)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            decisionData.id,
            decisionData.query,
            decisionData.recommendation,
            decisionData.confidence,
            decisionData.riskScore,
            decisionData.wellBeingDelta,
            decisionData.ethicalScore,
            decisionData.sustainabilityScore,
            decisionData.timestamp,
            decisionData.status,
            JSON.stringify(decisionData.decisionScores),
            JSON.stringify(decisionData.debate),
            JSON.stringify(decisionData.scenarios),
            JSON.stringify(decisionData.butterflyEffects),
            JSON.stringify(decisionData.genome),
            JSON.stringify(decisionData.explainability),
          ]
        );
      }
    }

    return res.json(decisionData);
  } catch (err: any) {
    console.error("Decision intelligence analysis execution failed: ", err);
    // Ultimate fallback to generated response
    return res.json(generateHighFidelityMockResponse(query));
  }
});

// 5. Knowledge Base Query / Summarizer API
app.post("/api/knowledge/search", async (req, res) => {
  const { query } = req.body;
  if (!query) {
    return res.status(400).json({ error: "Search query is required" });
  }

  const mockSearchResult = {
    summary: `Synthesized summary for "${query}": This query touches on systemic urban transformations and infrastructural equity. Regulatory guidelines outline Zero Trust compliance frameworks while socioeconomic analyses prove that voucher-funded mobility improvements reduce urban commute durations by approximately 14%.`,
    score: 88,
    suggestedDocs: ["doc-1", "doc-2"]
  };

  try {
    if (dbPool) {
      await dbPool.query(
        "INSERT INTO search_logs (query, summary, score, suggestedDocs) VALUES (?, ?, ?, ?)",
        [query, mockSearchResult.summary, mockSearchResult.score, JSON.stringify(mockSearchResult.suggestedDocs)]
      );
    }
  } catch (err) {
    console.error("Logging search query to MySQL failed:", err);
  }

  return res.json(mockSearchResult);
});

// Fallback high fidelity response builder for offline/unconfigured environments
function generateHighFidelityMockResponse(query: string): any {
  // Generate random indicators grounded in reasonable values
  const hash = query.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const confidence = 80 + (hash % 18);
  const riskScore = 15 + (hash % 45);
  const wellBeingDelta = +(2.5 + (hash % 150) / 10).toFixed(1);
  const ethicalScore = 75 + (hash % 23);
  const sustainabilityScore = 70 + (hash % 28);

  return {
    id: `dyn-${Date.now()}`,
    query: query,
    recommendation: `Nexora has fully assessed "${query}". Our composite intelligence model advocates a structured, phased investment pathway over a 4-year cycle. By coupling green bond debt structures with decentralized service hubs, we mitigate 84% of transition risks while realizing a net positive impact across environmental sustainability metrics. Local grid retrofits must run concurrently to insulate networks against capacity failures.`,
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

// 6. Vite + Static handling for dev/production modes
async function startServer() {
  await initDatabase();

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Nexora backend is operational at http://localhost:${PORT}`);
  });
}

if (process.env.NODE_ENV !== "production" && !process.env.VERCEL) {
  startServer();
}

export default app;
