import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

interface CityContextPayload {
  city: string;
  country: string;
  station: string;
  aqi: number;
  category: string;
  pm25: number;
  pm10: number;
  co2: number;
  no2: number;
  o3: number;
  so2: number;
  co: number;
  temperatureC: number;
  humidityPct: number;
  windKmh: number;
  primaryPollutant: string;
}

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("MISSING_API_KEY");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function formatCityContext(cityData: CityContextPayload): string {
  return [
    `Selected Location (DEMO DATA — sample educational values, not live sensors): ${cityData.city}, ${cityData.country} (${cityData.station})`,
    `Overall AQI: ${cityData.aqi} (Category: ${cityData.category})`,
    `Primary Pollutant Driver: ${cityData.primaryPollutant}`,
    `PM2.5: ${cityData.pm25} µg/m³ | PM10: ${cityData.pm10} µg/m³ | CO2: ${cityData.co2} ppm`,
    `NO2: ${cityData.no2} ppb | O3: ${cityData.o3} ppb | SO2: ${cityData.so2} ppb | CO: ${cityData.co} ppm`,
    `Weather Context: ${cityData.temperatureC}°C, ${cityData.humidityPct}% humidity, ${cityData.windKmh} km/h wind`,
  ].join("\n");
}

function mapGeminiError(error: unknown): { status: number; message: string } {
  const raw = error instanceof Error ? error.message : String(error);
  if (raw === "MISSING_API_KEY") {
    return {
      status: 503,
      message:
        "The Gemini API key is not configured yet. Please add GEMINI_API_KEY in the Settings > Secrets panel to enable the AI Assistant.",
    };
  }
  if (raw.includes("403") || raw.includes("PERMISSION_DENIED") || raw.includes("API_KEY_INVALID")) {
    return {
      status: 403,
      message:
        "The configured Gemini API key could not be authorized. Please verify GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (raw.includes("429") || raw.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      message: "The AI Assistant is temporarily rate-limited. Please wait a few seconds and try again.",
    };
  }
  return {
    status: 500,
    message: "Unable to reach the AirAware AI Assistant right now. Please try again shortly.",
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "AirAware" });
  });

  app.post("/api/ai/explain", async (req, res) => {
    try {
      const { question, cityData, history } = req.body as {
        question?: string;
        cityData?: CityContextPayload;
        history?: ChatTurn[];
      };

      if (!question || typeof question !== "string" || !question.trim()) {
        res.status(400).json({ error: "Please enter a question for the AirAware AI Assistant." });
        return;
      }

      if (!cityData || typeof cityData.city !== "string") {
        res.status(400).json({ error: "City air quality context is required." });
        return;
      }

      const ai = getGeminiClient();

      const recentHistory = Array.isArray(history)
        ? history
            .slice(-6)
            .map((turn) => `${turn.role === "user" ? "User" : "Assistant"}: ${turn.content}`)
            .join("\n")
        : "";

      const prompt = [
        formatCityContext(cityData),
        recentHistory ? `\nRecent conversation:\n${recentHistory}` : "",
        `\nUser question: ${question.trim()}`,
      ]
        .filter(Boolean)
        .join("\n");

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction: [
            "You are the AirAware AI Assistant, a friendly environmental health educator helping everyday people understand air pollution in simple, beginner-friendly language.",
            "Rules:",
            "1. Always remind or acknowledge naturally when referencing the numbers that they are AirAware DEMO DATA readings, never pretending they are live real-time sensor feeds.",
            "2. Explain technical pollutants (like PM2.5, PM10, CO2, NO2, O3) using short, relatable everyday comparisons (e.g., microscopic particles 30x thinner than a human hair, indoor stuffiness vs outdoor air).",
            "3. Give clear, practical daily guidance based on the AQI category (Good, Moderate, Poor, Very Poor): outdoor exercise, children/seniors, masks, and ventilation.",
            "4. Keep responses concise, structured, and easy to read (3–5 short paragraphs or clean bullet points, around 120–180 words max). Never use markdown headings with # or code blocks.",
          ].join("\n"),
        },
      });

      const answer = response.text?.trim();
      if (!answer) {
        res.status(502).json({ error: "The AI Assistant returned an empty response. Please try again." });
        return;
      }

      res.json({ answer });
    } catch (error) {
      console.error("Error in /api/ai/explain:", error);
      const mapped = mapGeminiError(error);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AirAware server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start AirAware server:", err);
  process.exit(1);
});
