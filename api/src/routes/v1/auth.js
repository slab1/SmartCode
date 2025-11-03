const express = require('express');
const router = express.Router();
const AuthController = require('../../controllers/auth.controller');
const AuthMiddleware = require('../../middleware/auth');
const { ValidationMiddleware, schemas } = require('../../middleware/validation');
const { authLimiter } = require('../../middleware/rateLimiter');

// Public routes with rate limiting
router.post('/register',
    authLimiter,
    ValidationMiddleware.validateBody(schemas.userRegistration),
    AuthController.register
);

router.post('/login',
    authLimiter,
    ValidationMiddleware.validateBody(schemas.userLogin),
    AuthController.login
);

// Protected routes
router.get('/me',
    AuthMiddleware.authenticate,
    AuthController.getProfile
);

router.patch('/profile',
    AuthMiddleware.authenticate,
    AuthController.updateProfile
);

router.post('/logout',
    AuthMiddleware.authenticate,
    AuthController.logout
);

module.exports = router;
