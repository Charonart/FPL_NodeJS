import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserModel } from '../models/UserModel';
import { successResponse, errorResponse } from '../utils/helpers';
import { z } from 'zod';

// Validation Schemas
export const registerSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6),
    full_name: z.string().min(2),
    phone_number: z.string().optional()
  })
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string()
  })
});

export class AuthController {
  
  static async register(req: Request, res: Response) {
    try {
      const { email, password, full_name, phone_number } = req.body;

      // Check if user exists
      const existingUser = await UserModel.findByEmail(email);
      if (existingUser) {
        return errorResponse(res, 'Email đã được sử dụng', 400);
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const password_hash = await bcrypt.hash(password, salt);

      // Create user
      const user = await UserModel.create({
        email,
        password_hash,
        full_name,
        phone_number
      });

      // Generate Token
      const secret = process.env.JWT_SECRET || 'secret_key';
      const options: jwt.SignOptions = {
        expiresIn: (process.env.JWT_EXPIRES_IN || '7d') as any
      };
      
      const token = jwt.sign(
        { id: user.id, is_admin: user.is_admin },
        secret,
        options
      );

      // Return user without password
      const { password_hash: _, ...userWithoutPassword } = user;

      return successResponse(res, {
        user: userWithoutPassword,
        token
      }, 'Đăng ký thành công', 201);

    } catch (error) {
      console.error(error);
      return errorResponse(res, 'Lỗi đăng ký tài khoản', 500);
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      // Check user
      const user = await UserModel.findByEmail(email);
      if (!user) {
        return errorResponse(res, 'Email hoặc mật khẩu không đúng', 401);
      }

      // Check password
      const isMatch = await bcrypt.compare(password, user.password_hash);
      if (!isMatch) {
        return errorResponse(res, 'Email hoặc mật khẩu không đúng', 401);
      }

      // Generate Token
      const secret = process.env.JWT_SECRET || 'secret_key';
      const options: jwt.SignOptions = {
        expiresIn: (process.env.JWT_EXPIRES_IN || '7d') as any
      };

      const token = jwt.sign(
        { id: user.id, is_admin: user.is_admin },
        secret,
        options
      );

      // Return user without password
      const { password_hash: _, ...userWithoutPassword } = user;

      return successResponse(res, {
        user: userWithoutPassword,
        token
      }, 'Đăng nhập thành công');

    } catch (error) {
      console.error(error);
      return errorResponse(res, 'Lỗi đăng nhập', 500);
    }
  }

  static async getMe(req: Request, res: Response) {
    try {
      // User is attached to req by authMiddleware
      const user = (req as any).user;
      const { password_hash: _, ...userWithoutPassword } = user;
      
      return successResponse(res, userWithoutPassword, 'Lấy thông tin thành công');
    } catch (error) {
      return errorResponse(res, 'Lỗi lấy thông tin', 500);
    }
  }
}
