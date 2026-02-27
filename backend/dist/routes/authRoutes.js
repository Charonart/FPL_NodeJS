"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AuthController_1 = require("../controllers/AuthController");
const validationMiddleware_1 = require("../middleware/validationMiddleware");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = (0, express_1.Router)();
router.post('/register', (0, validationMiddleware_1.validate)(AuthController_1.registerSchema), AuthController_1.AuthController.register);
router.post('/login', (0, validationMiddleware_1.validate)(AuthController_1.loginSchema), AuthController_1.AuthController.login);
router.get('/me', authMiddleware_1.authMiddleware, AuthController_1.AuthController.getMe);
exports.default = router;
//# sourceMappingURL=authRoutes.js.map