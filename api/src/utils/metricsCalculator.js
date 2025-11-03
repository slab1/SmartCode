const logger = require('./logger');

class MetricsCalculator {
    /**
     * Calculate comprehensive code metrics for a file
     * @param {string} content - File content
     * @param {string} language - Programming language
     * @returns {object} - Calculated metrics
     */
    static calculateMetrics(content, language = 'javascript') {
        try {
            const lines = content.split('\n');
            
            return {
                linesOfCode: this.calculateLOC(lines),
                linesOfComments: this.calculateCommentLines(lines, language),
                cyclomaticComplexity: this.calculateCyclomaticComplexity(content, language),
                cognitiveComplexity: this.calculateCognitiveComplexity(content, language),
                halsteadMetrics: this.calculateHalsteadMetrics(content, language),
                maintainabilityIndex: 0 // Calculated after other metrics
            };
        } catch (error) {
            logger.error('Metrics calculation failed:', error);
            return this.getDefaultMetrics();
        }
    }

    /**
     * Calculate Lines of Code (excluding blanks and comments)
     */
    static calculateLOC(lines) {
        let loc = 0;
        for (const line of lines) {
            const trimmed = line.trim();
            // Skip empty lines and comment-only lines
            if (trimmed && !this.isCommentLine(trimmed)) {
                loc++;
            }
        }
        return loc;
    }

    /**
     * Calculate comment lines
     */
    static calculateCommentLines(lines, language) {
        let commentLines = 0;
        let inBlockComment = false;

        const commentPatterns = this.getCommentPatterns(language);

        for (const line of lines) {
            const trimmed = line.trim();

            // Check for block comment start
            if (commentPatterns.blockStart && trimmed.includes(commentPatterns.blockStart)) {
                inBlockComment = true;
                commentLines++;
                continue;
            }

            // Check for block comment end
            if (inBlockComment && commentPatterns.blockEnd && trimmed.includes(commentPatterns.blockEnd)) {
                inBlockComment = false;
                continue;
            }

            // Count lines inside block comments
            if (inBlockComment) {
                commentLines++;
                continue;
            }

            // Check for line comments
            if (commentPatterns.line && trimmed.startsWith(commentPatterns.line)) {
                commentLines++;
            }
        }

        return commentLines;
    }

    /**
     * Calculate Cyclomatic Complexity
     * Approximation: 1 + number of decision points
     */
    static calculateCyclomaticComplexity(content, language) {
        const patterns = this.getComplexityPatterns(language);
        let complexity = 1; // Base complexity

        for (const pattern of patterns) {
            const matches = content.match(pattern);
            if (matches) {
                complexity += matches.length;
            }
        }

        return complexity;
    }

    /**
     * Calculate Cognitive Complexity
     * Weighted based on nesting and logical operators
     */
    static calculateCognitiveComplexity(content, language) {
        const patterns = this.getComplexityPatterns(language);
        let complexity = 0;
        let nestingLevel = 0;

        const lines = content.split('\n');
        for (const line of lines) {
            const trimmed = line.trim();

            // Detect nesting increases
            if (this.increasesNesting(trimmed, language)) {
                nestingLevel++;
            }

            // Detect nesting decreases
            if (this.decreasesNesting(trimmed, language)) {
                nestingLevel = Math.max(0, nestingLevel - 1);
            }

            // Check for control structures and add weighted complexity
            for (const pattern of patterns) {
                if (pattern.test(trimmed)) {
                    complexity += 1 + nestingLevel; // Add nesting weight
                }
            }
        }

        return complexity;
    }

    /**
     * Calculate Halstead Metrics
     * Volume = N * log2(n) where N = program length, n = vocabulary
     */
    static calculateHalsteadMetrics(content, language) {
        const operators = this.extractOperators(content, language);
        const operands = this.extractOperands(content, language);

        const n1 = new Set(operators).size; // Unique operators
        const n2 = new Set(operands).size; // Unique operands
        const N1 = operators.length; // Total operators
        const N2 = operands.length; // Total operands

        const vocabulary = n1 + n2;
        const length = N1 + N2;
        const volume = length * Math.log2(vocabulary || 1);
        const difficulty = (n1 / 2) * (N2 / (n2 || 1));

        return {
            vocabulary,
            length,
            volume: Math.round(volume),
            difficulty: Math.round(difficulty * 100) / 100
        };
    }

    /**
     * Calculate Maintainability Index
     * MI = 171 - 5.2 * ln(V) - 0.23 * CC - 16.2 * ln(LOC)
     */
    static calculateMaintainabilityIndex(metrics) {
        const { halsteadMetrics, cyclomaticComplexity, linesOfCode } = metrics;
        
        if (linesOfCode === 0) return 100;

        const volume = halsteadMetrics.volume || 1;
        const cc = cyclomaticComplexity || 1;
        const loc = linesOfCode || 1;

        const mi = 171 - 5.2 * Math.log(volume) - 0.23 * cc - 16.2 * Math.log(loc);
        return Math.max(0, Math.min(100, Math.round(mi)));
    }

    // Helper methods

    static isCommentLine(line) {
        return line.startsWith('//') || line.startsWith('/*') || 
               line.startsWith('*') || line.startsWith('#');
    }

    static getCommentPatterns(language) {
        const patterns = {
            javascript: { line: '//', blockStart: '/*', blockEnd: '*/' },
            typescript: { line: '//', blockStart: '/*', blockEnd: '*/' },
            python: { line: '#', blockStart: '"""', blockEnd: '"""' },
            java: { line: '//', blockStart: '/*', blockEnd: '*/' },
            rust: { line: '//', blockStart: '/*', blockEnd: '*/' }
        };
        return patterns[language] || patterns.javascript;
    }

    static getComplexityPatterns(language) {
        // Patterns for decision points
        return [
            /\bif\s*\(/g,
            /\belse\s+if\s*\(/g,
            /\bwhile\s*\(/g,
            /\bfor\s*\(/g,
            /\bcase\s+/g,
            /\bcatch\s*\(/g,
            /\b\?\s*.*\s*:/g, // Ternary
            /&&/g,
            /\|\|/g
        ];
    }

    static increasesNesting(line, language) {
        return /[{([]$/.test(line.trim());
    }

    static decreasesNesting(line, language) {
        return /^[}\])]/.test(line.trim());
    }

    static extractOperators(content, language) {
        // Simplified operator extraction
        const operatorPattern = /[+\-*\/%=<>!&|^~?:]/g;
        return (content.match(operatorPattern) || []);
    }

    static extractOperands(content, language) {
        // Simplified operand extraction (identifiers and literals)
        const operandPattern = /\b[a-zA-Z_][a-zA-Z0-9_]*\b|\b\d+\.?\d*\b/g;
        return (content.match(operandPattern) || []);
    }

    static getDefaultMetrics() {
        return {
            linesOfCode: 0,
            linesOfComments: 0,
            cyclomaticComplexity: 1,
            cognitiveComplexity: 0,
            halsteadMetrics: {
                vocabulary: 0,
                length: 0,
                volume: 0,
                difficulty: 0
            },
            maintainabilityIndex: 100
        };
    }

    /**
     * Calculate full metrics including maintainability index
     */
    static calculateFullMetrics(content, language = 'javascript') {
        const metrics = this.calculateMetrics(content, language);
        metrics.maintainabilityIndex = this.calculateMaintainabilityIndex(metrics);
        return metrics;
    }
}

module.exports = MetricsCalculator;
