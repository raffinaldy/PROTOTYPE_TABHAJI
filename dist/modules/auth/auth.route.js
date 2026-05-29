"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("./auth.controller");
const requireAuth_1 = require("../../middleware/requireAuth");
const router = (0, express_1.Router)();
// THO-209 POST /login   -> login + return JWT
// THO-211 POST /logout  -> blocklist token (requireAuth)
router.post("/login", auth_controller_1.authController.login);
router.post("/logout", requireAuth_1.requireAuth, auth_controller_1.authController.logout);
exports.default = router;
