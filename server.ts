import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { generateAcrosticChat, generateWeave } from "./server/gemini.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === "production";

app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "acrostic-labs",
    hasApiKey: Boolean(
      process.env.GEMINI_API_KEY &&
        process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY"
    ),
  });
});

app.post("/api/acrostic/weave", async (req, res) => {
  try {
    const body = req.body || {};
    const result = await generateWeave({
      surface: body.surface === "social" ? "social" : "publisher",
      adWord: String(body.adWord || "DISCOUNTS"),
      brandName: String(body.brandName || body.adWord || "Everyday Discounts"),
      brandValueProp: String(body.brandValueProp || ""),
      headline: String(body.headline || ""),
      articleContext: String(body.articleContext || ""),
      authorVoice: body.authorVoice ? String(body.authorVoice) : undefined,
      denseContextLines: Array.isArray(body.denseContextLines)
        ? body.denseContextLines.map(String)
        : undefined,
    });
    res.json(result);
  } catch (err: any) {
    console.error("[/api/acrostic/weave] Error:", err?.message || err);
    const status =
      typeof err?.status === "number" && err.status >= 400 && err.status < 600
        ? err.status
        : 500;
    const message = formatApiError(err);
    res.status(status).json({ error: message });
  }
});

app.post("/api/acrostic/chat", async (req, res) => {
  try {
    const body = req.body || {};
    const result = await generateAcrosticChat({
      prompt: String(body.prompt || ""),
      adWord: String(body.adWord || "DISCOUNTS"),
      brandName: String(body.brandName || body.adWord || "Everyday Discounts"),
      brandValueProp: String(body.brandValueProp || ""),
      history: Array.isArray(body.history) ? body.history : [],
    });
    res.json(result);
  } catch (err: any) {
    console.error("[/api/acrostic/chat] Error:", err?.message || err);
    const status =
      typeof err?.status === "number" && err.status >= 400 && err.status < 600
        ? err.status
        : 500;
    const message = formatApiError(err);
    res.status(status).json({ error: message });
  }
});

function formatApiError(err: any): string {
  const raw = String(err?.message || "Unexpected server error.");
  if (raw.includes("API_KEY_INVALID") || raw.includes("PERMISSION_DENIED")) {
    return "Please check your Gemini API key in the Settings > Secrets panel.";
  }
  if (raw.includes("RESOURCE_EXHAUSTED") || raw.includes("429")) {
    return "Gemini API rate limit reached on the current key. Please wait briefly or select a higher-quota key in the Settings > Secrets panel.";
  }
  return raw;
}

async function startServer() {
  if (isProduction) {
    const distDir = path.resolve(__dirname, "dist");
    const fallbackDist = path.resolve(__dirname);
    const staticRoot = fs.existsSync(path.join(distDir, "index.html"))
      ? distDir
      : fallbackDist;

    app.use(express.static(staticRoot));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(staticRoot, "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Acrostic Labs server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
