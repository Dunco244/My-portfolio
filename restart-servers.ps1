# Quick Server Restart Script
# Stops all Node processes and starts fresh servers

Write-Host "Restarting Portfolio Servers..." -ForegroundColor Cyan
Write-Host ""

# Stop all Node processes
Write-Host "Stopping existing Node processes..." -ForegroundColor Yellow
$nodeProcesses = Get-Process node -ErrorAction SilentlyContinue
if ($nodeProcesses) {
    $nodeProcesses | Stop-Process -Force
    Write-Host "Stopped Node processes" -ForegroundColor Green
} else {
    Write-Host "No Node processes running" -ForegroundColor Gray
}

# Wait a moment for ports to be released
Write-Host "Waiting for ports to be released..." -ForegroundColor Gray
Start-Sleep -Seconds 2

# Start backend
Write-Host ""
Write-Host "Starting Backend Server (Port 5000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\backend'; Write-Host 'BACKEND SERVER' -ForegroundColor Cyan; npm run dev"

# Wait for backend to initialize
Write-Host "Waiting for backend to start..." -ForegroundColor Gray
Start-Sleep -Seconds 4

# Start frontend
Write-Host ""
Write-Host "Starting Frontend Server (Port 3000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\frontend'; Write-Host 'FRONTEND SERVER' -ForegroundColor Cyan; npm start"

Write-Host ""
Write-Host "SERVERS RESTARTED!" -ForegroundColor Green
Write-Host ""
Write-Host "Check the new terminal windows:" -ForegroundColor Cyan
Write-Host "  - Backend: Should show 'Server is running on http://localhost:5000'" -ForegroundColor White
Write-Host "  - Frontend: Should show 'Compiled successfully!'" -ForegroundColor White
Write-Host ""
Write-Host "Access:" -ForegroundColor Cyan
Write-Host "  Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "  Backend:  http://localhost:5000" -ForegroundColor White
Write-Host ""
Write-Host "Contact form emails go to: kibetdan202@gmail.com" -ForegroundColor Green
Write-Host ""
