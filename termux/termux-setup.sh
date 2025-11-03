#!/bin/bash
# SmartCode Studio Termux Setup Script
# Run this script in Termux to set up the terminal version

echo "🚀 Setting up SmartCode Studio for Termux..."

# Update Termux packages
pkg update -y
pkg upgrade -y

# Install Node.js and npm
pkg install -y nodejs npm

# Install Python3 and pip
pkg install -y python3 python3-pip

# Install git
pkg install -y git

# Create project directory
mkdir -p ~/smartcode-studio-termux
cd ~/smartcode-studio-termux

echo "✅ Dependencies installed!"
echo "📁 Project directory: ~/smartcode-studio-termux"
echo ""
echo "Next steps:"
echo "1. Run: cd ~/smartcode-studio-termux"
echo "2. Run: ./termux-backend.sh"
echo "3. Run: ./termux-frontend.sh"
echo ""
echo "The frontend will be available at: http://localhost:3000"
