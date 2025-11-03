const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');
const logger = require('./logger');

class DatabaseManager {
    constructor() {
        this.db = null;
        this.dbPath = process.env.DB_PATH || path.join(__dirname, '../../database/smartcode.db');
    }

    initialize() {
        try {
            // Ensure database directory exists
            const dbDir = path.dirname(this.dbPath);
            if (!fs.existsSync(dbDir)) {
                fs.mkdirSync(dbDir, { recursive: true });
            }

            // Initialize database connection
            this.db = new Database(this.dbPath, { 
                verbose: process.env.NODE_ENV === 'development' ? logger.info : null 
            });

            // Enable WAL mode for better concurrency
            this.db.pragma('journal_mode = WAL');
            this.db.pragma('foreign_keys = ON');
            this.db.pragma('synchronous = NORMAL');

            // Run migrations
            this.runMigrations();

            logger.info(`Database initialized successfully at ${this.dbPath}`);
            return this.db;
        } catch (error) {
            logger.error('Database initialization failed:', error);
            throw error;
        }
    }

    runMigrations() {
        try {
            // Check if database is already initialized
            const tableCheck = this.get("SELECT name FROM sqlite_master WHERE type='table' AND name='users'");
            if (tableCheck) {
                logger.info('Database already initialized, skipping migrations');
                return;
            }

            const schemaPath = path.join(__dirname, '../../database/schema.sql');
            if (fs.existsSync(schemaPath)) {
                const schema = fs.readFileSync(schemaPath, 'utf8');
                this.db.exec(schema);
                logger.info('Database schema applied successfully');
            }
        } catch (error) {
            logger.error('Migration failed:', error);
            throw error;
        }
    }

    // Helper methods for common operations
    run(sql, params = []) {
        try {
            const stmt = this.db.prepare(sql);
            return stmt.run(params);
        } catch (error) {
            logger.error('Query execution failed:', { sql, error: error.message });
            throw error;
        }
    }

    get(sql, params = []) {
        try {
            const stmt = this.db.prepare(sql);
            return stmt.get(params);
        } catch (error) {
            logger.error('Query execution failed:', { sql, error: error.message });
            throw error;
        }
    }

    all(sql, params = []) {
        try {
            const stmt = this.db.prepare(sql);
            return stmt.all(params);
        } catch (error) {
            logger.error('Query execution failed:', { sql, error: error.message });
            throw error;
        }
    }

    // Transaction support
    transaction(callback) {
        const transact = this.db.transaction(callback);
        return transact();
    }

    // Close database connection
    close() {
        if (this.db) {
            this.db.close();
            logger.info('Database connection closed');
        }
    }
}

// Singleton instance
const dbManager = new DatabaseManager();
module.exports = dbManager;
