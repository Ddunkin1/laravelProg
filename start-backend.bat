@echo off
echo ========================================
echo Starting CampusConnect Backend API
echo ========================================
echo.
cd backend
echo Backend Location: %CD%
echo.
echo Starting Laravel server on http://127.0.0.1:8000
echo.
php artisan serve
pause
