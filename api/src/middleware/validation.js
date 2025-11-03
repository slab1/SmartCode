const Joi = require('joi');
const logger = require('../utils/logger');

class ValidationMiddleware {
    /**
     * Validate request body against schema
     */
    static validateBody(schema) {
        return (req, res, next) => {
            const { error, value } = schema.validate(req.body, {
                abortEarly: false,
                stripUnknown: true
            });

            if (error) {
                const errors = error.details.map(detail => ({
                    field: detail.path.join('.'),
                    message: detail.message
                }));

                return res.status(400).json({
                    success: false,
                    error: {
                        code: 'VALIDATION_ERROR',
                        message: 'Request validation failed',
                        details: errors
                    }
                });
            }

            req.body = value;
            next();
        };
    }

    /**
     * Validate query parameters
     */
    static validateQuery(schema) {
        return (req, res, next) => {
            const { error, value } = schema.validate(req.query, {
                abortEarly: false,
                stripUnknown: true
            });

            if (error) {
                const errors = error.details.map(detail => ({
                    field: detail.path.join('.'),
                    message: detail.message
                }));

                return res.status(400).json({
                    success: false,
                    error: {
                        code: 'VALIDATION_ERROR',
                        message: 'Query validation failed',
                        details: errors
                    }
                });
            }

            req.query = value;
            next();
        };
    }

    /**
     * Validate URL parameters
     */
    static validateParams(schema) {
        return (req, res, next) => {
            const { error, value } = schema.validate(req.params, {
                abortEarly: false,
                stripUnknown: true
            });

            if (error) {
                const errors = error.details.map(detail => ({
                    field: detail.path.join('.'),
                    message: detail.message
                }));

                return res.status(400).json({
                    success: false,
                    error: {
                        code: 'VALIDATION_ERROR',
                        message: 'Parameter validation failed',
                        details: errors
                    }
                });
            }

            req.params = value;
            next();
        };
    }
}

// Common validation schemas
const schemas = {
    // User schemas
    userRegistration: Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(8).required(),
        fullName: Joi.string().max(100)
    }),

    userLogin: Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required()
    }),

    // Project schemas
    createProject: Joi.object({
        name: Joi.string().min(1).max(100).required(),
        description: Joi.string().max(500),
        language: Joi.string().max(50),
        framework: Joi.string().max(50)
    }),

    updateProject: Joi.object({
        name: Joi.string().min(1).max(100),
        description: Joi.string().max(500),
        status: Joi.string().valid('active', 'archived', 'deleted')
    }),

    // File schemas
    createFile: Joi.object({
        projectId: Joi.string().required(),
        path: Joi.string().required(),
        name: Joi.string().required(),
        content: Joi.string().allow(''),
        language: Joi.string().max(50)
    }),

    updateFile: Joi.object({
        content: Joi.string().allow(''),
        version: Joi.number().integer().min(1)
    }),

    // Task schemas
    createTask: Joi.object({
        projectId: Joi.string().required(),
        title: Joi.string().min(1).max(200).required(),
        description: Joi.string().max(1000),
        priority: Joi.string().valid('low', 'medium', 'high', 'urgent'),
        assigneeId: Joi.string(),
        dueDate: Joi.number().integer()
    }),

    updateTask: Joi.object({
        title: Joi.string().min(1).max(200),
        description: Joi.string().max(1000),
        status: Joi.string().valid('todo', 'in_progress', 'review', 'done', 'cancelled'),
        priority: Joi.string().valid('low', 'medium', 'high', 'urgent'),
        assigneeId: Joi.string(),
        dueDate: Joi.number().integer()
    }),

    // AI schemas
    createAIConfig: Joi.object({
        name: Joi.string().min(1).max(100).required(),
        agentType: Joi.string().valid('coach', 'architect', 'coder', 'debugger', 'devops').required(),
        modelProvider: Joi.string().valid('openai', 'anthropic', 'custom'),
        modelName: Joi.string().max(100),
        temperature: Joi.number().min(0).max(2),
        maxTokens: Joi.number().integer().min(1).max(128000),
        systemPrompt: Joi.string()
    }),

    createAIRun: Joi.object({
        projectId: Joi.string().required(),
        configId: Joi.string().required(),
        orchestrationPattern: Joi.string().valid('sequential', 'concurrent', 'group_chat', 'handoff', 'magentic'),
        inputContext: Joi.object()
    }),

    // Pagination and filtering
    listQuery: Joi.object({
        page: Joi.number().integer().min(1).default(1),
        pageSize: Joi.number().integer().min(1).max(100).default(20),
        sortBy: Joi.string(),
        sortOrder: Joi.string().valid('asc', 'desc').default('desc')
    }),

    // ID parameter
    idParam: Joi.object({
        id: Joi.string().required()
    })
};

module.exports = {
    ValidationMiddleware,
    schemas
};
