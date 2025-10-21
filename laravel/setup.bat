@echo off
echo ========================================
echo Student & Faculty Management System
echo Setup Script
echo ========================================
echo.

echo [1/5] Generating application key...
php artisan key:generate
echo.

echo [2/5] Running database migrations...
php artisan migrate
echo.

echo [3/5] Installing Node dependencies...
call npm install
echo.

echo [4/5] Compiling React assets...
call npm run dev
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the application:
echo 1. Run: php artisan serve
echo 2. Open: http://127.0.0.1:8000
echo.
echo Press any key to start the Laravel server...
pause > nul

echo.
echo [5/5] Starting Laravel development server...
php artisan serve
