import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Database class - Singleton pattern for PostgreSQL connection pool
 */
class Database {
  private static instance: Database;
  private pool: Pool;

  private constructor() {
    this.pool = new Pool({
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
  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  /**
   * Get the connection pool
   */
  public getPool(): Pool {
    return this.pool;
  }

  /**
   * Test database connection
   */
  public async testConnection(): Promise<boolean> {
    try {
      const client = await this.pool.connect();
      client.release();
      return true;
    } catch (error) {
      console.error('❌ Database connection test failed:', error);
      return false;
    }
  }
}

// Export singleton instance
export const db = Database.getInstance();
export const pool = db.getPool();
