<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Department;
use App\Models\Course;
use App\Models\Student;
use App\Models\Faculty;

class TestDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // Create Departments
        $csDept = Department::create([
            'department_name' => 'Computer Science',
            'code' => 'CS',
        ]);

        $itDept = Department::create([
            'department_name' => 'Information Technology',
            'code' => 'IT',
        ]);

        // Create Courses
        $bscs = Course::create([
            'course_code' => 'BSCS',
            'course_name' => 'Bachelor of Science in Computer Science',
            'department_id' => $csDept->id,
        ]);

        $bsit = Course::create([
            'course_code' => 'BSIT',
            'course_name' => 'Bachelor of Science in Information Technology',
            'department_id' => $itDept->id,
        ]);

        // Create Faculty
        Faculty::create([
            'faculty_id' => 'FAC-001',
            'first_name' => 'John',
            'last_name' => 'Doe',
            'email' => 'john.doe@university.edu',
            'department_id' => $csDept->id,
            'specialization' => 'Artificial Intelligence',
            'rank' => 'Professor',
            'status' => 'Active',
        ]);

        Faculty::create([
            'faculty_id' => 'FAC-002',
            'first_name' => 'Jane',
            'last_name' => 'Smith',
            'email' => 'jane.smith@university.edu',
            'department_id' => $itDept->id,
            'specialization' => 'Network Security',
            'rank' => 'Associate Professor',
            'status' => 'Active',
        ]);

        // Create Students
        Student::create([
            'student_id' => 'STU-001',
            'first_name' => 'Alice',
            'last_name' => 'Johnson',
            'email' => 'alice.johnson@student.edu',
            'department_id' => $csDept->id,
            'course_id' => $bscs->id,
            'status' => 'Active',
        ]);

        Student::create([
            'student_id' => 'STU-002',
            'first_name' => 'Bob',
            'last_name' => 'Williams',
            'email' => 'bob.williams@student.edu',
            'department_id' => $itDept->id,
            'course_id' => $bsit->id,
            'status' => 'Active',
        ]);
    }
}
