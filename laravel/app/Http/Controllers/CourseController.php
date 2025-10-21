<?php

namespace App\Http\Controllers;

use App\Models\Course;
use Illuminate\Http\Request;

class CourseController extends Controller
{
    /**
     * Display a listing of courses.
     */
    public function index()
    {
        $courses = Course::with('department')
            ->orderBy('course_code')
            ->get();
        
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
        
        return response()->json($courses, 200);
    }

    /**
     * Display the specified course.
     */
    public function show($id)
    {
        $course = Course::with(['department', 'students'])->findOrFail($id);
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
        
        return response()->json($course, 201);
    }

    /**
     * Update the specified course.
     */
    public function update(Request $request, $id)
    {
        $course = Course::findOrFail($id);

        $validated = $request->validate([
            'course_code' => 'sometimes|required|string|max:30|unique:courses,course_code,' . $id,
            'course_name' => 'sometimes|required|string|max:150',
            'department_id' => 'sometimes|required|exists:departments,id',
        ]);

        $course->update($validated);
        $course->load('department');
        
        return response()->json($course, 200);
    }

    /**
     * Remove the specified course.
     */
    public function destroy($id)
    {
        $course = Course::findOrFail($id);
        
        // Check if course has related students
        if ($course->students()->count() > 0) {
            return response()->json([
                'message' => 'Cannot delete course with existing students'
            ], 422);
        }

        $course->delete();
        return response()->json(['message' => 'Course deleted successfully'], 200);
    }
}
