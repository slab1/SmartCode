require('dotenv').config();
const App = require('./index');
const logger = require('../utils/logger');

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || 'localhost';

async function startServer() {
    try {
        // Create and initialize app
        const appInstance = new App();
        await appInstance.initialize();

        const app = appInstance.getExpressApp();

        // Start server
        const server = app.listen(PORT, HOST, () => {
            logger.info(`Server running on http://${HOST}:${PORT}`);
            logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
            logger.info(`API available at http://${HOST}:${PORT}/api/v1`);
        });

        // Graceful shutdown
        const shutdown = async () => {
            logger.info('Shutting down gracefully...');
            
            server.close(() => {
                logger.info('HTTP server closed');
                
                // Close database connection
                const db = require('../utils/database');
                db.close();
                
                process.exit(0);
            });

            // Force shutdown after 10 seconds
            setTimeout(() => {
                logger.error('Forced shutdown after timeout');
                process.exit(1);
            }, 10000);
        };

        // Handle shutdown signals
        process.on('SIGTERM', shutdown);
        process.on('SIGINT', shutdown);

        // Handle uncaught exceptions
        process.on('uncaughtException', (error) => {
            logger.error('Uncaught exception:', error);
            shutdown();
        });

        process.on('unhandledRejection', (reason, promise) => {
            logger.error('Unhandled rejection:', { reason, promise });
            shutdown();
        });

    } catch (error) {
        logger.error('Failed to start server:', error);
        process.exit(1);
    }
}

startServer();
