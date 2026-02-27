"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = exports.loginSchema = exports.registerSchema = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const UserModel_1 = require("../models/UserModel");
const helpers_1 = require("../utils/helpers");
const zod_1 = require("zod");
// Validation Schemas
exports.registerSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email(),
        password: zod_1.z.string().min(6),
        full_name: zod_1.z.string().min(2),
        phone_number: zod_1.z.string().optional()
    })
});
exports.loginSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email(),
        password: zod_1.z.string()
    })
});
class AuthController {
    static async register(req, res) {
        try {
            const { email, password, full_name, phone_number } = req.body;
            // Check if user exists
            const existingUser = await UserModel_1.UserModel.findByEmail(email);
            if (existingUser) {
                return (0, helpers_1.errorResponse)(res, 'Email đã được sử dụng', 400);
            }
            // Hash password
            const salt = await bcryptjs_1.default.genSalt(10);
            const password_hash = await bcryptjs_1.default.hash(password, salt);
            // Create user
            const user = await UserModel_1.UserModel.create({
                email,
                password_hash,
                full_name,
                phone_number
            });
            // Generate Token
            const secret = process.env.JWT_SECRET || 'secret_key';
            const options = {
                expiresIn: (process.env.JWT_EXPIRES_IN || '7d')
            };
            const token = jsonwebtoken_1.default.sign({ id: user.id, is_admin: user.is_admin }, secret, options);
            // Return user without password
            const { password_hash: _, ...userWithoutPassword } = user;
            return (0, helpers_1.successResponse)(res, {
                user: userWithoutPassword,
                token
            }, 'Đăng ký thành công', 201);
        }
        catch (error) {
            console.error(error);
            return (0, helpers_1.errorResponse)(res, 'Lỗi đăng ký tài khoản', 500);
        }
    }
    static async login(req, res) {
        try {
            const { email, password } = req.body;
            // Check user
            const user = await UserModel_1.UserModel.findByEmail(email);
            if (!user) {
                return (0, helpers_1.errorResponse)(res, 'Email hoặc mật khẩu không đúng', 401);
            }
            // Check password
            const isMatch = await bcryptjs_1.default.compare(password, user.password_hash);
            if (!isMatch) {
                return (0, helpers_1.errorResponse)(res, 'Email hoặc mật khẩu không đúng', 401);
            }
            // Generate Token
            const secret = process.env.JWT_SECRET || 'secret_key';
            const options = {
                expiresIn: (process.env.JWT_EXPIRES_IN || '7d')
            };
            const token = jsonwebtoken_1.default.sign({ id: user.id, is_admin: user.is_admin }, secret, options);
            // Return user without password
            const { password_hash: _, ...userWithoutPassword } = user;
            return (0, helpers_1.successResponse)(res, {
                user: userWithoutPassword,
                token
            }, 'Đăng nhập thành công');
        }
        catch (error) {
            console.error(error);
            return (0, helpers_1.errorResponse)(res, 'Lỗi đăng nhập', 500);
        }
    }
    static async getMe(req, res) {
        try {
            // User is attached to req by authMiddleware
            const user = req.user;
            const { password_hash: _, ...userWithoutPassword } = user;
            return (0, helpers_1.successResponse)(res, userWithoutPassword, 'Lấy thông tin thành công');
        }
        catch (error) {
            return (0, helpers_1.errorResponse)(res, 'Lỗi lấy thông tin', 500);
        }
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=AuthController.js.map