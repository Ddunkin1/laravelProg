<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // Check if admin user already exists
        $admin = User::where('email', 'admin@campusconnect.com')->first();

        if (!$admin) {
            User::create([
                'name' => 'Admin',
                'email' => 'admin@campusconnect.com',
                'password' => Hash::make('CCadmin'),
                'department' => 'Administration',
            ]);

            echo "✓ Admin user created successfully!\n";
            echo "  Email: admin@campusconnect.com\n";
            echo "  Password: CCadmin\n";
        } else {
            // Update existing admin password
            $admin->password = Hash::make('CCadmin');
            $admin->save();
            echo "✓ Admin user already exists. Password updated to: CCadmin\n";
        }
    }
}
