# 🧱 FINAL PROJECT STRUCTURE - Laravel Backend + React Frontend

## 📍 Main Path
```
C:\xampp\htdocs\laravel\laravel
```

## 🎯 Architecture
**Separate Backend and Frontend** - Clean separation of concerns, no Vite, traditional setup.

---

## 📁 PROJECT STRUCTURE

```
laravel/
│
├── backend/      ← Laravel Backend (PHP + MySQL API)
│
├── frontend/     ← React Frontend (UI)
│
├── start-backend.bat      ← Quick start backend
├── start-frontend.bat     ← Quick start frontend
├── install-frontend.bat   ← Install frontend dependencies
└── FINAL_STRUCTURE.md     ← This file
```

---

## ⚙️ BACKEND STRUCTURE (Laravel)

### Path
```
C:\xampp\htdocs\laravel\laravel\backend
```

### Structure
```
backend/
│
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── StudentController.php    ✅
│   │   │   └── FacultyController.php    ✅
│   │   └── Middleware/
│   ├── Models/
│   │   ├── Student.php                  ✅
│   │   └── Faculty.php                  ✅
│   └── Providers/
│
├── database/
│   ├── migrations/                      ✅ All migrations
│   ├── seeders/
│   └── factories/
│
├── public/
│   └── index.php                        ✅ Laravel entry point
│
├── routes/
│   ├── api.php                          ✅ REST API routes
│   └── web.php                          ✅ Basic info route
│
├── .env                                 ✅ Database config
├── artisan                              ✅ Laravel CLI
└── composer.json                        ✅ PHP dependencies
```

### How to Run Backend
```bash
cd backend
php artisan serve
```

**Or use batch file:**
- Double-click `start-backend.bat`

**Runs at:** http://127.0.0.1:8000

### API Endpoints
- `GET  /api/students` - List all students
- `POST /api/students` - Create student
- `GET  /api/students/{id}` - Get student
- `PUT  /api/students/{id}` - Update student
- `DELETE /api/students/{id}` - Archive student
- `GET  /api/students-archived` - List archived
- `POST /api/students/{id}/restore` - Restore
- `DELETE /api/students/{id}/force-delete` - Permanent delete

**Same endpoints for `/api/faculties`**

---

## 🎨 FRONTEND STRUCTURE (React)

### Path
```
C:\xampp\htdocs\laravel\laravel\frontend
```

### Structure
```
frontend/
│
├── public/
│   └── index.html                       ✅ Root HTML
│
├── src/
│   ├── api/
│   │   └── axios.js                     ✅ API client
│   │
│   ├── components/                      ✅ React components
│   │   ├── Layout.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Login.jsx
│   │   ├── DashboardNew.jsx
│   │   ├── StudentsListFigma.jsx
│   │   ├── FacultiesListFigma.jsx
│   │   ├── ArchivedStudents.jsx
│   │   ├── ArchivedFaculties.jsx
│   │   ├── MyProfile.jsx
│   │   ├── Settings.jsx
│   │   └── Help.jsx
│   │
│   ├── App.jsx                          ✅ Main app component
│   ├── index.js                         ✅ React entry point
│   └── index.css                        ✅ Global styles
│
├── .env                                 ✅ API URL config
├── package.json                         ✅ Dependencies
└── README.md
```

### How to Run Frontend

**First time only:**
```bash
cd frontend
npm install
```

**Or use batch file:**
- Double-click `install-frontend.bat`

**Then start:**
```bash
cd frontend
npm start
```

**Or use batch file:**
- Double-click `start-frontend.bat`

**Runs at:** http://localhost:3000

---

## 🔗 HOW THEY CONNECT

### Frontend → Backend Communication

**1. Environment Variable** (`frontend/.env`)
```env
REACT_APP_API_URL=http://127.0.0.1:8000/api
```

**2. Axios Configuration** (`frontend/src/api/axios.js`)
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true,
});

export default api;
```

**3. Usage in Components**
```javascript
import api from '../api/axios';

// Fetch students
const response = await api.get('/students');

// Create student
await api.post('/students', studentData);

// Update student
await api.put(`/students/${id}`, studentData);

