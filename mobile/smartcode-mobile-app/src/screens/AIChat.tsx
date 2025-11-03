import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Loader, Sparkles, Code, FileText, Zap } from 'lucide-react';
import api from '../services/api';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  type?: 'code' | 'text';
}

interface AIChatProps {
  projectId: string;
  context?: {
    file?: string;
    selection?: string;
  };
}

const AIChat: React.FC<AIChatProps> = ({ projectId, context }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [agentType, setAgentType] = useState<'chat' | 'code' | 'review'>('chat');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    loadChatHistory();
  }, [projectId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadChatHistory = async () => {
    try {
      const response = await api.get(`/ai/conversations/${projectId}`);
      if (response.data.messages) {
        setMessages(response.data.messages.map((msg: any) => ({
          id: msg.id,
          role: msg.role,
          content: msg.content,
          timestamp: new Date(msg.timestamp),
          type: msg.metadata?.type
        })));
      }
    } catch (error) {
      console.error('Failed to load chat history:', error);
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await api.post('/ai/chat', {
        message: input,
        projectId,
        agentType,
        context: {
          ...context,
          conversationHistory: messages.slice(-10)
        }
      });

      const assistantMessage: Message = {
        id: response.data.messageId,
        role: 'assistant',
        content: response.data.response,
        timestamp: new Date(),
        type: response.data.type
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Failed to send message:', error);
      const errorMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const getAgentIcon = (type: string) => {
    switch (type) {
      case 'code':
        return <Code size={18} />;
      case 'review':
        return <FileText size={18} />;
      default:
        return <Sparkles size={18} />;
    }
  };

  const quickPrompts = [
    { text: 'Explain this code', agent: 'chat' },
    { text: 'Find bugs', agent: 'review' },
    { text: 'Optimize performance', agent: 'code' },
    { text: 'Add comments', agent: 'code' },
    { text: 'Refactor', agent: 'code' },
    { text: 'Write tests', agent: 'code' }
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b p-4">
        <div className="flex items-center gap-2 mb-3">
          <Bot size={24} className="text-blue-500" />
          <h2 className="text-lg font-semibold">AI Assistant</h2>
        </div>

        {/* Agent Type Selector */}
        <div className="flex gap-2">
          <button
            onClick={() => setAgentType('chat')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg transition-colors ${
              agentType === 'chat'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Sparkles size={16} />
            <span className="text-sm font-medium">Chat</span>
          </button>
          <button
            onClick={() => setAgentType('code')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg transition-colors ${
              agentType === 'code'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Code size={16} />
            <span className="text-sm font-medium">Code</span>
          </button>
          <button
            onClick={() => setAgentType('review')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg transition-colors ${
              agentType === 'review'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <FileText size={16} />
            <span className="text-sm font-medium">Review</span>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 mt-8">
            <Bot size={48} className="mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium mb-2">How can I help you today?</p>
            <p className="text-sm mb-6">Ask me anything about your code</p>
            
            {/* Quick Prompts */}
            <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
              {quickPrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setAgentType(prompt.agent as any);
                    setInput(prompt.text);
                    inputRef.current?.focus();
                  }}
                  className="flex items-center gap-2 p-3 bg-white border rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-left"
                >
                  <Zap size={16} className="text-blue-500 flex-shrink-0" />
                  <span className="text-sm">{prompt.text}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  message.role === 'user'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                {message.role === 'user' ? <User size={18} /> : <Bot size={18} />}
              </div>
              <div
                className={`flex-1 max-w-[80%] ${
                  message.role === 'user' ? 'text-right' : 'text-left'
                }`}
              >
                <div
                  className={`inline-block p-3 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-blue-500 text-white'
                      : 'bg-white border shadow-sm'
                  }`}
                >
                  {message.type === 'code' ? (
                    <pre className="text-sm overflow-x-auto">
                      <code>{message.content}</code>
                    </pre>
                  ) : (
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))
        )}
        {loading && (
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
              <Bot size={18} />
            </div>
            <div className="bg-white border rounded-lg p-3 shadow-sm">
              <Loader size={18} className="animate-spin text-blue-500" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t p-4">
        {context?.file && (
          <div className="mb-2 text-sm text-gray-600 bg-blue-50 p-2 rounded">
            Context: {context.file}
          </div>
        )}
        <div className="flex gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={`Ask ${agentType === 'chat' ? 'a question' : agentType === 'code' ? 'for code help' : 'for a review'}...`}
            className="flex-1 px-4 py-2 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={2}
            disabled={loading}
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            className={`px-4 py-2 rounded-lg transition-colors ${
              input.trim() && !loading
                ? 'bg-blue-500 text-white hover:bg-blue-600'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
