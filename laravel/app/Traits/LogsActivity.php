<?php

namespace App\Traits;

use App\Models\ActivityLog;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

trait LogsActivity
{
    /**
     * Store an activity log entry.
     *
     * @param  string       $action
     * @param  string       $description
     * @param  string|null  $icon
     * @param  string|null  $color
     * @param  int|null     $userId
     * @return void
     */
    protected function logActivity(
        string $action,
        string $description,
        ?string $icon = null,
        ?string $color = null,
        ?int $userId = null
    ): void {
        try {
            ActivityLog::create([
                'user_id'    => $userId ?? Auth::id(),
                'action'     => $action,
                'description'=> $description,
                'icon'       => $icon,
                'color'      => $color,
            ]);
        } catch (\Throwable $e) {
            // Never break the main flow just because logging failed.
            Log::error('Failed to log activity', [
                'error' => $e->getMessage(),
            ]);
        }
    }
}
