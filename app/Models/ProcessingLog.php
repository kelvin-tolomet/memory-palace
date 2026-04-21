<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProcessingLog extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'user_id',
        'memory_id',
        'job_type',
        'job_class',
        'status',
        'message',
        'input_data',
        'output_data',
        'error_data',
        'attempts',
        'started_at',
        'completed_at',
        'processing_time',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'input_data' => 'array',
        'output_data' => 'array',
        'error_data' => 'array',
        'started_at' => 'datetime',
        'completed_at' => 'datetime',
    ];
}
