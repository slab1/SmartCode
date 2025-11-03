const AuthService = require('../services/auth.service');
const logger = require('../utils/logger');

class AuthController {
    /**
     * Register new user
     * POST /api/v1/auth/register
     */
    static async register(req, res, next) {
        try {
            const result = await AuthService.register(req.body);
            
            res.status(201).json({
                success: true,
                data: result
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Login user
     * POST /api/v1/auth/login
     */
    static async login(req, res, next) {
        try {
            const result = await AuthService.login(req.body);
            
            res.json({
                success: true,
                data: result
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get current user profile
     * GET /api/v1/auth/me
     */
    static async getProfile(req, res, next) {
        try {
            const user = await AuthService.getProfile(req.user.id);
            
            res.json({
                success: true,
                data: user
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Update user profile
     * PATCH /api/v1/auth/profile
     */
    static async updateProfile(req, res, next) {
        try {
            const user = await AuthService.updateProfile(req.user.id, req.body);
            
            res.json({
                success: true,
                data: user
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * Logout user
     * POST /api/v1/auth/logout
     */
    static async logout(req, res, next) {
        try {
            // Token-based auth doesn't require server-side logout
            // Client should delete the token
            
            logger.info('User logged out', { userId: req.user.id });
            
            res.json({
                success: true,
                message: 'Logged out successfully'
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = AuthController;
