import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT) || 5000;
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY missing in server/.env");
}

const ai = new GoogleGenAI({ apiKey });

app.get("/", (_req, res) => {
  res.json({ message: "VentureLens AI server is running!" });
});

app.post("/api/analyze", async (req, res) => {
  try {
    const { idea, problem, solution, customers, innovation, revenue, competitors } = req.body;

    if (!idea || !problem || !solution || !customers) {
      res.status(400).json({ error: "Required startup details are missing." });
      return;
    }

    const prompt = `
You are VentureLens AI, a startup evaluation expert.

Evaluate this startup:

Name: ${idea}
Problem: ${problem}
Solution: ${solution}
Customers: ${customers}
Innovation: ${innovation || "Not provided"}
Revenue: ${revenue || "Not provided"}
Competitors: ${competitors || "Not provided"}

Return only valid JSON:
{
  "overallScore": 0,
  "marketDemand": 0,
  "problemSeverity": 0,
  "competition": 0,
  "innovation": 0,
  "revenuePotential": 0,
  "technicalFeasibility": 0,
  "summary": "Evaluation",
  "strengths": ["Strength 1"],
  "risks": ["Risk 1"],
  "evidenceGaps": ["Gap 1"],
  "recommendations": ["Recommendation 1"]
}

Scores: marketDemand /25, problemSeverity /15,
competition /15, innovation /15, revenuePotential /15,
technicalFeasibility /15. Total /100.

Be realistic. Do not invent market research or evidence.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.3
      }
    });

    const result = JSON.parse(response.text || "");

    console.log("Gemini evaluation successful!");

    res.json(result);

  } catch (error: unknown) {
    console.error("Actual Gemini error:", error);

    res.status(500).json({
      error: "Gemini evaluation failed",
      details: error instanceof Error ? error.message : String(error)
    });
  }
});

app.listen(PORT, () => {
  console.log(`VentureLens AI running on port ${PORT}`);
});