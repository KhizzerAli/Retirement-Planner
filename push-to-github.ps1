# PowerShell script to push Retirement Planner to GitHub
# Run this script after Git is installed

Write-Host "Initializing Git repository..." -ForegroundColor Green
cd $PSScriptRoot

# Initialize Git repository
git init

# Add all files
Write-Host "Adding files to Git..." -ForegroundColor Green
git add .

# Create initial commit
Write-Host "Creating initial commit..." -ForegroundColor Green
git commit -m "Initial commit: React Retirement Planner app with TypeScript"

# Set main branch
Write-Host "Setting main branch..." -ForegroundColor Green
git branch -M main

# Add remote repository
Write-Host "Adding GitHub remote..." -ForegroundColor Green
git remote add origin https://github.com/KhizzerAli/Retirement-Planner.git

# Push to GitHub
Write-Host "Pushing to GitHub..." -ForegroundColor Green
Write-Host "You may be prompted to authenticate with GitHub." -ForegroundColor Yellow
git push -u origin main

Write-Host "Done! Your code has been pushed to GitHub." -ForegroundColor Green
Write-Host "Repository URL: https://github.com/KhizzerAli/Retirement-Planner" -ForegroundColor Cyan

