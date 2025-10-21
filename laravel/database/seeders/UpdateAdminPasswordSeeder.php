<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UpdateAdminPasswordSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $user = User::first();
        
        if ($user) {
            $user->password = Hash::make('CCadmin');
            $user->save();
            
            echo "✓ Admin password updated to: CCadmin\n";
            echo "  Email: {$user->email}\n";
        } else {
            echo "✗ No user found\n";
        }
    }
}
