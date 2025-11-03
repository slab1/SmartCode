class DateUtils {
    // Get current Unix timestamp in milliseconds
    static now() {
        return Date.now();
    }

    // Get Unix timestamp from date
    static toTimestamp(date) {
        return new Date(date).getTime();
    }

    // Convert Unix timestamp to ISO string
    static toISOString(timestamp) {
        return new Date(timestamp).toISOString();
    }

    // Format timestamp for display
    static formatDisplay(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Check if timestamp is expired
    static isExpired(timestamp) {
        return timestamp < Date.now();
    }

    // Get timestamp for future time (in milliseconds)
    static getFutureTimestamp(milliseconds) {
        return Date.now() + milliseconds;
    }

    // Calculate time difference
    static timeDifference(timestamp1, timestamp2) {
        return Math.abs(timestamp1 - timestamp2);
    }

    // Format duration (in milliseconds) to human readable
    static formatDuration(milliseconds) {
        const seconds = Math.floor(milliseconds / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (days > 0) return `${days}d ${hours % 24}h`;
        if (hours > 0) return `${hours}h ${minutes % 60}m`;
        if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
        return `${seconds}s`;
    }
}

module.exports = DateUtils;
