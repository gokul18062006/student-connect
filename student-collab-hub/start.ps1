# Start Backend and Frontend for Student Collaboration Hub

Write-Host "🚀 Starting Student Collaboration Hub..." -ForegroundColor Cyan
Write-Host ""

# Check if MongoDB URI is configured
$envFile = ".\backend\.env"
if (Test-Path $envFile) {
    $envContent = Get-Content $envFile
    if ($envContent -match "MONGODB_URI=mongodb://localhost:27017") {
        Write-Host "⚠️  Warning: Using local MongoDB. Make sure MongoDB is running!" -ForegroundColor Yellow
        Write-Host "   Or update backend/.env with MongoDB Atlas URI" -ForegroundColor Yellow
        Write-Host ""
    }
} else {
    Write-Host "❌ Error: backend/.env file not found!" -ForegroundColor Red
    Write-Host "   Please create backend/.env file with your MongoDB URI" -ForegroundColor Red
    exit 1
}

# Start Backend
Write-Host "📦 Starting Backend Server..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm run dev"

# Wait a bit for backend to start
Start-Sleep -Seconds 3

# Start Frontend
Write-Host "🎨 Starting Frontend Server..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev"

Write-Host ""
Write-Host "✅ Both servers are starting!" -ForegroundColor Green
Write-Host ""
Write-Host "📍 Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "📍 Backend:  http://localhost:5000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C in each terminal window to stop the servers" -ForegroundColor Yellow
