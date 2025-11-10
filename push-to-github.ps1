# Script to push project to GitHub repository
# Make sure Git is installed and accessible before running this script

Write-Host "Initializing Git repository..." -ForegroundColor Green
git init

Write-Host "Adding remote repository..." -ForegroundColor Green
git remote add origin https://github.com/Ambatisameeksha/Tourist-management.git

Write-Host "Staging all files..." -ForegroundColor Green
git add .

Write-Host "Creating initial commit..." -ForegroundColor Green
git commit -m "Initial commit: Tourist Management System"

Write-Host "Pushing to GitHub..." -ForegroundColor Green
git branch -M main
git push -u origin main

Write-Host "Done! Your project has been pushed to GitHub." -ForegroundColor Green




