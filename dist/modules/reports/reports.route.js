"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const reports_controller_1 = require("./reports.controller");
const requireAuth_1 = require("../../middleware/requireAuth");
const router = (0, express_1.Router)();
// THO-213: GET /api/v1/reports/transaksi-bulanan?month=YYYY-MM
router.get("/transaksi-bulanan", requireAuth_1.requireAuth, reports_controller_1.reportsController.monthlyTransaksi);
exports.default = router;
