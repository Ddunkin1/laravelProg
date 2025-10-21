<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;

class StudentController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        try {
            $students = Student::with(['department', 'course'])
                ->orderBy('last_name')
                ->orderBy('first_name')
                ->get();
            
            return response()->json($students, 200);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to fetch students',
                'message' => $e->getMessage(),
                'trace' => config('app.debug') ? $e->getTraceAsString() : null
            ], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'student_id' => 'nullable|string|max:30|unique:students,student_id',
            'first_name' => 'required|string|max:100',
            'middle_name' => 'nullable|string|max:100',
            'last_name' => 'required|string|max:100',
            'gender' => 'nullable|in:Male,Female,Prefer not to say',
            'date_of_birth' => 'nullable|date',
            'contact_number' => 'nullable|string|max:20',
            'email' => 'required|email|max:150|unique:students,email',
            'address_line' => 'nullable|string|max:255',
            'city' => 'nullable|string|max:100',
            'province' => 'nullable|string|max:100',
            'zip_code' => 'nullable|string|max:10',
            'department_id' => 'required|exists:departments,id',
            'course_id' => 'required|exists:courses,id',
            'year_level' => 'nullable|string|max:20',
            'status' => 'nullable|string|max:20',
        ]);

        $validated['status'] = $validated['status'] ?? 'Active';
        
        // Auto-generate Student ID if not provided
        if (empty($validated['student_id'])) {
            $validated['student_id'] = $this->generateStudentId();
        }

        $student = Student::create($validated);
        $student->load(['department', 'course']);
        
        return response()->json($student, 201);
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        $student = Student::with(['department', 'course'])->findOrFail($id);
        return response()->json($student, 200);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        $student = Student::findOrFail($id);
        
        $validated = $request->validate([
            'student_id' => 'sometimes|required|string|max:30|unique:students,student_id,' . $id,
            'first_name' => 'sometimes|required|string|max:100',
            'middle_name' => 'nullable|string|max:100',
            'last_name' => 'sometimes|required|string|max:100',
            'gender' => 'nullable|in:Male,Female,Prefer not to say',
            'date_of_birth' => 'nullable|date',
            'contact_number' => 'nullable|string|max:20',
            'email' => 'sometimes|required|email|max:150|unique:students,email,' . $id,
            'address_line' => 'nullable|string|max:255',
            'city' => 'nullable|string|max:100',
            'province' => 'nullable|string|max:100',
            'zip_code' => 'nullable|string|max:10',
            'department_id' => 'sometimes|required|exists:departments,id',
            'course_id' => 'sometimes|required|exists:courses,id',
            'year_level' => 'nullable|string|max:20',
            'status' => 'nullable|string|max:20',
        ]);

        $student->update($validated);
        $student->load(['department', 'course']);
        
        return response()->json($student, 200);
    }

    /**
     * Remove the specified resource from storage (Soft Delete).
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $student = Student::findOrFail($id);
        $student->delete(); // Soft delete
        return response()->json(['message' => 'Student archived successfully'], 200);
    }

    /**
     * Get all archived students.
     *
     * @return \Illuminate\Http\Response
     */
    public function archived()
    {
        $archived = Student::onlyTrashed()
            ->with(['department', 'course'])
            ->orderBy('deleted_at', 'desc')
            ->get();
        
        return response()->json($archived, 200);
    }

    /**
     * Restore an archived student.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function restore($id)
    {
        $student = Student::onlyTrashed()->findOrFail($id);
        $student->restore();
        return response()->json(['message' => 'Student restored successfully', 'student' => $student], 200);
    }

    /**
     * Permanently delete a student.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function forceDelete($id)
    {
        $student = Student::onlyTrashed()->findOrFail($id);
        $student->forceDelete();
        return response()->json(['message' => 'Student permanently deleted'], 200);
    }

    /**
     * Generate unique Student ID
     */
    private function generateStudentId()
    {
        $year = date('Y');
        $lastStudent = Student::withTrashed()
            ->where('student_id', 'like', 'STU-' . $year . '%')
            ->orderBy('student_id', 'desc')
            ->first();

        if ($lastStudent) {
            // Extract the number from the last student ID
            $lastNumber = intval(substr($lastStudent->student_id, -4));
            $newNumber = str_pad($lastNumber + 1, 4, '0', STR_PAD_LEFT);
        } else {
            $newNumber = '0001';
        }

        return 'STU-' . $year . '-' . $newNumber;
    }
}
