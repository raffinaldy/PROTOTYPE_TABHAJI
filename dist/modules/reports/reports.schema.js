"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MonthlyReportQuerySchema = void 0;
const zod_1 = require("zod");
// THO-213: month format YYYY-MM
exports.MonthlyReportQuerySchema = zod_1.z.object({
    month: zod_1.z
        .string()
        .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Format month harus YYYY-MM (mis. 2026-05)"),
});
