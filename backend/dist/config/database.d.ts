import { Pool } from 'pg';
/**
 * Database class - Singleton pattern for PostgreSQL connection pool
 */
declare class Database {
    private static instance;
    private pool;
    private constructor();
    /**
     * Get singleton instance
     */
    static getInstance(): Database;
    /**
     * Get the connection pool
     */
    getPool(): Pool;
    /**
     * Test database connection
     */
    testConnection(): Promise<boolean>;
}
export declare const db: Database;
export declare const pool: Pool;
export {};
//# sourceMappingURL=database.d.ts.map