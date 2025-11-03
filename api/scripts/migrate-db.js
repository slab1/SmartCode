const db = require('../src/utils/database');
const logger = require('../src/utils/logger');

async function runMigrations() {
    try {
        logger.info('Starting database migrations...');
        
        // Initialize database (runs schema.sql)
        db.initialize();
        
        logger.info('Database migrations completed successfully');
        process.exit(0);
    } catch (error) {
        logger.error('Migration failed:', error);
        process.exit(1);
    }
}

runMigrations();
