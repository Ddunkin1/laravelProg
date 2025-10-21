<?php

namespace App\Http\Controllers;

use App\Models\Faculty;
use Illuminate\Http\Request;

class FacultyController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        try {
            $faculty = Faculty::with('department')
                ->orderBy('last_name')
                ->orderBy('first_name')
                ->get();
            
            return response()->json($faculty, 200);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to fetch faculties',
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
            'faculty_id' => 'nullable|string|max:30|unique:faculty,faculty_id',
            'first_name' => 'required|string|max:100',
            'middle_name' => 'nullable|string|max:100',
            'last_name' => 'required|string|max:100',
            'gender' => 'nullable|in:Male,Female,Prefer not to say',
            'date_of_birth' => 'nullable|date',
            'contact_number' => 'nullable|string|max:20',
            'email' => 'required|email|max:150|unique:faculty,email',
            'address_line' => 'nullable|string|max:255',
            'city' => 'nullable|string|max:100',
            'province' => 'nullable|string|max:100',
            'zip_code' => 'nullable|string|max:10',
            'department_id' => 'required|exists:departments,id',
            'specialization' => 'nullable|string|max:150',
            'rank' => 'nullable|string|max:100',
            'status' => 'nullable|string|max:20',
        ]);

        $validated['status'] = $validated['status'] ?? 'Active';
        
        // Auto-generate Faculty ID if not provided
        if (empty($validated['faculty_id'])) {
            $validated['faculty_id'] = $this->generateFacultyId();
        }

        $faculty = Faculty::create($validated);
        $faculty->load('department');
        
        return response()->json($faculty, 201);
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        $faculty = Faculty::with('department')->findOrFail($id);
        return response()->json($faculty, 200);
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
        $faculty = Faculty::findOrFail($id);
        
        $validated = $request->validate([
            'faculty_id' => 'sometimes|required|string|max:30|unique:faculty,faculty_id,' . $id,
            'first_name' => 'sometimes|required|string|max:100',
            'middle_name' => 'nullable|string|max:100',
            'last_name' => 'sometimes|required|string|max:100',
            'gender' => 'nullable|in:Male,Female,Prefer not to say',
            'date_of_birth' => 'nullable|date',
            'contact_number' => 'nullable|string|max:20',
            'email' => 'sometimes|required|email|max:150|unique:faculty,email,' . $id,
            'address_line' => 'nullable|string|max:255',
            'city' => 'nullable|string|max:100',
            'province' => 'nullable|string|max:100',
            'zip_code' => 'nullable|string|max:10',
            'department_id' => 'sometimes|required|exists:departments,id',
            'specialization' => 'nullable|string|max:150',
            'rank' => 'nullable|string|max:100',
            'status' => 'nullable|string|max:20',
        ]);

        $faculty->update($validated);
        $faculty->load('department');
        
        return response()->json($faculty, 200);
    }

    /**
     * Remove the specified resource from storage (Soft Delete).
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $faculty = Faculty::findOrFail($id);
        $faculty->delete(); // Soft delete
        return response()->json(['message' => 'Faculty archived successfully'], 200);
    }

    /**
     * Get all archived faculties.
     *
     * @return \Illuminate\Http\Response
     */
    public function archived()
    {
        $archived = Faculty::onlyTrashed()
            ->with('department')
            ->orderBy('deleted_at', 'desc')
            ->get();
        
        return response()->json($archived, 200);
    }

    /**
     * Restore an archived faculty.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function restore($id)
    {
        $faculty = Faculty::onlyTrashed()->findOrFail($id);
        $faculty->restore();
        return response()->json(['message' => 'Faculty restored successfully', 'faculty' => $faculty], 200);
    }

    /**
     * Permanently delete a faculty.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function forceDelete($id)
    {
        $faculty = Faculty::onlyTrashed()->findOrFail($id);
        $faculty->forceDelete();
        return response()->json(['message' => 'Faculty permanently deleted'], 200);
    }

    /**
     * Generate unique Faculty ID
     */
    private function generateFacultyId()
    {
        $year = date('Y');
        $lastFaculty = Faculty::withTrashed()
            ->where('faculty_id', 'like', 'FAC-' . $year . '%')
            ->orderBy('faculty_id', 'desc')
            ->first();

        if ($lastFaculty) {
            // Extract the number from the last faculty ID
            $lastNumber = intval(substr($lastFaculty->faculty_id, -4));
            $newNumber = str_pad($lastNumber + 1, 4, '0', STR_PAD_LEFT);
        } else {
            $newNumber = '0001';
        }

        return 'FAC-' . $year . '-' . $newNumber;
    }
}
