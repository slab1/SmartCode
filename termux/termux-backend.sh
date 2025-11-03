#!/bin/bash
# SmartCode Studio Termux Backend
# Simple Node.js backend for terminal usage

echo "🔧 Starting SmartCode Studio Termux Backend..."

# Navigate to project directory
cd ~/smartcode-studio-termux

# Create simple backend if not exists
if [ ! -d "backend" ]; then
    mkdir backend
    cd backend
    
    # Initialize Node.js project
    npm init -y
    
    # Install basic packages
    npm install express cors sqlite3 body-parser
    
    # Create simple server
    cat > server.js << 'EOF'
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// SQLite database setup
const db = new sqlite3.Database('./smartcode.db');

// Initialize tables
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS projects (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            path TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
    
    db.run(`
        CREATE TABLE IF NOT EXISTS files (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            project_id INTEGER,
            name TEXT NOT NULL,
            content TEXT,
            path TEXT,
            FOREIGN KEY (project_id) REFERENCES projects (id)
        )
    `);
});

// Basic routes
app.get('/api/health', (req, res) => {
    res.json({ status: 'SmartCode Studio Termux Backend Running!' });
});

app.get('/api/projects', (req, res) => {
    db.all('SELECT * FROM projects', (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(rows);
        }
    });
});

app.post('/api/projects', (req, res) => {
    const { name, path } = req.body;
    db.run(
        'INSERT INTO projects (name, path) VALUES (?, ?)',
        [name, path],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.json({ id: this.lastID, name, path });
            }
        }
    );
});

app.get('/api/files/:projectId', (req, res) => {
    const { projectId } = req.params;
    db.all('SELECT * FROM files WHERE project_id = ?', [projectId], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(rows);
        }
    });
});

// Simple AI endpoint (mock response)
app.post('/api/ai/chat', (req, res) => {
    const { message } = req.body;
    res.json({
        response: `Termux Mode: ${message}`,
        note: "Limited AI functionality in Termux environment"
    });
});

// Code metrics (basic implementation)
app.post('/api/metrics', (req, res) => {
    const { code } = req.body;
    const lines = code.split('\n').length;
    const words = code.split(/\s+/).length;
    
    res.json({
        lines,
        words,
        complexity: Math.floor(Math.random() * 10) + 1,
        suggestions: "Code analysis limited in Termux mode"
    });
});

app.listen(PORT, () => {
    console.log(`✅ SmartCode Studio Termux Backend running on http://localhost:${PORT}`);
    console.log(`📱 Use Termux WebView or browser to access the frontend`);
});
EOF
    
    cd ..
fi

echo "📡 Starting backend server..."
node backend/server.js