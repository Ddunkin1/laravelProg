<?php

namespace App\Http\Controllers;

use App\Models\Department;
use App\Traits\LogsActivity;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class DepartmentController extends Controller
{
    use LogsActivity;
    /**
     * Display a listing of departments.
     */
    public function index()
    {
        $departments = Department::orderBy('department_name')->get();
        return response()->json($departments, 200);
    }

    /**
     * Display the specified department.
     */
    public function show($id)
    {
        $department = Department::with(['students', 'faculty', 'courses'])->findOrFail($id);
        return response()->json($department, 200);
    }

    /**
     * Store a newly created department (optional - if you want to allow adding new departments).
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'department_name' => 'required|string|max:150|unique:departments,department_name',
            'code' => 'required|string|max:20|unique:departments,code',
        ]);

        $department = Department::create($validated);
        
        // Log the creation
        $this->logActivity(
            'Department Created',
            "Created department: {$department->department_name} (Code: {$department->code})",
            '🏛️',
            '#4f46e5',
            Auth::id()
        );
        
        return response()->json($department, 201);
    }

    /**
     * Update the specified department.
     */
    public function update(Request $request, $id)
    {
        $department = Department::findOrFail($id);
        $originalData = $department->getOriginal();

        $validated = $request->validate([
            'department_name' => 'sometimes|required|string|max:150|unique:departments,department_name,' . $id,
            'code' => 'sometimes|required|string|max:20|unique:departments,code,' . $id,
        ]);

        $department->update($validated);
        
        // Log the update
        $changes = [];
        foreach ($validated as $key => $value) {
            if (isset($originalData[$key]) && $originalData[$key] != $value) {
                $changes[] = "$key: '{$originalData[$key]}' → '$value'";
            }
        }
        
        if (!empty($changes)) {
            $this->logActivity(
                'Department Updated',
                "Updated department: {$department->department_name} (Code: {$department->code}). Changes: " . implode(', ', $changes),
                '✏️',
                '#3b82f6',
                Auth::id()
            );
        }
        
        return response()->json($department, 200);
    }

    /**
     * Remove the specified department.
     */
    public function destroy($id)
    {
        $department = Department::findOrFail($id);
        
        // Check if department has related students or faculty
        if ($department->students()->count() > 0 || $department->faculty()->count() > 0) {
            return response()->json([
                'message' => 'Cannot delete department with existing students or faculty'
            ], 422);
        }

        $departmentData = $department->toArray();
        $department->delete();
        
        // Log the deletion
        $this->logActivity(
            'Department Deleted',
            "Deleted department: {$departmentData['department_name']} (Code: {$departmentData['code']})",
            '🗑️',
            '#ef4444',
            Auth::id()
        );
        
        return response()->json(['message' => 'Department deleted successfully'], 200);
    }
}
