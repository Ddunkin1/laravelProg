# 🔐 CampusConnect Login Credentials

## Admin Account

**Username:** `adminCC`  
**Password:** `CCadmin`

---

## How to Login

1. Go to: `http://127.0.0.1:8000/login`
2. Enter the credentials above
3. Click "Login"
4. You'll be redirected to the Dashboard

---

## What You Can Access After Login

- ✅ **Dashboard** - Overview with statistics
- ✅ **Students** - Manage students (CRUD operations)
- ✅ **Faculties** - Manage faculties (CRUD operations)
- ✅ **Archived Students** - View and restore archived students
- ✅ **Archived Faculties** - View and restore archived faculties
- ✅ **My Profile** - User profile page
- ✅ **Settings** - Application settings
- ✅ **Help** - Help documentation

---

## Security Features

- 🔒 **Protected Routes** - Cannot access pages without login
- 🔒 **Token-based Authentication** - Uses Laravel Sanctum
- 🔒 **Auto-redirect** - Redirects to login if not authenticated
- 🔒 **Logout** - Click logout button in sidebar to end session

---

## API Testing

If you want to test the API directly:

```bash
# Login
curl -X POST http://127.0.0.1:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"adminCC","password":"CCadmin"}'
```

You'll get back a token. Use it for other API calls:

```bash
# Get students (requires token)
curl -X GET http://127.0.0.1:8000/api/students \
  -H "Authorization: Bearer {your-token-here}"
```

---

## Adding More Users

Run this command to create more admin users:

```bash
php artisan db:seed --class=AdminUserSeeder
```

Or manually in Laravel Tinker:

```bash
php artisan tinker

User::create([
    'name' => 'username',
    'email' => 'email@example.com',
    'password' => Hash::make('password123')
]);
```

---

**Last Updated:** October 21, 2025  
**Admin User Created:** ✅ Successfully seeded
