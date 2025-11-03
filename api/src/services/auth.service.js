const bcrypt = require('bcryptjs');
const UserRepository = require('../repositories/UserRepository');
const AuthMiddleware = require('../middleware/auth');
const { ValidationError, UnauthorizedError } = require('../middleware/errorHandler');
const logger = require('../utils/logger');

class AuthService {
    /**
     * Register a new user
     */
    static async register(userData) {
        try {
            // Check if user already exists
            const existingUser = await UserRepository.findByEmail(userData.email);
            if (existingUser) {
                throw new ValidationError('Email already registered');
            }

            // Hash password
            const passwordHash = await bcrypt.hash(userData.password, 10);

            // Create user
            const user = await UserRepository.create({
                email: userData.email,
                passwordHash,
                fullName: userData.fullName
            });

            // Generate token
            const token = AuthMiddleware.generateToken(user);

            logger.info('User registered successfully', { userId: user.id });

            return {
                user: this.sanitizeUser(user),
                token
            };
        } catch (error) {
            logger.error('Registration failed:', error);
            throw error;
        }
    }

    /**
     * Login user
     */
    static async login(credentials) {
        try {
            // Find user
            const user = await UserRepository.findByEmail(credentials.email);
            if (!user) {
                throw new UnauthorizedError('Invalid credentials');
            }

            // Verify password
            const isValidPassword = await bcrypt.compare(
                credentials.password,
                user.password_hash || ''
            );
            if (!isValidPassword) {
                throw new UnauthorizedError('Invalid credentials');
            }

            // Update last login
            await UserRepository.updateLastLogin(user.id);

            // Generate token
            const token = AuthMiddleware.generateToken(user);

            logger.info('User logged in successfully', { userId: user.id });

            return {
                user: this.sanitizeUser(user),
                token
            };
        } catch (error) {
            logger.error('Login failed:', error);
            throw error;
        }
    }

    /**
     * Get current user profile
     */
    static async getProfile(userId) {
        const user = await UserRepository.findById(userId);
        return this.sanitizeUser(user);
    }

    /**
     * Update user profile
     */
    static async updateProfile(userId, updates) {
        const user = await UserRepository.update(userId, updates);
        return this.sanitizeUser(user);
    }

    /**
     * Remove sensitive data from user object
     */
    static sanitizeUser(user) {
        const { password_hash, ...sanitized } = user;
        return sanitized;
    }
}

module.exports = AuthService;
