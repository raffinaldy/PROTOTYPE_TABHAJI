"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const crypto_1 = require("crypto");
const prisma_1 = require("../../lib/prisma");
exports.authService = {
    findByEmail: (email) => prisma_1.prisma.nasabah.findUnique({ where: { email } }),
    verifyPassword: (plain, hashed) => bcrypt_1.default.compare(plain, hashed),
    issueToken: (nasabah) => {
        const secret = process.env.JWT_SECRET;
        if (!secret)
            throw new Error("JWT_SECRET tidak di-set");
        const expiresIn = (process.env.JWT_EXPIRES_IN || "1d");
        const jti = (0, crypto_1.randomUUID)();
        const token = jsonwebtoken_1.default.sign({ email: nasabah.email, nama: nasabah.nama }, secret, {
            algorithm: "HS256",
            expiresIn,
            subject: nasabah.id,
            jwtid: jti,
        });
        const decoded = jsonwebtoken_1.default.decode(token);
        return { token, jti, expiresAt: decoded.exp ?? null };
    },
    blocklistToken: (jti, expSeconds, nasabahId) => prisma_1.prisma.tokenBlocklist.create({
        data: {
            jti,
            nasabahId: nasabahId ?? null,
            expiresAt: new Date(expSeconds * 1000),
        },
    }),
    isBlocked: (jti) => prisma_1.prisma.tokenBlocklist.findUnique({ where: { jti } }),
};
