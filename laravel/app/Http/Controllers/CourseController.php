<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Department;
use App\Traits\LogsActivity;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CourseController extends Controller
{
    use LogsActivity;
    /**
     * Display a listing of courses.
     */
    public function index()
    {
        $courses = Course::with('department')
            ->orderBy('course_code')
            ->get();
        
        // Log the index
        $this->logActivity(
            'Courses Retrieved',
            'Retrieved a list of courses',
            '📚',
            '#8b5cf6',
            Auth::id()
        );
        
        return response()->json($courses, 200);
    }

    /**
     * Get courses by department.
     */
    public function byDepartment($departmentId)
    {
        $courses = Course::where('department_id', $departmentId)
            ->orderBy('course_code')
            ->get();
        
        // Log the retrieval by department
        $this->logActivity(
            'Courses Retrieved by Department',
            "Retrieved a list of courses from department ID: $departmentId",
            '📚',
            '#8b5cf6',
            Auth::id()
        );
        
        return response()->json($courses, 200);
    }

    /**
     * Display the specified course.
     */
    public function show($id)
    {
        $course = Course::with(['department', 'students'])->findOrFail($id);
        
        // Log the show
        $this->logActivity(
            'Course Retrieved',
            "Retrieved course: {$course->course_name} ({$course->course_code})",
            '📚',
            '#8b5cf6',
            Auth::id()
        );
        
        return response()->json($course, 200);
    }

    /**
     * Store a newly created course.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'course_code' => 'required|string|max:30|unique:courses,course_code',
            'course_name' => 'required|string|max:150',
            'department_id' => 'required|exists:departments,id',
        ]);

        $course = Course::create($validated);
        $course->load('department');
        
        // Log the creation
        $this->logActivity(
            'Course Created',
            "Created course: {$course->course_name} ({$course->course_code}) in {$course->department->department_name}",
            '📚',
            '#8b5cf6',
            Auth::id()
        );
        
        return response()->json($course, 201);
    }

    /**
     * Update the specified course.
     */
    public function update(Request $request, $id)
    {
        $course = Course::findOrFail($id);
        $originalData = $course->getOriginal();
        
        $validated = $request->validate([
            'course_code' => 'sometimes|required|string|max:30|unique:courses,course_code,' . $id,
            'course_name' => 'sometimes|required|string|max:150',
            'department_id' => 'sometimes|required|exists:departments,id',
        ]);

        $course->update($validated);
        $course->load('department');
        
        // Log the update
        $changes = [];
        foreach ($validated as $key => $value) {
            if (isset($originalData[$key]) && $originalData[$key] != $value) {
                $changes[] = "$key: '{$originalData[$key]}' → '$value'";
            }
        }
        
        if (!empty($changes)) {
            $this->logActivity(
                'Course Updated',
                "Updated course: {$course->course_name} ({$course->course_code}). Changes: " . implode(', ', $changes),
                '✏️',
                '#3b82f6',
                Auth::id()
            );
        }
        
        return response()->json($course, 200);
    }

    /**
     * Remove the specified course.
     */
    public function destroy($id)
    {
        $course = Course::findOrFail($id);
        $courseData = $course->toArray();
        $departmentName = $course->department ? $course->department->department_name : 'Unknown Department';
        
        // Check if course has related students
        if ($course->students()->count() > 0) {
            return response()->json([
                'message' => 'Cannot delete course with existing students'
            ], 422);
        }

        $course->delete();
        
        // Log the deletion
        $this->logActivity(
            'Course Deleted',
            "Deleted course: {$courseData['course_name']} ({$courseData['course_code']}) from {$departmentName}",
            '🗑️',
            '#ef4444',
            Auth::id()
        );
        
        return response()->json(['message' => 'Course deleted successfully'], 200);
    }
}
