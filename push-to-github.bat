@echo off
echo Initializing Git repository...
cd /d "%~dp0"

git init
if errorlevel 1 (
    echo ERROR: Git is not installed or not in PATH.
    echo Please install Git from https://git-scm.com/downloads
    pause
    exit /b 1
)

echo Adding files to Git...
git add .

echo Creating initial commit...
git commit -m "Initial commit: React Retirement Planner app with TypeScript"

echo Setting main branch...
git branch -M main

echo Adding GitHub remote...
git remote add origin https://github.com/KhizzerAli/Retirement-Planner.git

echo Pushing to GitHub...
echo You may be prompted to authenticate with GitHub.
git push -u origin main

echo.
echo Done! Your code has been pushed to GitHub.
echo Repository URL: https://github.com/KhizzerAli/Retirement-Planner
pause

