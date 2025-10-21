<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Department;

class DepartmentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $departments = [
            ['code' => 'ENG-TECH', 'department_name' => 'Engineering and Technology'],
            ['code' => 'NURSING', 'department_name' => 'Nursing'],
            ['code' => 'ACCT', 'department_name' => 'Accountancy'],
            ['code' => 'BUS-ADM', 'department_name' => 'Business Administration'],
            ['code' => 'THM', 'department_name' => 'Tourism and Hospitality Management'],
            ['code' => 'ARTS-SCI', 'department_name' => 'Arts and Sciences'],
            ['code' => 'COMP-STU', 'department_name' => 'Computer Studies'],
            ['code' => 'CRIM-JUS', 'department_name' => 'Criminal Justice Education'],
            ['code' => 'TEACH-ED', 'department_name' => 'Teacher Education'],
        ];

        foreach ($departments as $dept) {
            Department::updateOrCreate(
                ['code' => $dept['code']],
                ['department_name' => $dept['department_name']]
            );
        }

        echo "✓ Departments seeded successfully!\n";
        echo "  Total departments: " . count($departments) . "\n";
    }
}
