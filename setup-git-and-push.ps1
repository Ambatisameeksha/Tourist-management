# Script to find Git, add to PATH, and push to GitHub

Write-Host "Searching for Git installation..." -ForegroundColor Yellow

# Common Git installation paths
$gitPaths = @(
    "C:\Program Files\Git\cmd\git.exe",
    "C:\Program Files\Git\bin\git.exe",
    "C:\Program Files (x86)\Git\cmd\git.exe",
    "C:\Program Files (x86)\Git\bin\git.exe",
    "$env:LOCALAPPDATA\Programs\Git\cmd\git.exe",
    "$env:ProgramFiles\Git\cmd\git.exe",
    "$env:ProgramFiles(x86)\Git\cmd\git.exe"
)

$gitPath = $null
foreach ($path in $gitPaths) {
    if (Test-Path $path) {
        $gitPath = Split-Path $path -Parent
        Write-Host "Found Git at: $gitPath" -ForegroundColor Green
        break
    }
}

# If not found in common paths, search more broadly
if (-not $gitPath) {
    Write-Host "Searching in common locations..." -ForegroundColor Yellow
    $searchPaths = @(
        "$env:ProgramFiles",
        "$env:ProgramFiles(x86)",
        "$env:LOCALAPPDATA\Programs"
    )
    
    foreach ($searchPath in $searchPaths) {
        if (Test-Path $searchPath) {
            $found = Get-ChildItem -Path $searchPath -Filter "git.exe" -Recurse -ErrorAction SilentlyContinue -Depth 3 | Select-Object -First 1
            if ($found) {
                $gitPath = Split-Path $found.FullName -Parent
                Write-Host "Found Git at: $gitPath" -ForegroundColor Green
                break
            }
        }
    }
}

if (-not $gitPath) {
    Write-Host "Git not found automatically. Please provide the path to Git's bin or cmd folder." -ForegroundColor Red
    Write-Host "Common locations:" -ForegroundColor Yellow
    Write-Host "  - C:\Program Files\Git\cmd" -ForegroundColor Yellow
    Write-Host "  - C:\Program Files (x86)\Git\cmd" -ForegroundColor Yellow
    $gitPath = Read-Host "Enter Git path (or press Enter to exit)"
    if ([string]::IsNullOrWhiteSpace($gitPath)) {
        exit 1
    }
}

# Add Git to PATH for current session
$env:PATH = "$gitPath;$env:PATH"

# Verify Git is accessible
Write-Host "`nVerifying Git installation..." -ForegroundColor Yellow
try {
    $gitVersion = & git --version
    Write-Host "Git is now accessible: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "Error: Git is still not accessible. Please check the path." -ForegroundColor Red
    exit 1
}

# Navigate to project directory
Set-Location "c:\Users\samia\dbms_pro"

Write-Host "`nInitializing Git repository..." -ForegroundColor Green
& git init

Write-Host "Adding remote repository..." -ForegroundColor Green
& git remote add origin https://github.com/Ambatisameeksha/Tourist-management.git

# Check if remote already exists
$remoteCheck = & git remote get-url origin 2>&1
if ($LASTEXITCODE -ne 0) {
    & git remote add origin https://github.com/Ambatisameeksha/Tourist-management.git
} else {
    Write-Host "Remote already exists. Updating..." -ForegroundColor Yellow
    & git remote set-url origin https://github.com/Ambatisameeksha/Tourist-management.git
}

Write-Host "Staging all files..." -ForegroundColor Green
& git add .

Write-Host "Creating initial commit..." -ForegroundColor Green
& git commit -m "Initial commit: Tourist Management System"

Write-Host "Setting main branch..." -ForegroundColor Green
& git branch -M main

Write-Host "Pushing to GitHub..." -ForegroundColor Green
& git push -u origin main

Write-Host "`nDone! Your project has been pushed to GitHub." -ForegroundColor Green



