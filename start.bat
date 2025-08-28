@echo off
echo Starting Todo App with JWT Authentication...
echo.

echo Starting Backend Server on port 3002...
start "Backend Server" cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak > nul

echo Starting Frontend Server on port 3000...
start "Frontend Server" cmd /k "cd frontend && npm start"

echo.
echo Both servers are starting...
echo Backend API: http://localhost:3002
echo Frontend App: http://localhost:3000
echo.
echo Wait for both servers to start, then open http://localhost:3000 in your browser
pause