import { pool } from '../config/database';

export interface User {
  id: string;
  email: string;
  password_hash: string;
  full_name: string | null;
  phone_number: string | null;
  is_active: boolean;
  is_admin: boolean;
  created_at: Date;
  updated_at: Date;
}

export class UserModel {
  static async findByEmail(email: string): Promise<User | null> {
    const query = `
      SELECT * FROM users 
      WHERE email = $1 AND is_active = true
    `;
    const result = await pool.query(query, [email]);
    return result.rows[0] || null;
  }

  static async findById(id: string): Promise<User | null> {
    const query = `
      SELECT * FROM users 
      WHERE id = $1 AND is_active = true
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  static async create(data: { 
    email: string; 
    password_hash: string; 
    full_name?: string; 
    phone_number?: string;
  }): Promise<User> {
    const query = `
      INSERT INTO users (
        email, password_hash, full_name, phone_number
      ) VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const result = await pool.query(query, [
      data.email, 
      data.password_hash, 
      data.full_name || null, 
      data.phone_number || null
    ]);
    return result.rows[0];
  }
}
