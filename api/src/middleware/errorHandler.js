const logger = require('../utils/logger');

class ErrorHandler {
    /**
     * Global error handling middleware
     */
    static handle(err, req, res, next) {
        // Log error
        logger.error('Error occurred:', {
            error: err.message,
            stack: err.stack,
            url: req.url,
            method: req.method,
            user: req.user?.id
        });

        // Handle specific error types
        if (err.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                error: {
                    code: 'VALIDATION_ERROR',
                    message: err.message,
                    details: err.details
                }
            });
        }

        if (err.name === 'UnauthorizedError') {
            return res.status(401).json({
                success: false,
                error: {
                    code: 'UNAUTHORIZED',
                    message: 'Authentication required'
                }
            });
        }

        if (err.name === 'ForbiddenError') {
            return res.status(403).json({
                success: false,
                error: {
                    code: 'FORBIDDEN',
                    message: 'Insufficient permissions'
                }
            });
        }

        if (err.name === 'NotFoundError') {
            return res.status(404).json({
                success: false,
                error: {
                    code: 'NOT_FOUND',
                    message: err.message || 'Resource not found'
                }
            });
        }

        if (err.name === 'ConflictError') {
            return res.status(409).json({
                success: false,
                error: {
                    code: 'CONFLICT',
                    message: err.message
                }
            });
        }

        if (err.name === 'RateLimitError') {
            return res.status(429).json({
                success: false,
                error: {
                    code: 'RATE_LIMIT_EXCEEDED',
                    message: 'Too many requests',
                    retryAfter: err.retryAfter
                }
            });
        }

        // Default server error
        const statusCode = err.statusCode || 500;
        res.status(statusCode).json({
            success: false,
            error: {
                code: err.code || 'INTERNAL_SERVER_ERROR',
                message: process.env.NODE_ENV === 'production' 
                    ? 'An unexpected error occurred' 
                    : err.message
            }
        });
    }

    /**
     * 404 Not Found handler
     */
    static notFound(req, res) {
        res.status(404).json({
            success: false,
            error: {
                code: 'NOT_FOUND',
                message: `Route ${req.method} ${req.url} not found`
            }
        });
    }
}

// Custom error classes
class AppError extends Error {
    constructor(message, statusCode = 500, code = 'INTERNAL_SERVER_ERROR') {
        super(message);
        this.name = this.constructor.name;
        this.statusCode = statusCode;
        this.code = code;
        Error.captureStackTrace(this, this.constructor);
    }
}

class ValidationError extends AppError {
    constructor(message, details = []) {
        super(message, 400, 'VALIDATION_ERROR');
        this.details = details;
    }
}

class NotFoundError extends AppError {
    constructor(message = 'Resource not found') {
        super(message, 404, 'NOT_FOUND');
    }
}

class UnauthorizedError extends AppError {
    constructor(message = 'Unauthorized access') {
        super(message, 401, 'UNAUTHORIZED');
    }
}

class ForbiddenError extends AppError {
    constructor(message = 'Forbidden') {
        super(message, 403, 'FORBIDDEN');
    }
}

class ConflictError extends AppError {
    constructor(message) {
        super(message, 409, 'CONFLICT');
    }
}

module.exports = {
    ErrorHandler,
    AppError,
    ValidationError,
    NotFoundError,
    UnauthorizedError,
    ForbiddenError,
    ConflictError
};
