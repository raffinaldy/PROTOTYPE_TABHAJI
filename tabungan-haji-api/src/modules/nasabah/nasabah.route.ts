import { Router } from "express";
import { NasabahController } from "./nasabah.controller";
import { requireAuth } from "../../middleware/requireAuth";

export const nasabahRoutes = Router();

// Semua endpoint nasabah berisi data PII -> wajib autentikasi (RISK-1)
nasabahRoutes.use(requireAuth);

nasabahRoutes.post("/", NasabahController.create);
nasabahRoutes.get("/", NasabahController.findAll);
nasabahRoutes.get("/:id", NasabahController.findById);
nasabahRoutes.patch("/:id", NasabahController.update);
nasabahRoutes.delete("/:id", NasabahController.remove);