# Portfolio Development Startup Script
# This script starts both backend and frontend servers

Write-Host "🚀 Starting DK Portfolio Development Servers..." -ForegroundColor Cyan
Write-Host ""

# Check if we're in the right directory
if (-not (Test-Path "backend") -or -not (Test-Path "frontend")) {
    Write-Host "❌ Error: Run this script from the project root directory" -ForegroundColor Red
    exit 1
}

Write-Host "📧 Testing email configuration..." -ForegroundColor Yellow
Push-Location backend
node test-email.js
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Email configuration verified!" -ForegroundColor Green
} else {
    Write-Host "⚠️  Email test failed, but continuing..." -ForegroundColor Yellow
}
Pop-Location

Write-Host ""
Write-Host "🔧 Starting Backend Server (Port 5000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\backend'; Write-Host '🔙 Backend Server' -ForegroundColor Cyan; npm run dev"

Write-Host "⏳ Waiting for backend to start..." -ForegroundColor Gray
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "⚛️  Starting Frontend Server (Port 3000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\frontend'; Write-Host '🎨 Frontend Server' -ForegroundColor Cyan; npm start"

Write-Host ""
Write-Host "✅ Servers starting in separate windows!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Access your application:" -ForegroundColor Cyan
Write-Host "   Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "   Backend:  http://localhost:5000" -ForegroundColor White
Write-Host "   Health:   http://localhost:5000/api/health" -ForegroundColor White
Write-Host ""
Write-Host "📧 Contact form will send emails to: kibetdan202@gmail.com" -ForegroundColor Green
Write-Host ""
Write-Host "💡 Tip: Close the separate terminal windows to stop the servers" -ForegroundColor Gray
Write-Host ""
