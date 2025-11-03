const Anthropic = require('@anthropic-ai/sdk');
const logger = require('../../utils/logger');

class AnthropicIntegration {
    constructor() {
        this.client = null;
        this.initialized = false;
    }

    initialize() {
        try {
            const apiKey = process.env.ANTHROPIC_API_KEY;
            if (!apiKey) {
                logger.warn('Anthropic API key not configured');
                return false;
            }

            this.client = new Anthropic({
                apiKey: apiKey
            });

            this.initialized = true;
            logger.info('Anthropic integration initialized');
            return true;
        } catch (error) {
            logger.error('Anthropic initialization failed:', error);
            return false;
        }
    }

    async chat(messages, options = {}) {
        if (!this.initialized) {
            throw new Error('Anthropic not initialized');
        }

        try {
            const response = await this.client.messages.create({
                model: options.model || 'claude-3-sonnet-20240229',
                messages: messages,
                max_tokens: options.maxTokens || 2048,
                temperature: options.temperature || 0.7
            });

            return {
                content: response.content[0].text,
                tokens: response.usage.input_tokens + response.usage.output_tokens,
                model: response.model
            };
        } catch (error) {
            logger.error('Anthropic chat error:', error);
            throw error;
        }
    }

    async streamChat(messages, options = {}, onChunk) {
        if (!this.initialized) {
            throw new Error('Anthropic not initialized');
        }

        try {
            const stream = await this.client.messages.create({
                model: options.model || 'claude-3-sonnet-20240229',
                messages: messages,
                max_tokens: options.maxTokens || 2048,
                temperature: options.temperature || 0.7,
                stream: true
            });

            for await (const event of stream) {
                if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
                    onChunk(event.delta.text);
                }
            }
        } catch (error) {
            logger.error('Anthropic stream error:', error);
            throw error;
        }
    }

    async codeCompletion(prompt, options = {}) {
        const messages = [
            { role: 'user', content: `You are an expert code assistant. ${prompt}` }
        ];

        return this.chat(messages, options);
    }

    async codeReview(code, language = 'javascript') {
        const messages = [
            { role: 'user', content: `Review this ${language} code and provide constructive feedback:\n\n${code}` }
        ];

        return this.chat(messages);
    }

    async explainCode(code, language = 'javascript') {
        const messages = [
            { role: 'user', content: `Explain this ${language} code clearly and concisely:\n\n${code}` }
        ];

        return this.chat(messages);
    }

    async refactorSuggestion(code, language = 'javascript') {
        const messages = [
            { role: 'user', content: `Suggest refactoring improvements for this ${language} code:\n\n${code}` }
        ];

        return this.chat(messages);
    }
}

// Singleton instance
const anthropicIntegration = new AnthropicIntegration();
module.exports = anthropicIntegration;
