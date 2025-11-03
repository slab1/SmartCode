#!/bin/bash
# SmartCode Studio Termux Frontend
# Simple web-based frontend for terminal usage

echo "🌐 Starting SmartCode Studio Termux Frontend..."

# Navigate to project directory
cd ~/smartcode-studio-termux

# Create frontend if not exists
if [ ! -d "frontend" ]; then
    mkdir frontend
    cd frontend
    
    # Create simple HTML frontend
    cat > index.html << 'EOF'
<!DOCTYPE html>
<html>
<head>
    <title>SmartCode Studio Termux</title>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
        body {
            font-family: 'Courier New', monospace;
            margin: 20px;
            background: #1a1a1a;
            color: #00ff00;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #00ff00;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .section {
            margin: 20px 0;
            padding: 15px;
            border: 1px solid #333;
            border-radius: 5px;
        }
        .button {
            background: #333;
            color: #00ff00;
            border: 1px solid #00ff00;
            padding: 10px 20px;
            margin: 5px;
            cursor: pointer;
            border-radius: 3px;
        }
        .button:hover {
            background: #00ff00;
            color: #1a1a1a;
        }
        .input {
            background: #333;
            color: #00ff00;
            border: 1px solid #555;
            padding: 8px;
            width: 100%;
            margin: 5px 0;
            border-radius: 3px;
        }
        .output {
            background: #000;
            color: #00ff00;
            padding: 10px;
            margin: 10px 0;
            border-radius: 3px;
            font-family: 'Courier New', monospace;
            white-space: pre-wrap;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🚀 SmartCode Studio - Termux Mode</h1>
            <p>Terminal-optimized development environment</p>
        </div>

        <div class="section">
            <h2>📁 Project Management</h2>
            <input type="text" id="projectName" class="input" placeholder="Project name">
            <input type="text" id="projectPath" class="input" placeholder="Project path">
            <button class="button" onclick="createProject()">Create Project</button>
            <button class="button" onclick="loadProjects()">Load Projects</button>
            <div id="projectOutput" class="output"></div>
        </div>

        <div class="section">
            <h2>💬 AI Assistant</h2>
            <input type="text" id="aiMessage" class="input" placeholder="Ask AI...">
            <button class="button" onclick="askAI()">Ask</button>
            <div id="aiOutput" class="output"></div>
        </div>

        <div class="section">
            <h2>📊 Code Analysis</h2>
            <textarea id="codeInput" class="input" rows="10" placeholder="Paste your code here..."></textarea>
            <button class="button" onclick="analyzeCode()">Analyze Code</button>
            <div id="codeOutput" class="output"></div>
        </div>

        <div class="section">
            <h2>⚙️ System Status</h2>
            <button class="button" onclick="checkHealth()">Health Check</button>
            <div id="healthOutput" class="output"></div>
        </div>
    </div>

    <script>
        const API_BASE = 'http://localhost:3000/api';

        async function createProject() {
            const name = document.getElementById('projectName').value;
            const path = document.getElementById('projectPath').value;
            
            try {
                const response = await fetch(API_BASE + '/projects', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, path })
                });
                const data = await response.json();
                document.getElementById('projectOutput').textContent = 
                    '✅ Project created: ' + JSON.stringify(data, null, 2);
            } catch (error) {
                document.getElementById('projectOutput').textContent = 
                    '❌ Error: ' + error.message;
            }
        }

        async function loadProjects() {
            try {
                const response = await fetch(API_BASE + '/projects');
                const data = await response.json();
                document.getElementById('projectOutput').textContent = 
                    '📋 Projects:\n' + JSON.stringify(data, null, 2);
            } catch (error) {
                document.getElementById('projectOutput').textContent = 
                    '❌ Error: ' + error.message;
            }
        }

        async function askAI() {
            const message = document.getElementById('aiMessage').value;
            
            try {
                const response = await fetch(API_BASE + '/ai/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ message })
                });
                const data = await response.json();
                document.getElementById('aiOutput').textContent = data.response;
            } catch (error) {
                document.getElementById('aiOutput').textContent = 
                    '❌ Error: ' + error.message;
            }
        }

        async function analyzeCode() {
            const code = document.getElementById('codeInput').value;
            
            try {
                const response = await fetch(API_BASE + '/metrics', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ code })
                });
                const data = await response.json();
                document.getElementById('codeOutput').textContent = 
                    '📊 Analysis:\n' + JSON.stringify(data, null, 2);
            } catch (error) {
                document.getElementById('codeOutput').textContent = 
                    '❌ Error: ' + error.message;
            }
        }

        async function checkHealth() {
            try {
                const response = await fetch(API_BASE + '/health');
                const data = await response.json();
                document.getElementById('healthOutput').textContent = 
                    '✅ Status: ' + JSON.stringify(data, null, 2);
            } catch (error) {
                document.getElementById('healthOutput').textContent = 
                    '❌ Backend not running. Start termux-backend.sh first.';
            }
        }

        // Auto-check health on load
        window.onload = checkHealth;
    </script>
</body>
</html>
EOF
    
    # Create simple HTTP server
    cat > server.js << 'EOF'
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    if (req.url === '/' || req.url === '/index.html') {
        fs.readFile('index.html', (err, data) => {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    } else {
        res.writeHead(404);
        res.end('Not Found');
    }
});

server.listen(8080, () => {
    console.log('🌐 Frontend server running on http://localhost:8080');
    console.log('📱 Open this URL in Termux WebView or browser');
});
EOF
    
    cd ..
fi

echo "🌐 Starting frontend server..."
node frontend/server.js