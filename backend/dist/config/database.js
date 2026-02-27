"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool = exports.db = void 0;
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
/**
 * Database class - Singleton pattern for PostgreSQL connection pool
 */
class Database {
    constructor() {
        this.pool = new pg_1.Pool({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '123',
            database: process.env.DB_NAME || 'sieuthivina',
            port: parseInt(process.env.DB_PORT || '5432'),
        });
        // Log connection status
        this.pool.on('connect', () => {
            console.log('🐘 Database connected successfully');
        });
        this.pool.on('error', (err) => {
            console.error('❌ Database connection error:', err);
        });
    }
    /**
     * Get singleton instance
     */
    static getInstance() {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }
    /**
     * Get the connection pool
     */
    getPool() {
        return this.pool;
    }
    /**
     * Test database connection
     */
    async testConnection() {
        try {
            const client = await this.pool.connect();
            client.release();
            return true;
        }
        catch (error) {
            console.error('❌ Database connection test failed:', error);
            return false;
        }
    }
}
// Export singleton instance
exports.db = Database.getInstance();
exports.pool = exports.db.getPool();
//# sourceMappingURL=database.js.map