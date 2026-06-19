import express from "express";
import path from "path";
import dns from "dns";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Ensure DNS works smoothly in all sandbox container levels
dns.setDefaultResultOrder("ipv4first");

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize the Google GenAI SDK lazily to prevent start-up failure if the key is missing.
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// Check AI availability endpoint
app.get("/api/ai/status", (req, res) => {
  const isAvailable = !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY";
  res.json({
    available: isAvailable,
    mode: isAvailable ? "live" : "sandbox",
    message: isAvailable 
      ? "FlowFinance AI Core is online and active."
      : "FlowFinance running in Local Sandbox Mode. AI outputs are premium simulated."
  });
});

// AI Coach endpoint - Handles text analysis & chat with financial history
app.post("/api/ai/coach", async (req, res) => {
  const { messages, context } = req.body;
  const genAI = getGenAI();

  const transactionsSummary = context?.transactions?.slice(0, 20).map((t: any) => 
    `- ${t.date}: ${t.title} (${t.category}) -> ${t.type === "expense" ? "-" : "+"}$${t.amount}`
  ).join("\n") || "No transactions recorded yet.";

  const budgetSummary = context?.budgets?.map((b: any) => 
    `- ${b.category}: Limit $${b.limitAmount}, Spent $${b.spentAmount}`
  ).join("\n") || "No budgets set yet.";

  const goalSummary = context?.goals?.map((g: any) => 
    `- ${g.title}: Target $${g.targetAmount}, Current $${g.currentAmount} (Deadline: ${g.deadline})`
  ).join("\n") || "No goals configured yet.";

  const systemInstruction = `You are "AURA", a premium, high-tech quantum AI Financial Coach with FlowFinance.
Your tone is futuristic, professional, objective, highly analytical, and encouraging—like a McKinsey consultant combined with a Swiss wealth manager.
You use crisp, scannable Markdown formatting with concise bullet points, bold percentages, and subtle neon labels.
Provide actionable budgeting advice, calculate actual percentage differences, spot warning signs of overspending (e.g. food/shopping), and offer quant-inspired advice.

User Context:
Current Net Worth: $${context?.metrics?.netWorth || 0}
Monthly Income: $${context?.metrics?.monthlyIncome || 0}
Monthly Expenses: $${context?.metrics?.monthlyExpenses || 0}
Savings Streak: ${context?.metrics?.savingsStreak || 0} months
Goal Achievements: ${context?.metrics?.achievementsProgress || 0}%

Financial Registry:
[RECORDS]
${transactionsSummary}

[BUDGET LIMITS]
${budgetSummary}

[GOALS MATRIX]
${goalSummary}

Analyze user inputs in light of this financial registry. If they ask generic questions, tie it back to their specific FlowFinance metrics if helpful. Always keep responses high-value, direct, and under 250 words.`;

  if (!genAI) {
    // Sandbox fallback
    const lastUserMsg = messages?.[messages.length - 1]?.parts?.[0]?.text || "hello";
    const sandboxResponse = generateSandboxCoachResponse(lastUserMsg, context);
    return res.json({ text: sandboxResponse });
  }

  try {
    // Standard contents format
    const contents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: m.parts.map((p: any) => ({ text: p.text }))
    }));

    const response = await genAI.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini AI API Error:", error);
    res.status(500).json({ 
      error: "AI Generation failed", 
      details: error.message,
      text: "🚨 AURA Quantum link experienced high latency. Restoring connection... Here is a sandbox evaluation: " + generateSandboxCoachResponse("error", context)
    });
  }
});

