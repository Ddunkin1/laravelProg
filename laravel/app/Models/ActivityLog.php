<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ActivityLog extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'action',
        'description',
        'icon',
        'color'
    ];

    protected $appends = ['time_ago'];

    /**
     * Get the user that owns the activity log
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get human-readable time ago
     */
    public function getTimeAgoAttribute()
    {
        $diff = $this->created_at->diffForHumans();
        return $diff;
    }
}
