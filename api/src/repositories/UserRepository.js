const db = require('../utils/database');
const IdGenerator = require('../utils/idGenerator');
const DateUtils = require('../utils/dateUtils');
const { NotFoundError } = require('../middleware/errorHandler');

class UserRepository {
    static async create(userData) {
        const user = {
            id: IdGenerator.generate(),
            email: userData.email,
            password_hash: userData.passwordHash,
            full_name: userData.fullName || null,
            avatar_url: userData.avatarUrl || null,
            role: userData.role || 'user',
            created_at: DateUtils.now(),
            updated_at: DateUtils.now(),
            last_login_at: null
        };

        db.run(
            `INSERT INTO users (id, email, password_hash, full_name, avatar_url, role, created_at, updated_at, last_login_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [user.id, user.email, user.password_hash, user.full_name, user.avatar_url, user.role, 
             user.created_at, user.updated_at, user.last_login_at]
        );

        return this.findById(user.id);
    }

    static async findById(id) {
        const user = db.get('SELECT * FROM users WHERE id = ?', [id]);
        if (!user) {
            throw new NotFoundError('User not found');
        }
        return this.mapUser(user);
    }

    static async findByEmail(email) {
        const user = db.get('SELECT * FROM users WHERE email = ?', [email]);
        return user ? this.mapUser(user) : null;
    }

    static async update(id, updates) {
        const fields = [];
        const values = [];

        if (updates.fullName !== undefined) {
            fields.push('full_name = ?');
            values.push(updates.fullName);
        }
        if (updates.avatarUrl !== undefined) {
            fields.push('avatar_url = ?');
            values.push(updates.avatarUrl);
        }
        if (updates.role !== undefined) {
            fields.push('role = ?');
            values.push(updates.role);
        }

        fields.push('updated_at = ?');
        values.push(DateUtils.now());
        values.push(id);

        if (fields.length > 1) {
            db.run(
                `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
                values
            );
        }

        return this.findById(id);
    }

    static async updateLastLogin(id) {
        db.run(
            'UPDATE users SET last_login_at = ? WHERE id = ?',
            [DateUtils.now(), id]
        );
    }

    static async delete(id) {
        db.run('DELETE FROM users WHERE id = ?', [id]);
    }

    static mapUser(user) {
        return {
            id: user.id,
            email: user.email,
            fullName: user.full_name,
            avatarUrl: user.avatar_url,
            role: user.role,
            createdAt: user.created_at,
            updatedAt: user.updated_at,
            lastLoginAt: user.last_login_at
        };
    }
}

module.exports = UserRepository;
