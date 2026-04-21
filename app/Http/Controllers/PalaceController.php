<?php

namespace App\Http\Controllers;

use App\Models\Memory;
use App\Models\PalaceRoom;
use App\Models\ApiConnection;
use App\Models\UserInsight;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;

class PalaceController extends Controller
{
    /**
     * Display the main palace interface
     */
    public function index(Request $request)
    {
        $user = Auth::user();
        if (!$user) {
            return redirect()->route('login');
        }

        // Get user's palace data with caching
        $cacheKey = "palace_data_{$user->id}";
        $palaceData = Cache::remember($cacheKey, 300, function () use ($user) {
            return $this->getPalaceData($user->id);
        });

        return Inertia::render('Palace/Index', $palaceData);
    }

    /**
     * Get comprehensive palace data for a user
     */
    private function getPalaceData($userId)
    {
        
        // Get active palace rooms
        $rooms = PalaceRoom::where('user_id', $userId)
            ->where('is_active', true)
            ->withCount('memories')
            ->get()
            ->map(function ($room) {
                return [
                    'id' => $room->id,
                    'name' => $room->name,
                    'description' => $room->description,
                    'theme' => $room->theme,
                    'mood' => $room->mood,
                    'color_scheme' => $room->color_scheme,
                    'memory_count' => $room->memories_count,
                    'position' => $room->position,
                    'dimensions' => $room->dimensions,
                    'lighting' => $room->lighting,
                ];
            });

        // Get recent memories
        $memories = Memory::where('user_id', $userId)
            ->where('is_processed', true)
            ->with(['palaceRoom:id,name,theme'])
            ->orderBy('memory_date', 'desc')
            ->get()
            ->map(function ($memory) {
                return [
                    'id' => $memory->id,
                    'type' => $memory->type,
                    'title' => $memory->title,
                    'description' => $memory->description,
                    'content' => $memory->content, // Full content for modal
                    'memory_date' => $memory->memory_date->toISOString(),
                    'created_at' => $memory->created_at->toISOString(),
                    'sentiment' => $memory->sentiment,
                    'sentiment_score' => $memory->sentiment_score,
                    'tags' => $memory->tags ?? [],
                    'categories' => $memory->categories ?? [],
                    'people' => $memory->people ?? [],
                    'location' => $memory->location,
                    'external_url' => $memory->external_url,
                    'is_favorite' => $memory->is_favorite,
                    'room' => $memory->palaceRoom ? [
                        'id' => $memory->palaceRoom->id,
                        'name' => $memory->palaceRoom->name,
                        'theme' => $memory->palaceRoom->theme,
                    ] : null,
                ];
            });

        // Get palace statistics
        $stats = [
            'totalMemories' => Memory::where('user_id', $userId)->count(),
            'totalRooms' => PalaceRoom::where('user_id', $userId)->where('is_active', true)->count(),
            'recentCount' => Memory::where('user_id', $userId)
                ->where('created_at', '>=', now()->subDays(7))
                ->count(),
            'processedCount' => Memory::where('user_id', $userId)->where('is_processed', true)->count(),
            'unprocessedCount' => Memory::where('user_id', $userId)->where('is_processed', false)->count(),
            'apiConnections' => ApiConnection::where('user_id', $userId)->where('is_active', true)->count(),
            'sentimentBreakdown' => [
                'positive' => Memory::where('user_id', $userId)->where('sentiment', 'positive')->count(),
                'neutral' => Memory::where('user_id', $userId)->where('sentiment', 'neutral')->count(),
                'negative' => Memory::where('user_id', $userId)->where('sentiment', 'negative')->count(),
            ],
        ];

        return [
            'rooms' => $rooms,
            'memories' => $memories,
            'stats' => $stats,
        ];
    }

    /**
     * Display the memory search interface
     */
    public function search(Request $request)
    {
        $user = Auth::user();
        
        return Inertia::render('Palace/Search', [
            'query' => '',
            'filters' => [],
            'rooms' => PalaceRoom::where('user_id', $user->id)
                ->where('is_active', true)
                ->select(['id', 'name', 'theme'])
                ->get(),
        ]);
    }

    /**
     * Display user insights
     */
    public function insights()
    {
        $user = auth()->user();
        
        // Get AI-generated narrative insights
        $insights = UserInsight::where('user_id', $user->id)
            ->where('is_active', true)
            ->latest()
            ->limit(10)
            ->get();
        
        // Real Category Aggregation
        $allTags = Memory::where('user_id', $user->id)
            ->whereNotNull('tags')
            ->pluck('tags')
            ->flatten()
            ->groupBy(fn($tag) => $tag)
            ->map(fn($group) => count($group))
            ->sortDesc()
            ->take(10);
            
        $totalMemories = Memory::where('user_id', $user->id)->count();
        
        $categories = $allTags->map(function($count, $name) use ($totalMemories) {
            return [
                'name' => ucfirst($name),
                'count' => $count,
                'percentage' => $totalMemories > 0 ? round(($count / $totalMemories) * 100) : 0
            ];
        })->values()->toArray();

        // Real Activity Patterns (Hour distribution)
        $patterns = Memory::where('user_id', $user->id)
            ->selectRaw('EXTRACT(HOUR FROM memory_date) as hour, count(*) as count')
            ->groupBy('hour')
            ->orderBy('hour')
            ->get()
            ->map(function($item) {
                return [
                    'hour' => (int)$item->hour,
                    'count' => (int)$item->count,
                    'label' => $item->hour . ':00'
                ];
            })->toArray();

        // Real Trend Data (Last 30 days)
        $trends = Memory::where('user_id', $user->id)
            ->where('memory_date', '>=', now()->subDays(30))
            ->selectRaw('DATE(memory_date) as date, count(*) as count, AVG(sentiment_score) as avg_sentiment')
            ->groupBy('date')
            ->orderBy('date')
            ->get()
            ->map(function($item) {
                return [
                    'date' => $item->date,
                    'count' => (int)$item->count,
                    'sentiment' => (float)$item->avg_sentiment
                ];
            })->toArray();

        return Inertia::render('Palace/Insights', [
            'insights' => $insights,
            'trends' => $trends,
            'categories' => $categories ?: [
                ['name' => 'Work', 'count' => 0, 'percentage' => 0],
                ['name' => 'Personal', 'count' => 0, 'percentage' => 0]
            ],
            'patterns' => $patterns,
            'memories' => Memory::where('user_id', $user->id)
                ->where('is_processed', true)
                ->limit(50)
                ->get()
        ]);
    }

    /**
     * Show individual memory
     */
    public function showMemory(Memory $memory)
    {
        if ($memory->user_id !== auth()->id()) {
            abort(403);
        }
        
        $memory->load(['palaceRoom']);
        
        return Inertia::render('Memories/Show', [
            'memory' => $memory
        ]);
    }

    /**
     * Clear palace data cache
     */
    public function clearCache(Request $request)
    {
        $user = Auth::user();
        Cache::forget("palace_data_{$user->id}");
        
        return response()->json(['message' => 'Cache cleared successfully']);
    }
}
