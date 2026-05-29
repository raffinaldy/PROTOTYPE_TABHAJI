"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tabungan_haji_controller_1 = require("./tabungan-haji.controller");
const requireAuth_1 = require("../../middleware/requireAuth");
const router = (0, express_1.Router)();
// Semua endpoint butuh authentication (THO-210)
router.use(requireAuth_1.requireAuth);
// THO-205  POST   /                -> buka rekening
// THO-207  GET    /:id             -> detail saldo & tabungan
// THO-206  POST   /:id/setor       -> setor saldo (Idempotency-Key wajib)
// THO-208  GET    /:id/mutasi      -> history mutasi (pagination + filter jenis)
// THO-212  GET    /:id/estimasi    -> estimasi tahun berangkat haji
router.post("/", tabungan_haji_controller_1.tabunganHajiController.create);
router.get("/:id", tabungan_haji_controller_1.tabunganHajiController.detail);
router.post("/:id/setor", tabungan_haji_controller_1.tabunganHajiController.setor);
router.get("/:id/mutasi", tabungan_haji_controller_1.tabunganHajiController.listMutasi);
router.get("/:id/estimasi", tabungan_haji_controller_1.tabunganHajiController.estimasi);
exports.default = router;
