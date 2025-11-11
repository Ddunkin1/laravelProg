<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use App\Models\User;
use App\Models\ActivityLog;

class UserController extends Controller
{
    /**
     * Get authenticated user profile
     */
    public function getProfile()
    {
        $user = Auth::user();
        return response()->json($user);
    }

    /**
     * Update user profile
     */
    public function updateProfile(Request $request)
    {
        $user = Auth::user();

        $validatedData = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users,email,' . $user->id,
            'phone' => 'nullable|string|max:20',
            'bio' => 'nullable|string|max:500',
            'location' => 'nullable|string|max:255',
            'department' => 'nullable|string|max:255',
            'profile_image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048'
        ]);

        // Handle profile image upload
        if ($request->hasFile('profile_image')) {
            // Delete old image if exists
            if ($user->profile_image) {
                Storage::disk('public')->delete($user->profile_image);
            }

            $imagePath = $request->file('profile_image')->store('profile_images', 'public');
            $user->profile_image = $imagePath;
        }

        $user->name = $validatedData['name'];
        $user->email = $validatedData['email'];
        $user->phone = $validatedData['phone'] ?? null;
        $user->bio = $validatedData['bio'] ?? null;
        $user->location = $validatedData['location'] ?? null;
        $user->department = $validatedData['department'] ?? null;
        $user->save();

        // Log activity
        ActivityLog::create([
            'user_id' => $user->id,
            'action' => 'Updated profile information',
            'description' => 'User updated their profile details',
            'icon' => '👤',
            'color' => '#6f4c9a'
        ]);

        return response()->json([
            'message' => 'Profile updated successfully',
            'user' => $user
        ]);
    }

    /**
     * Change user password
     */
    public function changePassword(Request $request)
    {
        $user = Auth::user();

        $validatedData = $request->validate([
            'current_password' => 'required',
            'new_password' => 'required|min:8|different:current_password'
        ]);

        // Check if current password is correct
        if (!Hash::check($validatedData['current_password'], $user->password)) {
            return response()->json([
                'message' => 'Current password is incorrect'
            ], 400);
        }

        $user->password = Hash::make($validatedData['new_password']);
        $user->save();

        // Log activity
        ActivityLog::create([
            'user_id' => $user->id,
            'action' => 'Changed password',
            'description' => 'User changed their account password',
            'icon' => '🔒',
            'color' => '#f59e0b'
        ]);

        return response()->json([
            'message' => 'Password changed successfully'
        ]);
    }

    /**
     * Get user activity log
     */
    /**
     * Get authenticated user's activity log
     */
    public function getActivityLog()
    {
        $user = Auth::user();
        $activities = ActivityLog::where('user_id', $user->id)
            ->with('user')
            ->orderBy('created_at', 'desc')
            ->limit(50)
            ->get();

        return response()->json($activities);
    }

    /**
     * Get all activity logs (admin only)
     */
    public function getAllActivityLogs()
    {
        $user = Auth::user();
        
        // Check if user is admin (you may need to adjust this based on your auth setup)
        if (!$user->is_admin) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $activities = ActivityLog::with('user')
            ->orderBy('created_at', 'desc')
            ->paginate(50);

        return response()->json($activities);
    }
}
