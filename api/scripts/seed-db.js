const bcrypt = require('bcryptjs');
const db = require('../src/utils/database');
const IdGenerator = require('../src/utils/idGenerator');
const DateUtils = require('../src/utils/dateUtils');
const logger = require('../src/utils/logger');

async function seedDatabase() {
    try {
        logger.info('Starting database seeding...');
        
        // Initialize database
        db.initialize();
        
        // Create demo user
        const passwordHash = await bcrypt.hash('demo123', 10);
        const userId = IdGenerator.generate();
        
        db.run(
            `INSERT OR IGNORE INTO users (id, email, password_hash, full_name, role, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [userId, 'demo@smartcode.dev', passwordHash, 'Demo User', 'user', DateUtils.now(), DateUtils.now()]
        );
        
        logger.info('Demo user created: demo@smartcode.dev / demo123');
        
        // Create demo project
        const projectId = IdGenerator.generateWithPrefix('proj');
        db.run(
            `INSERT OR IGNORE INTO projects (id, name, description, owner_id, language, status, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [projectId, 'Demo Project', 'A sample project for testing', userId, 'javascript', 'active', 
             DateUtils.now(), DateUtils.now()]
        );
        
        logger.info('Demo project created');
        
        logger.info('Database seeding completed successfully');
        process.exit(0);
    } catch (error) {
        logger.error('Seeding failed:', error);
        process.exit(1);
    }
}

seedDatabase();
