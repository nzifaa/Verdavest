<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ActivityLog extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'admin_id', 'action', 'subject_type', 'subject_id',
        'description', 'status', 'ip_address',
    ];

    protected $casts = [
        'created_at' => 'datetime',
    ];

    public function admin(): BelongsTo
    {
        return $this->belongsTo(Admin::class);
    }

    /**
     * Shortcut untuk merekam aktivitas
     */
    public static function record(string $action, string $description, string $status = 'selesai', ?Model $subject = null): self
    {
        return static::create([
            'admin_id'     => auth('admin')->id(),
            'action'       => $action,
            'description'  => $description,
            'status'       => $status,
            'subject_type' => $subject ? class_basename($subject) : null,
            'subject_id'   => $subject?->id,
            'ip_address'   => request()->ip(),
        ]);
    }
}
