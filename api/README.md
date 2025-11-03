# SmartCode Studio Mobile API

Backend API for SmartCode Studio Mobile - A comprehensive code analysis and AI-powered development platform.

## Features

- RESTful API with JWT authentication
- SQLite database with offline-first support
- Code metrics calculation (Cyclomatic Complexity, Halstead, Maintainability Index)
- AI integration (OpenAI & Anthropic)
- File analysis and project management
- Real-time AI assistance

## Quick Start

### Prerequisites

- Node.js 18+ and npm 9+
- SQLite3

### Installation

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your configuration

# Initialize database
npm run migrate

# Start development server
npm run dev
```

### Production

```bash
# Start production server
npm start
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user
- `PATCH /api/v1/auth/profile` - Update profile
- `POST /api/v1/auth/logout` - Logout

### Projects
- `GET /api/v1/projects` - List projects
- `POST /api/v1/projects` - Create project
- `GET /api/v1/projects/:id` - Get project
- `PATCH /api/v1/projects/:id` - Update project
- `DELETE /api/v1/projects/:id` - Delete project

### Files
- `GET /api/v1/files` - List files
- `POST /api/v1/files` - Upload file
- `GET /api/v1/files/:id` - Get file
- `PATCH /api/v1/files/:id` - Update file
- `DELETE /api/v1/files/:id` - Delete file

### Metrics
- `POST /api/v1/metrics/calculate` - Calculate code metrics
- `GET /api/v1/metrics/reports` - List metric reports
- `GET /api/v1/metrics/reports/:id` - Get metric report

### AI
- `POST /api/v1/ai/chat` - AI chat completion
- `POST /api/v1/ai/stream` - AI streaming chat
- `POST /api/v1/ai/code-review` - AI code review
- `POST /api/v1/ai/explain` - Explain code
- `POST /api/v1/ai/refactor` - Refactoring suggestions

### Tasks
- `GET /api/v1/tasks` - List tasks
- `POST /api/v1/tasks` - Create task
- `GET /api/v1/tasks/:id` - Get task
- `PATCH /api/v1/tasks/:id` - Update task
- `DELETE /api/v1/tasks/:id` - Delete task

## Architecture

### Layer Structure

```
src/
├── app/              # Express application setup
├── routes/           # API route definitions
├── controllers/      # Request handlers
├── services/         # Business logic
├── repositories/     # Data access layer
├── models/           # Data models
├── middleware/       # Express middleware
├── utils/            # Utility functions
├── integrations/     # External services
└── workflows/        # Complex workflows
```

### Database Schema

- **users** - User accounts and authentication
- **projects** - Development projects
- **files** - Project files with version control
- **metrics** - Code quality metrics
- **ai_configurations** - AI agent configurations
- **ai_runs** - AI execution runs
- **ai_messages** - AI conversation history
- **tasks** - Project tasks
- **sync_queue** - Offline sync operations
- **activity_log** - Audit trail

## Configuration

### Environment Variables

See `.env.example` for all configuration options.

Key variables:
- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port
- `DB_PATH` - SQLite database path
- `JWT_SECRET` - JWT signing secret
- `OPENAI_API_KEY` - OpenAI API key (optional)
- `ANTHROPIC_API_KEY` - Anthropic API key (optional)

## Development

### Running Tests

```bash
npm test
```

### Code Quality

```bash
# Lint code
npm run lint

# Format code
npm run format
```

### Database Management

```bash
# Run migrations
npm run migrate

# Seed database
npm run seed
```

## Deployment

This API is designed to work with mobile clients and can be deployed to:
- Traditional servers (VPS, dedicated)
- Cloud platforms (AWS, GCP, Azure)
- Containerized environments (Docker, Kubernetes)

## Security

- JWT-based authentication
- Rate limiting on all endpoints
- Input validation and sanitization
- Helmet.js security headers
- CORS configuration
- SQL injection prevention

## Performance

- Response compression
- Database query optimization
- Connection pooling
- Caching strategies
- Request size limits

## License

MIT