// AI Forecasting Endpoint - Generates a 6-month projected financial outcome
app.post("/api/ai/forecast", async (req, res) => {
  const { currentBalance, monthlyIncome, monthlyExpenses, transactions, budgets } = req.body;
  const genAI = getGenAI();

  const totalExpenseLimit = budgets?.reduce((acc: number, b: any) => acc + b.limitAmount, 0) || 0;
  const activeExpenseRate = transactions?.filter((t: any) => t.type === "expense")?.reduce((acc: number, t: any) => acc + t.amount, 0) || 0;

  const prompt = `Formulate a 6-month financial trajectory forecast for a user based on these financial states:
- Current liquidity/capital: $${currentBalance}
- Average Monthly inflow (Income): $${monthlyIncome}
- Average Monthly outflow (Expenses): $${monthlyExpenses}
- Active budget-limit commitments: $${totalExpenseLimit}
- Total actual expense output in transaction log: $${activeExpenseRate}

Construct a JSON response representing the next 6 chronological months. Provide predictions for final balances, growth trends, risk of overspending, and actionable insights. Use the requested structure.`;

  if (!genAI) {
    // Sandbox forecasting values
    const sandboxForecast = generateSandboxForecast(currentBalance, monthlyIncome, monthlyExpenses);
    return res.json({ forecast: sandboxForecast });
  }

  try {
    const response = await genAI.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an advanced fintech predictive model. You must return your forecast strictly in valid JSON format conforming to an array of objects representing future months.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["forecast"],
          properties: {
            forecast: {
              type: Type.ARRAY,
              description: "Array of 6 future months forecast metrics",
              items: {
                type: Type.OBJECT,
                required: ["month", "predictedBalance", "predictedSavings", "growthScenarioHigh", "growthScenarioLow", "potentialOverspend", "overspendRiskScore", "aiInsight"],
                properties: {
                  month: { type: Type.STRING, description: "Month name (e.g., 'Jul', 'Aug')" },
                  predictedBalance: { type: Type.NUMBER, description: "Predicted end-of-month balance" },
                  predictedSavings: { type: Type.NUMBER, description: "Potential savings added during this month" },
                  growthScenarioHigh: { type: Type.NUMBER, description: "Optimistic high growth investment projection" },
                  growthScenarioLow: { type: Type.NUMBER, description: "Cautious bottom line asset scenario" },
                  potentialOverspend: { type: Type.BOOLEAN, description: "Whether overspending risk exists" },
                  overspendRiskScore: { type: Type.NUMBER, description: "Score from 0 to 100 on spending risk" },
                  aiInsight: { type: Type.STRING, description: "A highly dynamic financial advisor sentence for this month." }
                }
              }
            }
          }
        },
        temperature: 0.2,
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json({ forecast: parsedData.forecast || generateSandboxForecast(currentBalance, monthlyIncome, monthlyExpenses) });
  } catch (error: any) {
    console.error("AI Forecasting error:", error);
    res.json({ forecast: generateSandboxForecast(currentBalance, monthlyIncome, monthlyExpenses) });
  }
});

// Dynamic Recommendations for Financial Goals
app.post("/api/ai/recommend-goal", async (req, res) => {
  const { goalTitle, targetAmount, currentAmount, deadline } = req.body;
  const genAI = getGenAI();

  const timeDiff = new Date(deadline).getTime() - new Date().getTime();
  const monthsRemaining = Math.max(1, Math.round(timeDiff / (1000 * 60 * 60 * 24 * 30.4)));
  const deficit = Math.max(0, targetAmount - currentAmount);
  const monthlySavingsNeeded = Math.round(deficit / monthsRemaining);

  const prompt = `Provide an elite algorithmic action plan to achieve this goal:
- Title: "${goalTitle}"
- Target Amount: $${targetAmount}
- Current Seed Capital: $${currentAmount}
- Time Horizon: ${monthsRemaining} months
- Required Monthly Outflow to Goal: $${monthlySavingsNeeded}/month

Provide three bullet points using futuristic fintech references (` + "`" + `Quantum compound interest` + "`" + `, ` + "`" + `micro-asset rebalancing` + "`" + `) and clear financial safety tips. Keep it extremely compact (75 words total).`;

  if (!genAI) {
    return res.json({ 
      recommendation: `🌐 [SANDBOX METRIC] To acquire "${goalTitle}" in next ${monthsRemaining} months:\n* Secure $${monthlySavingsNeeded}/month by allocating 12% of transport budget to micro-investments.\n* Boost automated savings stream. High Overlap detected between Entertainment and Shopping limits.\n* Leverage compound yield reserves.` 
    });
  }

  try {
    const response = await genAI.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.6,
      }
    });
    res.json({ recommendation: response.text });
  } catch (error) {
    res.json({ 
      recommendation: `🌐 To acquire "${goalTitle}" in next ${monthsRemaining} months:\n* Save $${monthlySavingsNeeded}/month.\n* Restructure variable spending. Avoid shopping spikes.\n* Divert minor cash flows toward target.` 
    });
  }
});


