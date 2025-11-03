const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const logger = require('../utils/logger');
const db = require('../utils/database');
const { ErrorHandler } = require('../middleware/errorHandler');
const { apiLimiter } = require('../middleware/rateLimiter');

// Import routes
const v1Routes = require('../routes/v1');

class App {
    constructor() {
        this.app = express();
        this.setupMiddleware();
        this.setupRoutes();
        this.setupErrorHandlers();
    }

    setupMiddleware() {
        // Security middleware
        this.app.use(helmet({
            contentSecurityPolicy: false, // Allow flexibility for mobile
            crossOriginEmbedderPolicy: false
        }));

        // CORS configuration for mobile clients
        this.app.use(cors({
            origin: process.env.CORS_ORIGIN || '*',
            credentials: true,
            methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
            allowedHeaders: ['Content-Type', 'Authorization']
        }));

        // Request parsing
        this.app.use(express.json({ limit: '10mb' }));
        this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

        // Response compression
        this.app.use(compression());

        // Rate limiting
        this.app.use('/api/', apiLimiter);

        // Request logging
        this.app.use((req, res, next) => {
            logger.info(`${req.method} ${req.url}`, {
                ip: req.ip,
                userAgent: req.get('user-agent')
            });
            next();
        });
    }

    setupRoutes() {
        // Health check
        this.app.get('/health', (req, res) => {
            res.json({
                success: true,
                data: {
                    status: 'healthy',
                    timestamp: Date.now(),
                    uptime: process.uptime()
                }
            });
        });

        // API routes
        this.app.use('/api/v1', v1Routes);

        // Root route
        this.app.get('/', (req, res) => {
            res.json({
                success: true,
                data: {
                    name: 'SmartCode Studio Mobile API',
                    version: '1.0.0',
                    description: 'Backend API for SmartCode Studio Mobile',
                    endpoints: {
                        health: '/health',
                        api: '/api/v1'
                    }
                }
            });
        });
    }

    setupErrorHandlers() {
        // 404 handler
        this.app.use(ErrorHandler.notFound);

        // Global error handler
        this.app.use(ErrorHandler.handle);
    }

    async initialize() {
        try {
            // Initialize database
            db.initialize();
            logger.info('Database initialized');

            // Initialize AI services (optional)
            const openai = require('../integrations/ai-services/openai');
            const anthropic = require('../integrations/ai-services/anthropic');
            
            openai.initialize();
            anthropic.initialize();

            logger.info('Application initialized successfully');
        } catch (error) {
            logger.error('Application initialization failed:', error);
            throw error;
        }
    }

    getExpressApp() {
        return this.app;
    }
}

module.exports = App;
