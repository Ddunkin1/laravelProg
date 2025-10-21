<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Course;
use App\Models\Department;

class CourseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // Get departments
        $departments = Department::all()->keyBy('code');

        $courses = [
            // Engineering and Technology
            ['course_code' => 'BSCE', 'course_name' => 'Bachelor of Science in Civil Engineering', 'department_code' => 'ENG-TECH'],
            ['course_code' => 'BSEE', 'course_name' => 'Bachelor of Science in Electrical Engineering', 'department_code' => 'ENG-TECH'],
            ['course_code' => 'BSME', 'course_name' => 'Bachelor of Science in Mechanical Engineering', 'department_code' => 'ENG-TECH'],
            ['course_code' => 'BSECE', 'course_name' => 'Bachelor of Science in Electronics Engineering', 'department_code' => 'ENG-TECH'],
            ['course_code' => 'BSIE', 'course_name' => 'Bachelor of Science in Industrial Engineering', 'department_code' => 'ENG-TECH'],

            // Nursing
            ['course_code' => 'BSN', 'course_name' => 'Bachelor of Science in Nursing', 'department_code' => 'NURSING'],

            // Accountancy
            ['course_code' => 'BSA', 'course_name' => 'Bachelor of Science in Accountancy', 'department_code' => 'ACCT'],
            ['course_code' => 'BSMA', 'course_name' => 'Bachelor of Science in Management Accounting', 'department_code' => 'ACCT'],

            // Business Administration
            ['course_code' => 'BSBA-FM', 'course_name' => 'BS in Business Administration major in Financial Management', 'department_code' => 'BUS-ADM'],
            ['course_code' => 'BSBA-MM', 'course_name' => 'BS in Business Administration major in Marketing Management', 'department_code' => 'BUS-ADM'],
            ['course_code' => 'BSBA-HRM', 'course_name' => 'BS in Business Administration major in Human Resource Management', 'department_code' => 'BUS-ADM'],
            ['course_code' => 'BSBA-OM', 'course_name' => 'BS in Business Administration major in Operations Management', 'department_code' => 'BUS-ADM'],
            ['course_code' => 'BSENT', 'course_name' => 'Bachelor of Science in Entrepreneurship', 'department_code' => 'BUS-ADM'],

            // Tourism and Hospitality Management
            ['course_code' => 'BSTM', 'course_name' => 'Bachelor of Science in Tourism Management', 'department_code' => 'THM'],
            ['course_code' => 'BSHM', 'course_name' => 'Bachelor of Science in Hospitality Management', 'department_code' => 'THM'],

            // Arts and Sciences
            ['course_code' => 'AB-POLSCI', 'course_name' => 'Bachelor of Arts in Political Science', 'department_code' => 'ARTS-SCI'],
            ['course_code' => 'AB-PSYCH', 'course_name' => 'Bachelor of Arts in Psychology', 'department_code' => 'ARTS-SCI'],
            ['course_code' => 'AB-COMM', 'course_name' => 'Bachelor of Arts in Communication', 'department_code' => 'ARTS-SCI'],
            ['course_code' => 'BS-PSYCH', 'course_name' => 'Bachelor of Science in Psychology', 'department_code' => 'ARTS-SCI'],
            ['course_code' => 'BS-BIO', 'course_name' => 'Bachelor of Science in Biology', 'department_code' => 'ARTS-SCI'],

            // Computer Studies
            ['course_code' => 'BSCS', 'course_name' => 'Bachelor of Science in Computer Science', 'department_code' => 'COMP-STU'],
            ['course_code' => 'BSIT', 'course_name' => 'Bachelor of Science in Information Technology', 'department_code' => 'COMP-STU'],
            ['course_code' => 'BSIS', 'course_name' => 'Bachelor of Science in Information Systems', 'department_code' => 'COMP-STU'],

            // Criminal Justice Education
            ['course_code' => 'BSCRIM', 'course_name' => 'Bachelor of Science in Criminology', 'department_code' => 'CRIM-JUS'],

            // Teacher Education
            ['course_code' => 'BEED', 'course_name' => 'Bachelor of Elementary Education', 'department_code' => 'TEACH-ED'],
            ['course_code' => 'BSED-ENG', 'course_name' => 'Bachelor of Secondary Education major in English', 'department_code' => 'TEACH-ED'],
            ['course_code' => 'BSED-MATH', 'course_name' => 'Bachelor of Secondary Education major in Mathematics', 'department_code' => 'TEACH-ED'],
            ['course_code' => 'BSED-SCI', 'course_name' => 'Bachelor of Secondary Education major in Science', 'department_code' => 'TEACH-ED'],
            ['course_code' => 'BSED-FIL', 'course_name' => 'Bachelor of Secondary Education major in Filipino', 'department_code' => 'TEACH-ED'],
            ['course_code' => 'BSED-SS', 'course_name' => 'Bachelor of Secondary Education major in Social Studies', 'department_code' => 'TEACH-ED'],
        ];

        foreach ($courses as $course) {
            $department = $departments->get($course['department_code']);
            
            if ($department) {
                Course::updateOrCreate(
                    ['course_code' => $course['course_code']],
                    [
                        'course_name' => $course['course_name'],
                        'department_id' => $department->id
                    ]
                );
            }
        }

        echo "✓ Courses seeded successfully!\n";
        echo "  Total courses: " . count($courses) . "\n";
    }
}
