// backend/src/infrastructure/http/server.ts
import express from "express";
import cors from "cors";
import morgan from "morgan";
// import propertyRoutes from "./routes/property.routes"; 
import riskRoutes from "./routers/risk.routes";

export const app = express();

app.disable("x-powered-by");

// Globals middlewares 
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Logs HTTP
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

// Health check
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "suddenlyspaces-backend" });
});

// API routes
app.use("/risk", riskRoutes);

// 404 routes
app.use((req, res) => {
  res.status(404).json({ error: "Not Found", path: req.originalUrl });
});


export function startServer() {
  const port = Number(process.env.PORT) || 8000;
  return app.listen(port, () => {
    console.log(`[http] listening on http://localhost:${port}`);
  });
}


try {

  if (process.env.NODE_ENV !== "test" && (require as any).main === module) {
    startServer();
  }
} catch {
    // do nothing
}
