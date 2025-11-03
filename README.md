# 📱 SmartCode Studio Mobile

**Mobile-optimized development environment for Android devices**

SmartCode Studio Mobile is a complete mobile adaptation of the desktop IDE, designed specifically for Android development workflows. Built with modern technologies and optimized for mobile performance.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React Native](https://img.shields.io/badge/React%20Native-0.72+-blue.svg)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)

## 🚀 Features

### ✅ **Complete Mobile IDE**
- **Touch-optimized code editor** with mobile keyboard support
- **Mobile file browser** with gesture navigation  
- **AI-powered assistance** with cloud-based LLM integration
- **Project management** with mobile-first UI
- **Offline-capable** with local SQLite database

### 🔧 **Technical Stack**
- **Frontend**: React Native + WebView hybrid
- **Backend**: Node.js Express API
- **Database**: SQLite (local) + Firebase (cloud-ready)
- **AI Integration**: OpenAI GPT-4 + Anthropic Claude
- **Authentication**: JWT-based secure authentication
- **Packaging**: Capacitor for native Android app

### 🎯 **Core Functionality**
- **Code Editing**: Syntax highlighting for 7+ languages
- **File Management**: Full CRUD operations with mobile-optimized UI
- **AI Assistant**: Multi-modal chat with code context
- **Project Dashboard**: Card-based project organization
- **Settings**: Theme customization and preferences
- **Security**: Secure authentication and data handling

## 📦 Installation

### **Option 1: Native Android App**

#### Prerequisites
- Node.js 18+
- Android Studio
- Java Development Kit (JDK) 11+

#### Build Instructions
```bash
# Clone the repository
git clone https://github.com/your-username/smartcode-studio-mobile.git
cd smartcode-studio-mobile

# Install dependencies
cd mobile/smartcode-studio-app
npm install

# Build the React app
npm run build

# Add Android platform
npx cap add android
npx cap sync android

# Open in Android Studio
npx cap open android
```

#### Build APK
```bash
# In Android Studio, build the APK:
# Build → Build Bundle(s) / APK(s) → Build APK(s)
# OR run from terminal:
cd android
./gradlew assembleDebug
```

### **Option 2: Development Server**

#### Backend Setup
```bash
cd api
npm install
npm run dev
# Backend runs on http://localhost:3000
# Demo login: demo@smartcode.dev / demo123
```

#### Frontend Setup
```bash
cd mobile/smartcode-studio-app
npm install
npm run dev
# Frontend runs on http://localhost:3000
```

### **Option 3: Termux Version** (Android Terminal)

```bash
# In Termux on your Android device
cd ~/smartcode-studio-termux
bash termux-setup.sh
bash termux-backend.sh    # Terminal 1
bash termux-frontend.sh   # Terminal 2
# Access: http://localhost:8080
```

## 📱 Screenshots

*Coming soon - screenshots of the mobile interface*

## 🔧 API Documentation

The mobile app uses a RESTful API with the following main endpoints:

### **Authentication**
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile

### **Projects**
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### **Files**
- `GET /api/files/:projectId` - List project files
- `POST /api/files` - Create file
- `GET /api/files/:id` - Get file content
- `PUT /api/files/:id` - Update file
- `DELETE /api/files/:id` - Delete file

### **AI Assistant**
- `POST /api/ai/chat` - AI chat conversation
- `POST /api/ai/code-review` - Code review analysis
- `POST /api/ai/suggestions` - Code suggestions

## 🏗️ Project Structure

```
smartcode-studio-mobile/
├── 📁 api/                    # Node.js Express backend
│   ├── routes/               # API route handlers
│   ├── middleware/           # Express middleware
│   ├── models/               # Data models
│   ├── services/             # Business logic
│   └── config/               # Configuration
├── 📁 mobile/                # React Native application
│   └── smartcode-studio-app/ # Main mobile app
├── 📁 termux/                # Terminal version for Android
├── 📁 mobile-analysis/       # Architecture documentation
└── 📄 README.md              # This file
```

## 🧪 Testing

### **Backend Testing**
```bash
cd api
npm test
```

### **Frontend Testing**
```bash
cd mobile/smartcode-studio-app
npm test
```

## 🚀 Deployment

### **Production Build**

#### Backend
```bash
cd api
npm run build
npm run start:prod
```

#### Frontend
```bash
cd mobile/smartcode-studio-app
npm run build
npm run start:prod
```

### **Environment Variables**
```bash
# Backend (.env)
JWT_SECRET=your-jwt-secret
OPENAI_API_KEY=your-openai-key
ANTHROPIC_API_KEY=your-anthropic-key
DATABASE_URL=sqlite:./database.sqlite

# Frontend (.env)
REACT_APP_API_URL=http://localhost:3000/api
```

## 📚 Documentation

- **[Architecture Overview](./mobile-analysis/mobile-architecture.md)** - Complete technical architecture
- **[Mobile UI Design](./mobile-analysis/mobile-ui-design.md)** - Mobile interface specifications  
- **[API Migration Plan](./mobile-analysis/api-migration-plan.md)** - API design and migration strategy
- **[Android Build Guide](./ANDROID_BUILD_GUIDE.md)** - Step-by-step Android build instructions
- **[Termux Setup](./termux/TERMUX_SETUP.md)** - Terminal version setup guide

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### **Development Guidelines**
- Follow ESLint configuration
- Write tests for new features
- Update documentation
- Use conventional commit messages

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Native** for cross-platform mobile development
- **Capacitor** for native app packaging
- **OpenAI** for AI-powered code assistance
- **Anthropic** for Claude AI integration
- **SQLite** for lightweight database solution

## 📞 Support

For support and questions:
- 📧 Create an [Issue](https://github.com/your-username/smartcode-studio-mobile/issues)
- 💬 Start a [Discussion](https://github.com/your-username/smartcode-studio-mobile/discussions)

## 🗺️ Roadmap

### **Version 1.1** (Planned)
- [ ] Real-time collaboration
- [ ] Advanced code completion  
- [ ] Git integration
- [ ] Custom themes

### **Version 1.2** (Planned)
- [ ] Plugin system
- [ ] Cloud synchronization
- [ ] Advanced debugging tools
- [ ] Performance optimization

---

**Built with ❤️ for mobile developers**

*SmartCode Studio Mobile - Bringing desktop IDE power to your Android device*

