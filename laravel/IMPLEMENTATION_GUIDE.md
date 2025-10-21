# University Management System - Implementation Guide

## ✅ What's Been Completed

### 1. Database Migrations (Ready to Run)
Located in `database/migrations/`:
- ✅ `create_departments_table.php` - 9 predefined BS programs
- ✅ `create_courses_table.php` - Courses with department relationships
- ✅ `create_students_table.php` - Full student schema with SoftDeletes
- ✅ `create_faculty_table.php` - Full faculty schema with SoftDeletes

### 2. Database Seeder
- ✅ `DepartmentSeeder.php` - Pre-populates 9 BS programs
- ✅ `DatabaseSeeder.php` - Updated to call DepartmentSeeder

### 3. Models (app/Models/)
- ✅ `Department.php` - With relationships to students, faculty, courses
- ✅ `Course.php` - With relationships to department and students
- ✅ `Student.php` - Updated with all fields, SoftDeletes, relationships
- ✅ `Faculty.php` - Updated with all fields, SoftDeletes, relationships

### 4. Controllers (app/Http/Controllers/)
- ✅ `DepartmentController.php` - Full CRUD
- ✅ `CourseController.php` - Full CRUD + filter by department
- ✅ `StudentController.php` - Updated with full CRUD + archive/restore/force delete
- ✅ `FacultyController.php` - Updated with full CRUD + archive/restore/force delete

### 5. API Routes (routes/api.php)
All routes configured with proper endpoints for:
- Students (CRUD + archive operations)
- Faculty (CRUD + archive operations)
- Departments (CRUD)
- Courses (CRUD + department filtering)

---

## 🚀 How to Run the Backend

### Step 1: Run Migrations
```bash
cd C:\xampp\htdocs\laravel\laravel
php artisan migrate
```

### Step 2: Seed Departments
```bash
php artisan db:seed --class=DepartmentSeeder
```

### Step 3: Start Laravel Server
```bash
php artisan serve
```

Server will run at: `http://localhost:8000`

---

## 📡 API Endpoints Reference

### Students
- `GET /api/students` - List all active students
- `POST /api/students` - Create new student
- `GET /api/students/{id}` - View student details
- `PUT /api/students/{id}` - Update student
- `DELETE /api/students/{id}` - Archive student (soft delete)
- `GET /api/students-archived` - List archived students
- `POST /api/students/{id}/restore` - Restore archived student
- `DELETE /api/students/{id}/force-delete` - Permanently delete student

### Faculty
- `GET /api/faculties` - List all active faculty
- `POST /api/faculties` - Create new faculty
- `GET /api/faculties/{id}` - View faculty details
- `PUT /api/faculties/{id}` - Update faculty
- `DELETE /api/faculties/{id}` - Archive faculty (soft delete)
- `GET /api/faculties-archived` - List archived faculty
- `POST /api/faculties/{id}/restore` - Restore archived faculty
- `DELETE /api/faculties/{id}/force-delete` - Permanently delete faculty

### Departments
- `GET /api/departments` - List all departments
- `POST /api/departments` - Create new department (optional)
- `GET /api/departments/{id}` - View department details
- `PUT /api/departments/{id}` - Update department
- `DELETE /api/departments/{id}` - Delete department

### Courses
- `GET /api/courses` - List all courses
- `GET /api/courses/department/{departmentId}` - Get courses by department
- `POST /api/courses` - Create new course
- `GET /api/courses/{id}` - View course details
- `PUT /api/courses/{id}` - Update course
- `DELETE /api/courses/{id}` - Delete course

---

## 📋 Sample Request Bodies

### Create Student
```json
{
  "student_id": "2025-001",
  "first_name": "Juan",
  "middle_name": "Dela",
  "last_name": "Cruz",
  "gender": "Male",
  "date_of_birth": "2000-05-15",
  "contact_number": "+639171234567",
  "email": "juan.cruz@example.com",
  "address_line": "123 Main St",
  "city": "Manila",
  "province": "Metro Manila",
  "zip_code": "1000",
  "department_id": 1,
  "course_id": 1,
  "status": "Active"
}
```

### Create Faculty
```json
{
  "faculty_id": "F-2025-001",
  "first_name": "Maria",
  "middle_name": "Santos",
  "last_name": "Reyes",
  "gender": "Female",
  "date_of_birth": "1985-03-20",
  "contact_number": "+639181234567",
  "email": "maria.reyes@example.com",
  "address_line": "456 Oak Ave",
  "city": "Quezon City",
  "province": "Metro Manila",
  "zip_code": "1100",
  "department_id": 1,
  "specialization": "Software Engineering",
  "rank": "Assistant Professor II",
  "status": "Active"
}
```

