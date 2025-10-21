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
        $admin = User::where('name', 'adminCC')->first();

        if (!$admin) {
            User::create([
                'name' => 'adminCC',
                'email' => 'admin@campusconnect.com',
                'password' => Hash::make('CCadmin'),
            ]);

            echo "✓ Admin user created successfully!\n";
            echo "  Username: adminCC\n";
            echo "  Password: CCadmin\n";
        } else {
            echo "✓ Admin user already exists!\n";
        }
    }
}
