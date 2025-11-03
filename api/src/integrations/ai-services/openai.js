const { OpenAI } = require('openai');
const logger = require('../../utils/logger');

class OpenAIIntegration {
    constructor() {
        this.client = null;
        this.initialized = false;
    }

    initialize() {
        try {
            const apiKey = process.env.OPENAI_API_KEY;
            if (!apiKey) {
                logger.warn('OpenAI API key not configured');
                return false;
            }

            this.client = new OpenAI({
                apiKey: apiKey
            });

            this.initialized = true;
            logger.info('OpenAI integration initialized');
            return true;
        } catch (error) {
            logger.error('OpenAI initialization failed:', error);
            return false;
        }
    }

    async chat(messages, options = {}) {
        if (!this.initialized) {
            throw new Error('OpenAI not initialized');
        }

        try {
            const response = await this.client.chat.completions.create({
                model: options.model || 'gpt-4-turbo-preview',
                messages: messages,
                temperature: options.temperature || 0.7,
                max_tokens: options.maxTokens || 2048,
                stream: options.stream || false
            });

            return {
                content: response.choices[0].message.content,
                tokens: response.usage.total_tokens,
                model: response.model
            };
        } catch (error) {
            logger.error('OpenAI chat error:', error);
            throw error;
        }
    }

    async streamChat(messages, options = {}, onChunk) {
        if (!this.initialized) {
            throw new Error('OpenAI not initialized');
        }

        try {
            const stream = await this.client.chat.completions.create({
                model: options.model || 'gpt-4-turbo-preview',
                messages: messages,
                temperature: options.temperature || 0.7,
                max_tokens: options.maxTokens || 2048,
                stream: true
            });

            for await (const chunk of stream) {
                const content = chunk.choices[0]?.delta?.content;
                if (content) {
                    onChunk(content);
                }
            }
        } catch (error) {
            logger.error('OpenAI stream error:', error);
            throw error;
        }
    }

    async codeCompletion(prompt, options = {}) {
        const messages = [
            { role: 'system', content: 'You are an expert code assistant. Provide concise, accurate code suggestions.' },
            { role: 'user', content: prompt }
        ];

        return this.chat(messages, options);
    }

    async codeReview(code, language = 'javascript') {
        const messages = [
            { role: 'system', content: 'You are an expert code reviewer. Analyze the code and provide constructive feedback.' },
            { role: 'user', content: `Review this ${language} code:\n\n${code}` }
        ];

        return this.chat(messages);
    }

    async explainCode(code, language = 'javascript') {
        const messages = [
            { role: 'system', content: 'You are an expert programmer. Explain code clearly and concisely.' },
            { role: 'user', content: `Explain this ${language} code:\n\n${code}` }
        ];

        return this.chat(messages);
    }

    async refactorSuggestion(code, language = 'javascript') {
        const messages = [
            { role: 'system', content: 'You are an expert in code refactoring. Suggest improvements while maintaining functionality.' },
            { role: 'user', content: `Suggest refactoring for this ${language} code:\n\n${code}` }
        ];

        return this.chat(messages);
    }
}

// Singleton instance
const openaiIntegration = new OpenAIIntegration();
module.exports = openaiIntegration;
