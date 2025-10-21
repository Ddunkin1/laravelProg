# 🔧 Login Troubleshooting Guide

## ✅ Login Credentials (CONFIRMED WORKING)

**Username:** `adminCC`  
**Password:** `CCadmin`

The API has been tested and is working correctly!

---

## 🚀 Quick Start Checklist

### 1. **Start Laravel Server**
```bash
cd c:\xampp\htdocs\laravel\laravel
php artisan serve
```
Should show: `Server started on http://127.0.0.1:8000`

### 2. **Start React Dev Server** (if using Vite/npm)
```bash
npm run dev
```
OR if already compiled, just access: `http://127.0.0.1:8000`

### 3. **Access Login Page**
Go to: `http://127.0.0.1:8000/login`

---

## 🔍 Common Issues & Solutions

### Issue 1: "Invalid credentials" Error

**Possible Causes:**
- ❌ Wrong username or password
- ❌ User not created in database

**Solution:**
```bash
# Re-create the admin user
php artisan db:seed --class=AdminUserSeeder
```

**Verify user exists:**
```bash
php artisan tinker
User::where('name', 'adminCC')->first();
```

---

### Issue 2: "Network Error" or "Failed to fetch"

**Possible Causes:**
- ❌ Laravel server not running
- ❌ CORS issues
- ❌ Wrong API URL

**Solution:**

1. **Check if Laravel is running:**
```bash
php artisan serve
```

2. **Test API directly:**
```bash
# PowerShell
Invoke-RestMethod -Uri "http://localhost:8000/api/login" -Method Post -Body (@{username="adminCC";password="CCadmin"} | ConvertTo-Json) -ContentType "application/json"
```

3. **Check CORS configuration:**
File: `config/cors.php`
Should have:
```php
'allowed_origins' => ['*'],
'allowed_methods' => ['*'],
'allowed_headers' => ['*'],
```

---

### Issue 3: Blank Page or React Not Loading

**Possible Causes:**
- ❌ Assets not compiled
- ❌ JavaScript errors

**Solution:**

1. **Compile React assets:**
```bash
npm run dev
# OR for production
npm run production
```

2. **Check browser console** (F12) for errors

3. **Clear cache:**
```bash
php artisan cache:clear
php artisan config:clear
php artisan route:clear
```

---

### Issue 4: "Token mismatch" or CSRF Error

**Solution:**

The API routes don't use CSRF tokens. Make sure you're accessing:
- `http://127.0.0.1:8000/api/login` (API route - NO CSRF)
- NOT `http://127.0.0.1:8000/login` (Web route - requires CSRF)

---

### Issue 5: Redirects to Login After Successful Login

**Possible Causes:**
- ❌ Token not being stored
- ❌ Protected routes not recognizing token

**Solution:**

1. **Check browser localStorage** (F12 > Application > Local Storage)
   - Should have `auth_token`
   - Should have `user`

2. **Check axios configuration:**
File: `resources/js/api/axios.js`
Should have:
```javascript
axios.interceptors.request.use(config => {
    const token = localStorage.getItem('auth_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});
```

---

## 🧪 Testing Login Manually

### Step 1: Test API Endpoint
```bash
# PowerShell
$response = Invoke-RestMethod -Uri "http://localhost:8000/api/login" -Method Post -Body (@{username="adminCC";password="CCadmin"} | ConvertTo-Json) -ContentType "application/json"
$response
```

**Expected Response:**
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "name": "adminCC",
    "email": "admin@campusconnect.com"
  },
  "token": "1|xxxxxxxxxxxxxxxxxxxx"
}
```

### Step 2: Test Protected Route
```bash
# Use the token from above
$token = $response.token
Invoke-RestMethod -Uri "http://localhost:8000/api/students" -Headers @{Authorization="Bearer $token"}
```

---

## 📋 Verification Steps

### 1. Verify Database
```bash
php artisan tinker
User::count(); # Should be at least 1
User::first(); # Should show adminCC
```

### 2. Verify Routes
```bash
php artisan route:list --path=api
```
Should show:
- POST api/login
- POST api/logout
- GET api/me

### 3. Verify Server
```bash
# Check if server is running
netstat -ano | findstr :8000
```

---

## 🔐 Create Additional Users

### Via Tinker:
```bash
php artisan tinker

use App\Models\User;
use Illuminate\Support\Facades\Hash;

User::create([
    'name' => 'admin',
    'email' => 'admin@example.com',
    'password' => Hash::make('password123')
]);
```

### Via Seeder:
```bash
php artisan db:seed --class=AdminUserSeeder
```

---

## 🎯 Current Status

✅ **Admin User Created:** adminCC / CCadmin  
✅ **API Tested:** Login endpoint working  
✅ **Database:** Users table exists  
✅ **Routes:** All API routes registered  
✅ **CORS:** Configured to allow all origins  

---

## 🆘 Still Can't Login?

### Check These:

1. **Browser Console (F12):**
   - Any JavaScript errors?
   - Network tab - is the request being sent?
   - What's the response status?

2. **Laravel Logs:**
   ```bash
   tail -f storage/logs/laravel.log
   ```

3. **Clear Everything:**
   ```bash
   php artisan cache:clear
   php artisan config:clear
   php artisan route:clear
   php artisan view:clear
   npm run dev
   ```

4. **Restart Servers:**
   - Stop Laravel server (Ctrl+C)
   - Stop npm dev server (Ctrl+C)
   - Start Laravel: `php artisan serve`
   - Start npm: `npm run dev`

---

## 📞 Quick Reference

| Item | Value |
|------|-------|
| **Username** | adminCC |
| **Password** | CCadmin |
| **Login URL** | http://127.0.0.1:8000/login |
| **API URL** | http://127.0.0.1:8000/api/login |
| **Server** | http://127.0.0.1:8000 |

---

**Last Tested:** October 21, 2025 - ✅ WORKING