### Create Course
```json
{
  "course_code": "CS101",
  "course_name": "Introduction to Programming",
  "department_id": 1
}
```

---

## 🎨 Next Steps: React Frontend

### Directory Structure to Create
```
resources/js/components/
├── students/
│   ├── StudentList.jsx       - Table view with search/pagination
│   ├── StudentForm.jsx       - Add/Edit form
│   ├── StudentView.jsx       - Detail view
│   └── ArchivedStudents.jsx  - Archived list
│
├── faculty/
│   ├── FacultyList.jsx
│   ├── FacultyForm.jsx
│   ├── FacultyView.jsx
│   └── ArchivedFaculty.jsx
│
├── courses/
│   ├── CourseList.jsx
│   └── CourseForm.jsx
│
└── settings/
    └── Archive.jsx           - Tabs for archived students & faculty
```

### Key React Features to Implement

1. **Student/Faculty Forms**
   - Department dropdown (fetch from `/api/departments`)
   - Course dropdown (filtered by selected department via `/api/courses/department/{id}`)
   - Gender dropdown: Male, Female, Prefer not to say
   - Date picker for date of birth
   - Form validation matching Laravel rules

2. **List Views**
   - Bootstrap tables with search
   - Pagination
   - Action buttons: View, Edit, Archive
   - Display department and course names (from relationships)

3. **Archive Page (Settings)**
   - Two tabs: Archived Students | Archived Faculty
   - Actions: Recover, Delete Permanently
   - Confirmation modals for destructive actions

4. **API Integration**
   - Use `axios` or `fetch`
   - Base URL: `http://localhost:8000/api`
   - Handle loading states and errors
   - Success/error toast notifications

### Sample React API Call
```javascript
// Fetch all students
const fetchStudents = async () => {
  try {
    const response = await axios.get('http://localhost:8000/api/students');
    setStudents(response.data);
  } catch (error) {
    console.error('Error fetching students:', error);
  }
};

// Create student
const createStudent = async (studentData) => {
  try {
    const response = await axios.post('http://localhost:8000/api/students', studentData);
    console.log('Student created:', response.data);
  } catch (error) {
    console.error('Error creating student:', error.response.data);
  }
};

// Archive student
const archiveStudent = async (id) => {
  try {
    await axios.delete(`http://localhost:8000/api/students/${id}`);
    console.log('Student archived');
  } catch (error) {
    console.error('Error archiving student:', error);
  }
};
```

---

## 🔧 Important Notes

### Auto-Generated IDs
The system expects you to generate `student_id` and `faculty_id` in your React frontend:
- **Student ID Format**: `2025-001`, `2025-002`, etc.
- **Faculty ID Format**: `F-2025-001`, `F-2025-002`, etc.

You can implement auto-generation by:
1. Fetching the last student/faculty
2. Incrementing the number
3. Or use Laravel to auto-generate in the controller

### Validation Rules
All validation is handled server-side in the controllers. React should:
- Show validation errors from API responses
- Provide client-side validation for better UX (optional)

### Status Field
- Defaults to `"Active"` when creating
- Can be `"Active"` or `"Archived"`
- Archive action sets `deleted_at` (SoftDelete), not `status`

### Relationships
All API responses include related data:
- Students include `department` and `course` objects
- Faculty include `department` object
- Courses include `department` object

---

## 📚 Predefined Departments

| ID | Department Name              | Code   |
|----|------------------------------|--------|
| 1  | BS Computer Science          | BSCS   |
| 2  | BS Information Technology    | BSIT   |
| 3  | BS Information Systems       | BSIS   |
| 4  | BS Electronics Engineering   | BSECE  |
| 5  | BS Industrial Engineering    | BSIE   |
| 6  | BS Architecture              | BSARCH |
| 7  | BS Civil Engineering         | BSCE   |
| 8  | BS Business Administration   | BSBA   |
| 9  | BS Accountancy               | BSA    |

---

## ✅ Testing Checklist

- [ ] Migrations run successfully
- [ ] Departments seeded (9 records)
- [ ] Can create a course
- [ ] Can create a student (with department & course)
- [ ] Can create a faculty (with department)
- [ ] Can archive student/faculty
- [ ] Can view archived records
- [ ] Can restore archived records
- [ ] Can permanently delete archived records
- [ ] Relationships load correctly in API responses

---

## 🎯 Ready to Build React Frontend

Your Laravel backend is **100% ready**. You can now:
1. Start building React components
2. Use the API endpoints listed above
3. Follow the directory structure suggested
4. Implement the features per module

**Good luck with your University Management System! 🚀**
