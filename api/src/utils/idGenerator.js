const { v4: uuidv4 } = require('uuid');

class IdGenerator {
    // Generate UUID v4
    static generate() {
        return uuidv4();
    }

    // Generate prefixed ID (e.g., proj_abc123, file_xyz789)
    static generateWithPrefix(prefix) {
        const uuid = uuidv4().replace(/-/g, '').substring(0, 16);
        return `${prefix}_${uuid}`;
    }

    // Generate short ID for display purposes
    static generateShort() {
        return uuidv4().split('-')[0];
    }

    // Generate timestamp-based ID for ordering
    static generateTimestamped(prefix = '') {
        const timestamp = Date.now();
        const random = Math.random().toString(36).substring(2, 8);
        return prefix ? `${prefix}_${timestamp}_${random}` : `${timestamp}_${random}`;
    }
}

module.exports = IdGenerator;
