# 🔐 CampusConnect API Endpoints

## Authentication Endpoints

### Login
**POST** `http://127.0.0.1:8000/api/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "user@example.com"
  },
  "token": "1|abcdef123456..."
}
```

**Response (Error):**
```json
{
  "message": "Invalid credentials"
}
```

---

### Logout
**POST** `http://127.0.0.1:8000/api/logout`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "message": "Logged out successfully"
}
```

---

### Get Current User
**GET** `http://127.0.0.1:8000/api/me`

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "user@example.com"
  }
}
```

---

## Students Endpoints

### Get All Students
**GET** `http://127.0.0.1:8000/api/students`

### Create Student
**POST** `http://127.0.0.1:8000/api/students`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "student_id": "12345"
}
```

### Get Single Student
**GET** `http://127.0.0.1:8000/api/students/{id}`

### Update Student
**PUT** `http://127.0.0.1:8000/api/students/{id}`

### Archive Student (Soft Delete)
**DELETE** `http://127.0.0.1:8000/api/students/{id}`

### Get Archived Students
**GET** `http://127.0.0.1:8000/api/students-archived`

### Restore Student
**POST** `http://127.0.0.1:8000/api/students/{id}/restore`

### Permanently Delete Student
**DELETE** `http://127.0.0.1:8000/api/students/{id}/force-delete`

---

## Faculties Endpoints

### Get All Faculties
**GET** `http://127.0.0.1:8000/api/faculties`

### Create Faculty
**POST** `http://127.0.0.1:8000/api/faculties`

**Request Body:**
```json
{
  "name": "Dr. Jane Smith",
  "email": "jane@example.com",
  "faculty_id": "FAC123"
}
```

### Get Single Faculty
**GET** `http://127.0.0.1:8000/api/faculties/{id}`

### Update Faculty
**PUT** `http://127.0.0.1:8000/api/faculties/{id}`

### Archive Faculty (Soft Delete)
**DELETE** `http://127.0.0.1:8000/api/faculties/{id}`

### Get Archived Faculties
**GET** `http://127.0.0.1:8000/api/faculties-archived`

### Restore Faculty
**POST** `http://127.0.0.1:8000/api/faculties/{id}/restore`

### Permanently Delete Faculty
**DELETE** `http://127.0.0.1:8000/api/faculties/{id}/force-delete`

---

## Testing with Postman/Insomnia

### 1. Login First
```
POST http://127.0.0.1:8000/api/login
Body: {"email": "test@example.com", "password": "password"}
```

### 2. Copy the Token
From the response, copy the `token` value.

### 3. Use Token in Headers
For all other requests, add:
```
Authorization: Bearer {paste-your-token-here}
```

---

## Frontend URLs (React App)

- `http://127.0.0.1:8000/` - Homepage/Dashboard
- `http://127.0.0.1:8000/login` - Login Page
- `http://127.0.0.1:8000/students` - Students List
- `http://127.0.0.1:8000/faculties` - Faculties List
- `http://127.0.0.1:8000/students/archived` - Archived Students
- `http://127.0.0.1:8000/faculties/archived` - Archived Faculties
- `http://127.0.0.1:8000/profile` - User Profile
- `http://127.0.0.1:8000/settings` - Settings
- `http://127.0.0.1:8000/help` - Help

---

## Notes

- All API endpoints return JSON
- Authentication uses Laravel Sanctum
- Tokens are stored in localStorage on the frontend
- Protected routes require `Authorization: Bearer {token}` header
- Frontend routes are handled by React Router
- Backend API routes are prefixed with `/api/`
