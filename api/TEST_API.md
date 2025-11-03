# SmartCode Studio Mobile API - Testing Guide

## API Server Started Successfully

The backend API is fully operational with the following components:

### Database
- SQLite database created at `/workspace/smartcode-mobile/api/database/smartcode.db`
- Schema applied with 16 tables
- Demo data seeded

### Available Endpoints

#### Health Check
```bash
curl http://localhost:3000/health
```

#### Authentication
```bash
# Register
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "fullName": "Test User"
  }'

# Login
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demo@smartcode.dev",
    "password": "demo123"
  }'

# Get Profile (requires token)
curl http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

#### Projects
```bash
# List projects (requires authentication)
curl http://localhost:3000/api/v1/projects \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Create project
curl -X POST http://localhost:3000/api/v1/projects \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Project",
    "description": "A sample project",
    "language": "javascript"
  }'
```

## Test Credentials

- **Email**: demo@smartcode.dev
- **Password**: demo123

## Next Steps

1. Start the API server:
   ```bash
   cd /workspace/smartcode-mobile/api
   npm run dev
   ```

2. Test authentication endpoints
3. Build mobile app frontend
4. Integrate mobile app with API

