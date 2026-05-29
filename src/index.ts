import "dotenv/config";
import express from "express";

(BigInt.prototype as any).toJSON = function () {
  return this.toString();
};

import cors from "cors";
import helmet from "helmet";
import { nasabahRoutes } from "./modules/nasabah/nasabah.route";
import authRoutes from "./modules/auth/auth.route";
import tabunganHajiRoutes from "./modules/tabungan-haji/tabungan-haji.route";
import reportsRoutes from "./modules/reports/reports.route";

const app = express();
const port = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    service: "tabungan_haji_api",
    status: "running",
    endpoints: {
      health: "/health",
      nasabah: "/api/v1/nasabah",
      auth: "/api/v1/auth",
      tabunganHaji: "/api/v1/tabungan-haji",
      reports: "/api/v1/reports",
    },
  });
});

app.get("/health", (req, res) =>{
  res.json({
    status : "ok",
    service : "tabungan_haji_api",
    timestamp : new Date().toISOString(),
  });
})

app.use("/api/v1/nasabah", nasabahRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tabungan-haji", tabunganHajiRoutes);
app.use("/api/v1/reports", reportsRoutes);

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: "INTERNAL_SERVER_ERROR" });
});

app.listen(port, () => {
  console.log(`Tabungan Haji API listening on port ${port}`);
});