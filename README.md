# SmartCode Studio Mobile

Mobile version of SmartCode Studio - A comprehensive mobile development environment for Android.

## Project Structure

- **`api/`** - Node.js Express backend API
- **`mobile/`** - React Native mobile application

## Architecture

- **Backend**: Node.js Express API with SQLite (local) and Firebase (cloud sync)
- **Frontend**: React Native + WebView hybrid for optimal mobile experience
- **AI Services**: Cloud LLMs (OpenAI/Anthropic) via API gateway
- **Packaging**: Capacitor for native Android features

## Quick Start

### Backend API
```bash
cd api
npm install
npm run dev
```

### Mobile App
```bash
cd mobile
npm install
npm run android
```

## Features

- Touch-optimized code editor
- Mobile-friendly file browser
- AI-powered coding assistant
- Project management dashboard
- Offline-first architecture
- Native Android integration

## Documentation

- [Architecture Overview](../mobile-analysis/mobile-architecture.md)
- [Mobile UI Design](../mobile-analysis/mobile-ui-design.md)
- [API Migration Plan](../mobile-analysis/api-migration-plan.md)

