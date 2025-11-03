# SmartCode Studio - Termux Setup Guide

## 🚀 Quick Start in Termux

### Step 1: Setup Termux Environment
```bash
# Run the setup script
cd ~/smartcode-studio-termux
bash termux-setup.sh
```

### Step 2: Start Backend
```bash
# In one terminal/tab
cd ~/smartcode-studio-termux
bash termux-backend.sh
```

### Step 3: Start Frontend
```bash
# In another terminal/tab  
cd ~/smartcode-studio-termux
bash termux-frontend.sh
```

### Step 4: Access the App
Open Termux WebView or browser and navigate to: `http://localhost:8080`

## 📱 Termux Features

### ✅ Available Features
- **Project Management**: Create and list projects
- **File Operations**: Basic file operations
- **AI Assistant**: Limited AI functionality
- **Code Analysis**: Basic code metrics
- **Health Monitoring**: System status checks

### ⚠️ Limited Features (vs Full Mobile App)
- No syntax highlighting
- No advanced file browser
- No real-time collaboration
- No advanced code completion
- No mobile-optimized UI

## 🔧 Manual Installation

If you prefer manual setup:

### Backend Setup
```bash
cd ~/smartcode-studio-termux
mkdir backend && cd backend
npm init -y
npm install express cors sqlite3 body-parser
# Copy backend/server.js content
node server.js
```

### Frontend Setup  
```bash
mkdir frontend && cd frontend
# Copy index.html and server.js
node server.js
```

## 🌐 Access Methods

### Method 1: Termux WebView
```bash
# In Termux, open webview
termux-open http://localhost:8080
```

### Method 2: Browser Access
Open any browser on your Android device and go to: `http://localhost:8080`

### Method 3: Network Access
Find your Android IP address and access: `http://YOUR_IP:8080`

## 📊 Termux Limitations

**Storage**: Limited to Termux home directory  
**Performance**: Basic Node.js performance  
**UI**: Simple HTML interface (not mobile-optimized)  
**AI**: Mock responses only (no real LLM integration)  
**Database**: SQLite only (no complex queries)  

## 🛠️ Troubleshooting

### Backend won't start
```bash
# Check if port 3000 is available
netstat -tulpn | grep 3000
# Kill existing processes if needed
pkill -f "node server.js"
```

### Frontend won't load
```bash
# Check if port 8080 is available  
netstat -tulpn | grep 8080
# Restart frontend
```

### Connection errors
```bash
# Verify backend is running
curl http://localhost:3000/api/health
# Should return JSON status
```

## 🎯 Best Practices

1. **Start backend first** before frontend
2. **Use different terminals** for backend and frontend
3. **Check health endpoint** if experiencing issues
4. **Keep Termux running** in background for continuous access
5. **Backup your projects** regularly

## 📱 Mobile Integration

The Termux version can sync with the full mobile app:
- Same SQLite database format
- Compatible project structure
- Shared file system access

## 🆘 Support

For issues with Termux version:
1. Check `/data/data/com.termux/files/home/smartcode-studio-termux/logs/`
2. Verify all npm packages are installed
3. Restart both backend and frontend services
4. Check Android permissions for Termux

## 🎉 Success Indicators

You'll know it's working when:
- ✅ Backend shows "SmartCode Studio Termux Backend running"
- ✅ Frontend shows "Frontend server running"  
- ✅ Web interface loads with green terminal-style UI
- ✅ All API endpoints respond correctly
- ✅ Project creation works
- ✅ AI chat returns responses

Enjoy coding on the go! 🚀