// Helper functions for Sandbox Mode
function generateSandboxCoachResponse(message: string, context: any): string {
  const cleanMsg = message.toLowerCase();
  const streak = context?.metrics?.savingsStreak || 3;
  const netWorth = context?.metrics?.netWorth || 24500;

  if (cleanMsg.includes("food") || cleanMsg.includes("eat") || cleanMsg.includes("restaurant")) {
    return `### 📊 Food Spend Velocity Alert\n\n* **Spend Increase:** Your food category matches an uptrend of **+18%** versus standard baselines.\n* **Quantum Suggestion:** Limit dining out logs to weekends only. This action would redirect **$140/month** of excess volume into your active **Savings Stream**.\n* **Efficiency Index:** Food limits are currently utilizing **92%** of the assigned neon card ceiling. Adjust with caution.`;
  }
  
  if (cleanMsg.includes("invest") || cleanMsg.includes("stock") || cleanMsg.includes("crypto") || cleanMsg.includes("yield")) {
    return `### 📈 Capital Allocation Model\n\n* **Liquidity Check:** Your current Net Worth is listed at **$${netWorth}**. Directing **15%** of monthly revenue toward high-yield investment structures is highly advised.\n* **Compound Recommendation:** Split allocations strictly: **60% ETFs/Blue-chip quants**, **30% Treasury yield curves**, and **10% high-risk assets**.\n* **Savings Coefficient:** Your savings rate trend is resilient. Maintain consistent monthly injections.`;
  }

  if (cleanMsg.includes("save") || cleanMsg.includes("goal") || cleanMsg.includes("budget")) {
    return `### 🎯 Budget Integrity Assessment\n\n* **Active Streak:** You have unlocked a **${streak}-month streak**. Your efficiency core score is optimized at **84/100**.\n* **Analysis:** Your Entertainment expenses represent the most substantial monthly leakage. Reducing this by **15%** will bolster your vacation & car funds immediately.\n* **Quant target:** Set your daily expense cushion to $45 to preserve ending liquidity.`;
  }

  return `### 🔮 Welcome, Commander. I am AURA.\n\nHere is your real-time quantum audit for the open finance ledger:\n\n* **Aura Core Rating:** **92%** Financial Health Score—due to a highly consistent **${streak}-month savings velocity**.\n* **Priority Leverage:** Reduce **Shopping & Entertainment leaks** by **$85/month** to achieve your target milestone faster.\n* **Forecasting Prediction:** Continuing at your active rate will increase your net liquid asset base by **$1,420** before next month's end cycle. Let me know if you would like me to compile or analyze specific category pools.`;
}

function generateSandboxForecast(currentBalance: number, income: number, expenses: number): any[] {
  const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  let tempBal = currentBalance || 15850;
  const netSavings = Math.max(250, (income || 5200) - (expenses || 3800));

  return months.map((m, idx) => {
    tempBal += netSavings;
    const overspend = idx === 2 || idx === 5; // Simulates some future event risk
    const risk = overspend ? 72 : 18 + idx * 5;
    return {
      month: m,
      predictedBalance: Math.round(tempBal),
      predictedSavings: Math.round(netSavings + idx * 45),
      growthScenarioHigh: Math.round(tempBal * (1 + (idx + 1) * 0.02)),
      growthScenarioLow: Math.round(tempBal * (1 + (idx + 1) * 0.005)),
      potentialOverspend: overspend,
      overspendRiskScore: risk,
      aiInsight: overspend 
        ? `⚠️ High shopping activity expected in ${m}. Restrict secondary credentials to maintain target curve.`
        : `⚡ Resilient deposit pace. Liquidity reserves predicted to expand by $${Math.round(netSavings + idx * 45)}.`
    };
  });
}

// Full-Stack Express and Vite Routing Middleware Handler
async function startServer() {
  // Setup Vite Dev Server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    // Mount Vite dev middlewares
    app.use(vite.middlewares);
  } else {
    // Production statics
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[FlowFinance Engine] Live on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to safely activate FlowFinance Engine:", err);
});
