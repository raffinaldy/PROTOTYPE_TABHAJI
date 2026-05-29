"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NasabahController = void 0;
const library_1 = require("@prisma/client/runtime/library");
const zod_1 = require("zod");
const nasabah_schema_1 = require("./nasabah.schema");
const nasabah_service_1 = require("./nasabah.service");
exports.NasabahController = {
    async create(req, res) {
        const parsed = nasabah_schema_1.CreateNasabahSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                error: "VALIDATION_ERROR",
                details: zod_1.z.flattenError(parsed.error).fieldErrors,
            });
        }
        try {
            const nasabah = await nasabah_service_1.nasabahService.create(parsed.data);
            return res.status(201).json(nasabah);
        }
        catch (err) {
            if (err instanceof library_1.PrismaClientKnownRequestError && err.code === "P2002") {
                const field = err.meta?.target?.[0] ?? "field";
                return res.status(409).json({
                    error: "DUPLICATE_ENTRY",
                    message: `${field} sudah terdaftar`,
                });
            }
            throw err;
        }
    },
    async findAll(req, res) {
        const data = await nasabah_service_1.nasabahService.findAll();
        return res.status(200).json({
            data,
            total: data.length,
        });
    },
    async findById(req, res) {
        const paramsParsed = nasabah_schema_1.NasabahIdParamSchema.safeParse(req.params);
        if (!paramsParsed.success) {
            return res.status(400).json({
                error: "VALIDATION_ERROR",
                details: zod_1.z.flattenError(paramsParsed.error).fieldErrors,
            });
        }
        const nasabah = await nasabah_service_1.nasabahService.findById(paramsParsed.data.id);
        if (!nasabah) {
            return res.status(404).json({
                error: "NOT_FOUND",
                message: `Nasabah dengan id ${paramsParsed.data.id} tidak ditemukan`,
            });
        }
        return res.status(200).json(nasabah);
    },
    async update(req, res) {
        const paramsParsed = nasabah_schema_1.NasabahIdParamSchema.safeParse(req.params);
        if (!paramsParsed.success) {
            return res.status(400).json({
                error: "VALIDATION_ERROR",
                details: zod_1.z.flattenError(paramsParsed.error).fieldErrors,
            });
        }
        const bodyParsed = nasabah_schema_1.UpdateNasabahSchema.safeParse(req.body);
        if (!bodyParsed.success) {
            return res.status(400).json({
                error: "VALIDATION_ERROR",
                details: zod_1.z.flattenError(bodyParsed.error).fieldErrors,
            });
        }
        try {
            const nasabah = await nasabah_service_1.nasabahService.update(paramsParsed.data.id, bodyParsed.data);
            return res.status(200).json(nasabah);
        }
        catch (err) {
            if (err instanceof library_1.PrismaClientKnownRequestError) {
                if (err.code === "P2025") {
                    return res.status(404).json({
                        error: "NOT_FOUND",
                        message: `Nasabah dengan id ${paramsParsed.data.id} tidak ditemukan`,
                    });
                }
                if (err.code === "P2002") {
                    const field = err.meta?.target?.[0] ?? "field";
                    return res.status(409).json({
                        error: "DUPLICATE_ENTRY",
                        message: `${field} sudah terdaftar`,
                    });
                }
            }
            throw err;
        }
    },
    async remove(req, res) {
        const paramsParsed = nasabah_schema_1.NasabahIdParamSchema.safeParse(req.params);
        if (!paramsParsed.success) {
            return res.status(400).json({
                error: "VALIDATION_ERROR",
                details: zod_1.z.flattenError(paramsParsed.error).fieldErrors,
            });
        }
        try {
            await nasabah_service_1.nasabahService.remove(paramsParsed.data.id);
            return res.status(204).send();
        }
        catch (err) {
            if (err instanceof library_1.PrismaClientKnownRequestError && err.code === "P2025") {
                return res.status(404).json({
                    error: "NOT_FOUND",
                    message: `Nasabah dengan id ${paramsParsed.data.id} tidak ditemukan`,
                });
            }
            if (err instanceof library_1.PrismaClientKnownRequestError && err.code === "P2003") {
                return res.status(409).json({
                    error: "CONFLICT",
                    message: "Nasabah tidak dapat dihapus karena masih memiliki data tabungan terkait",
                });
            }
            throw err;
        }
    },
};
