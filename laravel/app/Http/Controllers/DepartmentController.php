<?php

namespace App\Http\Controllers;

use App\Models\Department;
use Illuminate\Http\Request;

class DepartmentController extends Controller
{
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
        return response()->json($department, 201);
    }

    /**
     * Update the specified department.
     */
    public function update(Request $request, $id)
    {
        $department = Department::findOrFail($id);

        $validated = $request->validate([
            'department_name' => 'sometimes|required|string|max:150|unique:departments,department_name,' . $id,
            'code' => 'sometimes|required|string|max:20|unique:departments,code,' . $id,
        ]);

        $department->update($validated);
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

        $department->delete();
        return response()->json(['message' => 'Department deleted successfully'], 200);
    }
}