// Delete student
await api.delete(`/students/${id}`);
```

---

## 🚀 RUNNING THE PROJECT

### Step 1: Start XAMPP
- Start **Apache** and **MySQL**
- Create database in phpMyAdmin
- Update `backend/.env` with database name

### Step 2: Start Backend
**Terminal 1:**
```bash
cd backend
php artisan serve
```
**Or:** Double-click `start-backend.bat`

**Backend runs at:** http://127.0.0.1:8000

### Step 3: Start Frontend
**Terminal 2:**
```bash
cd frontend
npm start
```
**Or:** Double-click `start-frontend.bat`

**Frontend runs at:** http://localhost:3000

---

## 📊 ARCHITECTURE DIAGRAM

```
┌─────────────────────────────────────────────────────────┐
│                    USER BROWSER                         │
│                 http://localhost:3000                   │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ User Interaction
                     ▼
┌─────────────────────────────────────────────────────────┐
│              REACT FRONTEND (Port 3000)                 │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Components: Dashboard, Students, Faculties      │  │
│  │  Router: React Router DOM                        │  │
│  │  State: React Hooks                              │  │
│  └──────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ HTTP Requests (Axios)
                     │ http://127.0.0.1:8000/api
                     ▼
┌─────────────────────────────────────────────────────────┐
│             LARAVEL BACKEND (Port 8000)                 │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Controllers: StudentController, FacultyController│ │
│  │  Models: Student, Faculty                        │  │
│  │  Routes: /api/students, /api/faculties           │  │
│  └──────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ Database Queries
                     ▼
┌─────────────────────────────────────────────────────────┐
│              MYSQL DATABASE (XAMPP)                     │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Tables: students, faculties                     │  │
│  │  Soft Deletes: deleted_at column                 │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## ✅ ADVANTAGES OF THIS STRUCTURE

✅ **Clean Separation** - Backend and frontend are completely separate  
✅ **No Vite** - Traditional React setup with create-react-app  
✅ **Easy Development** - Run both servers independently  
✅ **Clear Responsibilities** - Backend = API, Frontend = UI  
✅ **Scalable** - Can deploy separately if needed  
✅ **No Confusion** - Each folder has one purpose  
✅ **Standard Setup** - Industry-standard architecture  

---

## 🧠 QUICK COMMAND REFERENCE

| Task | Location | Command |
|------|----------|---------|
| **Start Backend** | `backend/` | `php artisan serve` |
| **Start Frontend** | `frontend/` | `npm start` |
| **Install Frontend** | `frontend/` | `npm install` |
| **Build Frontend** | `frontend/` | `npm run build` |
| **Run Migrations** | `backend/` | `php artisan migrate` |
| **Clear Cache** | `backend/` | `php artisan cache:clear` |
| **Install Backend** | `backend/` | `composer install` |

---

## 📝 BACKEND (.env) CONFIGURATION

```env
APP_NAME=CampusConnect
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=your_database_name
DB_USERNAME=root
DB_PASSWORD=
```

---

## 📝 FRONTEND (.env) CONFIGURATION

```env
REACT_APP_API_URL=http://127.0.0.1:8000/api
```

---

## 🎯 FEATURES

### Backend Features
✅ RESTful API endpoints  
✅ Student CRUD operations  
✅ Faculty CRUD operations  
✅ Soft deletes (archive/restore)  
✅ Force delete (permanent)  
✅ CORS configured  
✅ JSON responses  

### Frontend Features
✅ Dashboard with statistics  
✅ Student management  
✅ Faculty management  
✅ Archived items management  
✅ Responsive sidebar navigation  
✅ Login page  
✅ Profile, Settings, Help pages  
✅ API integration with Axios  
✅ React Router for navigation  

---

## 🆘 TROUBLESHOOTING

### Backend Issues

**"Port 8000 already in use"**
```bash
# Use different port
php artisan serve --port=8001
```

**"Database connection error"**
- Check XAMPP MySQL is running
- Verify `backend/.env` database credentials
- Run: `php artisan migrate`

### Frontend Issues

**"npm command not found"**
- Install Node.js from https://nodejs.org

**"Cannot connect to API"**
- Check backend is running at http://127.0.0.1:8000
- Verify `frontend/.env` has correct API URL
- Check CORS in `backend/config/cors.php`

**"Port 3000 already in use"**
- Close other React apps
- Or change port: `PORT=3001 npm start`

---

## 🎊 SUMMARY

| Component | Path | Port | Purpose |
|-----------|------|------|---------|
| **Backend** | `backend/` | 8000 | Laravel API, Database |
| **Frontend** | `frontend/` | 3000 | React UI, User Interface |

**✅ No Vite**  
**✅ Clean separation of concerns**  
**✅ Easily deployable or scalable**  
**✅ Zero confusion — backend = logic, frontend = visuals**

---

**Last Updated:** October 21, 2025  
**Status:** ✅ Fully Operational  
**Architecture:** Separate Backend + Frontend
