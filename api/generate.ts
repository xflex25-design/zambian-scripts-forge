import { GoogleGenAI } from "@google/genai";

const GUEST_BURST_LIMIT = 5;
const GUEST_BURST_WINDOW_MS = 15 * 60 * 1000;
const GUEST_DAILY_LIMIT = 15;
const USER_BURST_LIMIT = 30;
const USER_BURST_WINDOW_MS = 15 * 60 * 1000;
const USER_DAILY_LIMIT = 120;
const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_RATE_KEYS = 10000;

const requestLog = new Map<string, number[]>();

function getClientIp(req: any): string {
  const fwd = req?.headers?.["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.trim()) {
    return fwd.split(",")[0].trim();
  }
  const realIp = req?.headers?.["x-real-ip"];
  if (typeof realIp === "string" && realIp.trim()) {
    return realIp.trim();
  }
  return req?.socket?.remoteAddress || "unknown";
}

async function resolveVerifiedUserId(authHeader?: string): Promise<string | null> {
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
  const token = authHeader.slice(7).trim();
  if (!token || token.startsWith("local_session_")) return null;

  const supabaseUrl = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "").trim().replace(/\/+$/, "");
  const supabaseKey = (
    process.env.SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY ||
    ""
  ).trim();

  if (!supabaseUrl || !supabaseKey || supabaseUrl.includes("placeholder-project")) {
    return null;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  try {
    const res = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: {
        Authorization: `Bearer ${token}`,
        apikey: supabaseKey,
      },
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { id?: string };
    return typeof data?.id === "string" && data.id ? data.id : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function checkRateLimit(key: string, isGuest: boolean): {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSec: number;
  reason?: string;
} {
  const now = Date.now();
  const burstLimit = isGuest ? GUEST_BURST_LIMIT : USER_BURST_LIMIT;
  const burstWindow = isGuest ? GUEST_BURST_WINDOW_MS : USER_BURST_WINDOW_MS;
  const dailyLimit = isGuest ? GUEST_DAILY_LIMIT : USER_DAILY_LIMIT;

  if (requestLog.size > MAX_RATE_KEYS) {
    for (const [k, timestamps] of requestLog.entries()) {
      const fresh = timestamps.filter((t) => now - t < DAY_MS);
      if (fresh.length === 0) requestLog.delete(k);
      else requestLog.set(k, fresh);
    }
  }

  const history = (requestLog.get(key) || []).filter((t) => now - t < DAY_MS);
  const burstHistory = history.filter((t) => now - t < burstWindow);

  if (burstHistory.length >= burstLimit) {
    const oldestBurst = burstHistory[0];
    const retryAfterSec = Math.max(1, Math.ceil((burstWindow - (now - oldestBurst)) / 1000));
    requestLog.set(key, history);
    return {
      allowed: false,
      limit: burstLimit,
      remaining: 0,
      retryAfterSec,
      reason: isGuest
        ? `Guest rate limit reached (up to ${GUEST_BURST_LIMIT} AI generations per 15 minutes). Please wait a few minutes or sign in for higher limits.`
        : "Rate limit reached. Please wait a few minutes before generating again.",
    };
  }

  if (history.length >= dailyLimit) {
    const oldestDay = history[0];
    const retryAfterSec = Math.max(1, Math.ceil((DAY_MS - (now - oldestDay)) / 1000));
    requestLog.set(key, history);
    return {
      allowed: false,
      limit: dailyLimit,
      remaining: 0,
      retryAfterSec,
      reason: isGuest
        ? `Daily guest limit reached (up to ${GUEST_DAILY_LIMIT} AI generations per day). Please sign in or try again tomorrow.`
        : "Daily generation limit reached. Please try again tomorrow.",
    };
  }

  history.push(now);
  requestLog.set(key, history);
  return {
    allowed: true,
    limit: burstLimit,
    remaining: Math.max(0, burstLimit - (burstHistory.length + 1)),
    retryAfterSec: 0,
  };
}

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

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = req.body;
    if (!body || typeof body !== "object") {
      return res.status(400).json({ error: "Invalid JSON request body." });
    }

    const { system, prompt } = body as { system?: unknown; prompt?: unknown };
    if (typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({ error: "Prompt is required." });
    }
    if (prompt.length > 16000) {
      return res.status(400).json({ error: "Prompt is too long (maximum 16,000 characters)." });
    }
    if (system !== undefined && (typeof system !== "string" || system.length > 8000)) {
      return res.status(400).json({ error: "Invalid system instructions." });
    }

    const verifiedUserId = await resolveVerifiedUserId(req.headers?.authorization);
    const isGuest = !verifiedUserId;
    const rateKey = isGuest ? `guest:${getClientIp(req)}` : `user:${verifiedUserId}`;
    const rate = checkRateLimit(rateKey, isGuest);

    res.setHeader("X-RateLimit-Limit", String(rate.limit));
    res.setHeader("X-RateLimit-Remaining", String(rate.remaining));
    if (!rate.allowed) {
      res.setHeader("Retry-After", String(rate.retryAfterSec));
      return res.status(429).json({
        error: rate.reason || "Too many requests. Please wait before trying again.",
        code: isGuest ? "GUEST_RATE_LIMIT" : "USER_RATE_LIMIT",
        retryAfterSec: rate.retryAfterSec,
      });
    }

    const ai = getAiClient();
    if (!ai) {
      return res.status(503).json({
        error: "Gemini API key is not configured on the server.",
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

    return res.status(200).json({ text });
  } catch (error: any) {
    const rawMsg = String(error?.message || "");
    const status = typeof error?.status === "number" ? error.status : 500;
    if (status === 400 || status === 403 || rawMsg.includes("API_KEY_INVALID") || rawMsg.includes("PERMISSION_DENIED")) {
      return res.status(status === 403 ? 403 : 400).json({
        error: "The server Gemini API key appears invalid or lacks permission.",
      });
    }
    if (status === 429 || rawMsg.includes("RESOURCE_EXHAUSTED")) {
      return res.status(429).json({
        error: "AI service rate limit exceeded. Please try again shortly.",
      });
    }
    return res.status(500).json({ error: "Failed to generate document." });
  }
}
