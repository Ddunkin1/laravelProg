<?php

namespace App\Http\Controllers;

use App\Models\Student;
use App\Traits\LogsActivity;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class StudentController extends Controller
{
    use LogsActivity;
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
        
        // Log the creation
        $this->logActivity(
            'Student Created',
            "Created student: {$student->first_name} {$student->last_name} (ID: {$student->student_id})",
            '👨‍🎓',
            '#4f46e5',
            Auth::id()
        );
        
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
        $originalData = $student->getOriginal();
        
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
        
        // Log the update
        $changes = [];
        foreach ($validated as $key => $value) {
            if (isset($originalData[$key]) && $originalData[$key] != $value) {
                $changes[] = "$key: '{$originalData[$key]}' → '$value'";
            }
        }
        
        if (!empty($changes)) {
            $this->logActivity(
                'Student Updated',
                "Updated student: {$student->first_name} {$student->last_name} (ID: {$student->student_id}). Changes: " . implode(', ', $changes),
                '✏️',
                '#3b82f6',
                Auth::id()
            );
        }
        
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
        $studentData = $student->toArray();
        $student->delete();
        
        // Log the deletion
        $this->logActivity(
            'Student Deleted',
            "Deleted student: {$studentData['first_name']} {$studentData['last_name']} (ID: {$studentData['student_id']})",
            '🗑️',
            '#ef4444',
            Auth::id()
        );
        
        return response()->json(['message' => 'Student deleted successfully'], 200);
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
        $student = Student::withTrashed()->findOrFail($id);
        $student->restore();
        
        // Log the restoration
        $this->logActivity(
            'Student Restored',
            "Restored student: {$student->first_name} {$student->last_name} (ID: {$student->student_id})",
            '♻️',
            '#10b981',
            Auth::id()
        );
        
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
        $student = Student::withTrashed()->findOrFail($id);
        $studentData = $student->toArray();
        $student->forceDelete();
        
        // Log the permanent deletion
        $this->logActivity(
            'Student Permanently Deleted',
            "Permanently deleted student: {$studentData['first_name']} {$studentData['last_name']} (ID: {$studentData['student_id']})",
            '💥',
            '#b91c1c',
            Auth::id()
        );
        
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
