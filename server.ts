import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

app.use(express.json({ limit: "10mb" }));

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
  if (!apiKey) {
    return null;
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

// API endpoint for AI document generation and text writing
app.post("/api/generate", async (req, res) => {
  try {
    const { system, prompt } = req.body || {};
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const ai = getAiClient();
    if (!ai) {
      return res.status(503).json({
        error: "Gemini API key is not configured. Please add GEMINI_API_KEY in Settings > Secrets.",
        code: "MISSING_API_KEY",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        systemInstruction: system || "You are a professional assistant for document generation in Zambia.",
        responseMimeType: "application/json",
      },
    });

    const text = response.text?.trim() || "";
    if (!text) {
      return res.status(502).json({ error: "The AI model returned an empty response. Please try again." });
    }

    return res.json({ text });
  } catch (error: any) {
    const rawMsg = String(error?.message || "");
    const status = typeof error?.status === "number" ? error.status : 500;
    if (status === 400 || status === 403 || rawMsg.includes("API_KEY_INVALID") || rawMsg.includes("PERMISSION_DENIED")) {
      return res.status(status === 403 ? 403 : 400).json({
        error: "Your Gemini API key appears invalid or lacks permission. Please check GEMINI_API_KEY in Settings > Secrets.",
      });
    }
    if (status === 429 || rawMsg.includes("RESOURCE_EXHAUSTED")) {
      return res.status(429).json({
        error: "Gemini API rate limit or quota exceeded. Please try again shortly or check your API key in Settings > Secrets.",
      });
    }
    console.warn("AI Generation warning:", rawMsg || "Unknown error");
    return res.status(500).json({
      error: rawMsg || "Failed to generate document content.",
    });
  }
});

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "zalemba" });
});

async function startServer() {
  if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.resolve(__dirname, "dist")));
    app.get("*", (_req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  } else {
    const { createServer } = await import("vite");
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`[Zalemba] Server running on http://0.0.0.0:${port}`);
  });
}

startServer();
