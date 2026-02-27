"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
const database_1 = require("../config/database");
class UserModel {
    static async findByEmail(email) {
        const query = `
      SELECT * FROM users 
      WHERE email = $1 AND is_active = true
    `;
        const result = await database_1.pool.query(query, [email]);
        return result.rows[0] || null;
    }
    static async findById(id) {
        const query = `
      SELECT * FROM users 
      WHERE id = $1 AND is_active = true
    `;
        const result = await database_1.pool.query(query, [id]);
        return result.rows[0] || null;
    }
    static async create(data) {
        const query = `
      INSERT INTO users (
        email, password_hash, full_name, phone_number
      ) VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
        const result = await database_1.pool.query(query, [
            data.email,
            data.password_hash,
            data.full_name || null,
            data.phone_number || null
        ]);
        return result.rows[0];
    }
}
exports.UserModel = UserModel;
//# sourceMappingURL=UserModel.js.map