"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = requireAuth;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const prisma_1 = require("../lib/prisma");
const ts = () => new Date().toISOString();
function authError(res, code, message, status = 401) {
    return res.status(status).json({
        data: null,
        error: { code, message },
        meta: { timestamp: ts() },
    });
}
// THO-210: Middleware requireAuth.
// Verifikasi JWT dari header `Authorization: Bearer <token>`, cek blocklist (THO-211),
// lalu attach payload user ke `req.user`. 401 kalau tidak valid.
async function requireAuth(req, res, next) {
    const header = req.header("Authorization");
    if (!header || !header.toLowerCase().startsWith("bearer ")) {
        return authError(res, "UNAUTHORIZED", "Header Authorization Bearer wajib");
    }
    const token = header.slice(7).trim();
    if (!token) {
        return authError(res, "UNAUTHORIZED", "Token kosong");
    }
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        return authError(res, "SERVER_MISCONFIGURED", "JWT_SECRET belum di-set", 500);
    }
    let payload;
    try {
        const decoded = jsonwebtoken_1.default.verify(token, secret);
        if (typeof decoded === "string") {
            return authError(res, "INVALID_TOKEN", "Format token tidak valid");
        }
        payload = decoded;
    }
    catch (e) {
        if (e.name === "TokenExpiredError") {
            return authError(res, "TOKEN_EXPIRED", "Token sudah kedaluwarsa");
        }
        return authError(res, "INVALID_TOKEN", "Token tidak valid");
    }
    if (!payload.jti || !payload.sub) {
        return authError(res, "INVALID_TOKEN", "Token tidak lengkap (jti/sub)");
    }
    // Cek blocklist (token sudah di-logout)
    const blocked = await prisma_1.prisma.tokenBlocklist.findUnique({
        where: { jti: payload.jti },
    });
    if (blocked) {
        return authError(res, "TOKEN_REVOKED", "Token sudah di-logout");
    }
    req.user = {
        id: payload.sub,
        email: payload.email,
        nama: payload.nama,
    };
    req.jwtJti = payload.jti;
    if (payload.exp)
        req.jwtExp = payload.exp;
    next();
}
