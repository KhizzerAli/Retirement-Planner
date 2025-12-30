# Pushing Retirement Planner to GitHub

## Prerequisites

1. **Install Git** (if not already installed):
   - Download from: https://git-scm.com/downloads
   - During installation, make sure to select "Add Git to PATH"
   - Restart your terminal after installation

## Quick Setup (Using Scripts)

### Option 1: Run PowerShell Script
```powershell
cd C:\Users\Leverify\retirement-planner
.\push-to-github.ps1
```

### Option 2: Run Batch File
Double-click `push-to-github.bat` or run:
```cmd
cd C:\Users\Leverify\retirement-planner
push-to-github.bat
```

## Manual Setup (Step by Step)

If you prefer to run commands manually:

```bash
# Navigate to project directory
cd C:\Users\Leverify\retirement-planner

# Initialize Git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: React Retirement Planner app with TypeScript"

# Set main branch
git branch -M main

# Add GitHub remote (if not already added)
git remote add origin https://github.com/KhizzerAli/Retirement-Planner.git

# Push to GitHub
git push -u origin main
```

## Authentication

When pushing, you may be prompted to authenticate:
- **Personal Access Token**: Use a GitHub Personal Access Token (recommended)
  - Create one at: https://github.com/settings/tokens
  - Select "repo" scope
  - Use the token as your password when prompted

- **GitHub CLI**: Alternatively, install GitHub CLI and authenticate:
  ```bash
  gh auth login
  ```

## After Pushing

Your code will be available at:
**https://github.com/KhizzerAli/Retirement-Planner**

## Next Steps: Deploy Your App

After pushing to GitHub, you can deploy your app using:

1. **Vercel** (Recommended - Free):
   - Go to https://vercel.com
   - Import your GitHub repository
   - Deploy automatically

2. **Netlify** (Free):
   - Go to https://netlify.com
   - Connect your GitHub repository
   - Build command: `npm run build`
   - Publish directory: `build`

3. **GitHub Pages**:
   - Install gh-pages: `npm install --save-dev gh-pages`
   - Add to package.json scripts:
     ```json
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
     ```
   - Run: `npm run deploy`

