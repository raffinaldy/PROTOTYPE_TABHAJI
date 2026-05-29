"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListMutasiQuerySchema = exports.SetorSchema = exports.CreateTabunganSchema = exports.TabunganHajiIdParamSchema = void 0;
const zod_1 = require("zod");
exports.TabunganHajiIdParamSchema = zod_1.z.object({
    id: zod_1.z.string().uuid("ID harus berupa UUID yang valid"),
});
// THO-205: Buka rekening
exports.CreateTabunganSchema = zod_1.z.object({
    nasabahId: zod_1.z.string().uuid("nasabahId harus berupa UUID yang valid"),
});
// THO-206: Setor saldo (minimum Rp 100.000)
exports.SetorSchema = zod_1.z.object({
    nominal: zod_1.z.coerce
        .number()
        .int("Nominal harus bilangan bulat")
        .positive("Nominal harus positif")
        .min(100000, "Minimum setoran Rp 100.000"),
    metode: zod_1.z
        .string()
        .trim()
        .min(1)
        .max(20)
        .optional(),
});
// THO-208: Mutasi
exports.ListMutasiQuerySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().positive().default(1),
    limit: zod_1.z.coerce.number().int().positive().max(100).default(20),
    jenis: zod_1.z.string().trim().min(1).max(20).optional(),
});
