import { Router } from "express";
import { NasabahController } from "./nasabah.controller";

export const nasabahRoutes = Router();

nasabahRoutes.post("/", NasabahController.create);
nasabahRoutes.get("/", NasabahController.findAll);
nasabahRoutes.get("/:id", NasabahController.findById);
nasabahRoutes.patch("/:id", NasabahController.update);
nasabahRoutes.delete("/:id", NasabahController.remove);