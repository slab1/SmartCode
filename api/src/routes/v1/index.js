const express = require('express');
const router = express.Router();

// Import route modules
const authRoutes = require('./auth');
const projectRoutes = require('./projects');
const fileRoutes = require('./files');
const metricsRoutes = require('./metrics');
const aiRoutes = require('./ai');
const taskRoutes = require('./tasks');
const userRoutes = require('./users');

// Register routes
router.use('/auth', authRoutes);
router.use('/projects', projectRoutes);
router.use('/files', fileRoutes);
router.use('/metrics', metricsRoutes);
router.use('/ai', aiRoutes);
router.use('/tasks', taskRoutes);
router.use('/users', userRoutes);

// API info endpoint
router.get('/', (req, res) => {
    res.json({
        success: true,
        data: {
            version: '1.0.0',
            endpoints: [
                '/auth',
                '/projects',
                '/files',
                '/metrics',
                '/ai',
                '/tasks',
                '/users'
            ]
        }
    });
});

module.exports = router;
