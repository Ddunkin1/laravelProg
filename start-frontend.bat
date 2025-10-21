@echo off
echo ========================================
echo Starting CampusConnect Frontend
echo ========================================
echo.
cd frontend
echo Frontend Location: %CD%
echo.
echo Installing dependencies (if needed)...
call npm install
echo.
echo Starting React development server on http://localhost:3000
echo.
call npm start
pause
