# Portfolio Setup Verification Script
# Checks that everything is configured correctly

Write-Host "=================================" -ForegroundColor Cyan
Write-Host "DK Portfolio - Setup Verification" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

$allGood = $true

# Check 1: Directory structure
Write-Host "Checking directory structure..." -ForegroundColor Yellow
$requiredDirs = @("backend", "frontend", "database")
foreach ($dir in $requiredDirs) {
    if (Test-Path $dir) {
        Write-Host "  OK $dir folder exists" -ForegroundColor Green
    } else {
        Write-Host "  FAIL $dir folder missing" -ForegroundColor Red
        $allGood = $false
    }
}

# Check 2: Backend dependencies
Write-Host ""
Write-Host "Checking backend dependencies..." -ForegroundColor Yellow
if (Test-Path "backend/node_modules") {
    Write-Host "  OK Backend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "  FAIL Backend dependencies missing - run 'cd backend; npm install'" -ForegroundColor Red
    $allGood = $false
}

# Check 3: Frontend dependencies
Write-Host ""
Write-Host "Checking frontend dependencies..." -ForegroundColor Yellow
if (Test-Path "frontend/node_modules") {
    Write-Host "  OK Frontend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "  FAIL Frontend dependencies missing - run 'cd frontend; npm install'" -ForegroundColor Red
    $allGood = $false
}

# Check 4: Backend environment variables
Write-Host ""
Write-Host "Checking backend environment..." -ForegroundColor Yellow
if (Test-Path "backend\.env") {
    Write-Host "  OK backend\.env file exists" -ForegroundColor Green
    $envContent = Get-Content "backend\.env" -Raw
    if ($envContent -match "EMAIL_USER=") {
        Write-Host "  OK EMAIL_USER is set" -ForegroundColor Green
    } else {
        Write-Host "  FAIL EMAIL_USER is missing" -ForegroundColor Red
        $allGood = $false
    }
    if ($envContent -match "EMAIL_PASSWORD=") {
        Write-Host "  OK EMAIL_PASSWORD is set" -ForegroundColor Green
    } else {
        Write-Host "  FAIL EMAIL_PASSWORD is missing" -ForegroundColor Red
        $allGood = $false
    }
} else {
    Write-Host "  FAIL backend\.env file missing" -ForegroundColor Red
    $allGood = $false
}

# Check 5: Frontend environment variables
Write-Host ""
Write-Host "Checking frontend environment..." -ForegroundColor Yellow
if (Test-Path "frontend\.env") {
    Write-Host "  OK frontend\.env file exists" -ForegroundColor Green
    $frontEnv = Get-Content "frontend\.env" -Raw
    if ($frontEnv -match "REACT_APP_API_URL=") {
        Write-Host "  OK REACT_APP_API_URL is set" -ForegroundColor Green
    } else {
        Write-Host "  FAIL REACT_APP_API_URL is missing" -ForegroundColor Red
        $allGood = $false
    }
} else {
    Write-Host "  FAIL frontend\.env file missing" -ForegroundColor Red
    $allGood = $false
}

# Check 6: Test email configuration
Write-Host ""
Write-Host "Testing email configuration..." -ForegroundColor Yellow
Push-Location backend
try {
    $emailOutput = node test-email.js 2>&1 | Out-String
    if ($emailOutput -match "successfully") {
        Write-Host "  OK Email configuration working" -ForegroundColor Green
    } else {
        Write-Host "  FAIL Email test failed" -ForegroundColor Red
        $allGood = $false
    }
} catch {
    Write-Host "  FAIL Could not run email test" -ForegroundColor Red
    $allGood = $false
}
Pop-Location

# Final summary
Write-Host ""
Write-Host "=================================" -ForegroundColor Cyan
Write-Host "VERIFICATION SUMMARY" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

if ($allGood) {
    Write-Host "SUCCESS! Your portfolio is ready!" -ForegroundColor Green
    Write-Host ""
    Write-Host "To start the servers, run:" -ForegroundColor Cyan
    Write-Host "  .\start-dev.ps1" -ForegroundColor White
    Write-Host ""
    Write-Host "Or manually:" -ForegroundColor Cyan
    Write-Host "  Terminal 1: cd backend; npm run dev" -ForegroundColor Gray
    Write-Host "  Terminal 2: cd frontend; npm start" -ForegroundColor Gray
    Write-Host ""
    Write-Host "Contact form emails go to: kibetdan202@gmail.com" -ForegroundColor Green
} else {
    Write-Host "Some checks failed. Please fix the issues above." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Common fixes:" -ForegroundColor Cyan
    Write-Host "  - Install dependencies: npm install" -ForegroundColor Gray
    Write-Host "  - Check .env files have correct values" -ForegroundColor Gray
    Write-Host "  - Verify email credentials" -ForegroundColor Gray
}

Write-Host ""
