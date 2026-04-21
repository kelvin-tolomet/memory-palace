<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Memory;
use App\Models\UserInsight;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ArchivalReportController extends Controller
{
    /**
     * Generate a comprehensive archival report for the user.
     * 
     * This data is formatted to be consumed by a print-friendly UI,
     * fulfilling 'university-grade' academic reporting requirements.
     */
    public function generate(Request $request)
    {
        $user = Auth::user();
        
        // 1. Archival Metrics
        $totalMemories = Memory::where('user_id', $user->id)->count();
        $dateRange = [
            'start' => Memory::where('user_id', $user->id)->min('memory_date'),
            'end' => Memory::where('user_id', $user->id)->max('memory_date'),
        ];

        // 2. Thematic Distribution
        $thematicCounts = Memory::where('user_id', $user->id)
            ->whereNotNull('tags')
            ->pluck('tags')
            ->flatten()
            ->groupBy(fn($tag) => $tag)
            ->map(fn($group) => count($group))
            ->sortDesc()
            ->take(5);

        // 3. Narrative Insights
        $latestInsights = UserInsight::where('user_id', $user->id)
            ->where('is_active', true)
            ->latest()
            ->limit(3)
            ->get();

        return response()->json([
            'institution' => 'Kibabii University Archive',
            'scholar' => $user->name,
            'report_date' => now()->toFormattedDateString(),
            'metrics' => [
                'total_records' => $totalMemories,
                'temporal_span' => $dateRange,
                'sectors_active' => Memory::where('user_id', $user->id)->distinct('palace_room_id')->count()
            ],
            'themes' => $thematicCounts,
            'insights' => $latestInsights->map(function($i) {
                return [
                    'title' => $i->title,
                    'summary' => $i->description,
                    'confidence' => $i->confidence_score
                ];
            }),
            'verification_stamp' => hash('sha256', $user->id . now()),
        ]);
    }
}
