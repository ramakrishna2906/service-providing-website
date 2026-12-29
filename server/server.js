import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

import { connectDB, getDBStatus } from "./config/db.js";
import servicesRouter from "./routes/services.js";
import casesRouter from "./routes/cases.js";
import ticketsRouter from "./routes/tickets.js";
import estimateRouter from "./routes/estimate.js";
import newsletterRouter from "./routes/newsletter.js";
import authRouter from "./routes/auth.js";
import { isMailerConfigured } from "./services/mailer.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 5000;

/* ---------- Security & Logging Middleware ---------- */
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim());

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 250,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please slow down and try again shortly." },
});

app.use("/api", apiLimiter);

/* ---------- Health Check ---------- */
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "arohaforever-services-api",
    db: getDBStatus(),
    email: isMailerConfigured() ? "configured" : "not_configured",
    notifyRecipient: process.env.NOTIFY_EMAIL || "malladiramakrishna54@gmail.com",
    timestamp: new Date().toISOString(),
  });
});

/* ---------- REST API Routes ---------- */
app.use("/api/services", servicesRouter);
app.use("/api/cases", casesRouter);
app.use("/api/tickets", ticketsRouter);
app.use("/api/estimate", estimateRouter);
app.use("/api/newsletter", newsletterRouter);
app.use("/api/auth", authRouter);

/* ---------- Production SPA Serving (client/dist) ---------- */
const clientDist = path.resolve(__dirname, "../client/dist");
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api")) return next();
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

app.use("/api", notFoundHandler);
app.use(errorHandler);

/* ---------- Start Server ---------- */
async function start() {
  try {
    await connectDB();
  } catch (err) {
    console.warn(
      `[server] Starting WITHOUT live MongoDB connection (${err.message}). Check MONGODB_URI in server/.env.`
    );
  }

  app.listen(PORT, () => {
    console.log(`[server] Arohaforever API listening on http://localhost:${PORT}`);
  });
}

start();
