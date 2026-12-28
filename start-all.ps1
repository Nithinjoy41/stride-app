$root = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "Starting STRIDE local backend (http://localhost:4000)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$root\backend'; npm start"

Start-Sleep -Seconds 2

Write-Host "Starting STRIDE web app (http://localhost:5173)..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$root\app'; npm run dev"

Write-Host "`nBoth servers launched! Open http://localhost:5173 in your browser." -ForegroundColor Yellow
