<?php

use App\Http\Controllers\API\MemoryController;
use App\Http\Controllers\API\ApiConnectionController;
use App\Http\Controllers\API\PalaceDataController;
use App\Http\Controllers\API\GmailSyncController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\AuthController;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Cache;

// API routes protect by sanctum (for external clients if any)
Route::middleware(['auth:sanctum'])->group(function () {
    // Keep internal API routes that might be used by external services or MCP
    Route::post('test-sync', [\App\Http\Controllers\API\TestController::class, 'testSync']);
});

// MCP Server endpoints (no auth required)
Route::get('users/{user}/connections', function($userId) {
    $connections = \App\Models\ApiConnection::where('user_id', $userId)
        ->where('is_active', true)
        ->get();
    return response()->json(['data' => $connections]);
});

// Post memories - used by external services/MCP
Route::post('memories', function(\Illuminate\Http\Request $request) {
    $validated = $request->validate([
        'title' => 'required|string',
        'content' => 'nullable|string',
        'type' => 'required|string',
        'user_id' => 'required|integer',
        'api_connection_id' => 'nullable|integer',
        'source_data' => 'nullable|array',
        'memory_date' => 'required|date',
        'sentiment' => 'nullable|string'
    ]);
    
    $memory = \App\Models\Memory::create($validated);
    return response()->json($memory, 201);
});

Route::post('connections/{connectionId}/refresh-token', function($connectionId) {
    $connection = \App\Models\ApiConnection::findOrFail($connectionId);
    $tokenService = new \App\Services\TokenRefreshService();
    try {
        $accessToken = $tokenService->ensureValidToken($connection);
        return response()->json(['access_token' => $accessToken]);
    } catch (\Exception $e) {
        return response()->json(['error' => $e->getMessage()], 400);
    }
});

// Post memory objects - used by external services/MCP
Route::post('memory-objects', function(\Illuminate\Http\Request $request) {
    $validated = $request->validate([
        'memory_id' => 'required|integer',
        'palace_room_id' => 'required|integer',
        'object_type' => 'required|string',
        'title' => 'required|string',
        'description' => 'nullable|string',
        'position' => 'required|array',
        'rotation' => 'nullable|array',
        'scale' => 'nullable|array',
        'color' => 'nullable|array',
        'importance_score' => 'nullable|numeric',
        'is_visible' => 'boolean',
        'is_interactive' => 'boolean'
    ]);
    
    $object = \App\Models\MemoryObject::create($validated);
    return response()->json($object, 201);
});

// Health check endpoint (no auth required)
Route::get('health', function () {
    return response()->json([
        'status' => 'healthy',
        'timestamp' => now()->toISOString(),
        'version' => '1.0.0',
        'services' => [
            'database' => \DB::connection()->getPdo() ? 'connected' : 'disconnected',
            'cache' => \Cache::store()->getStore() ? 'connected' : 'disconnected',
            'queue' => 'active',
        ]
    ]);
})->name('api.health');

// Test endpoint to verify API is working
Route::get('test', function () {
    $user = auth()->user();
    return response()->json([
        'message' => 'API is working',
        'authenticated' => $user ? true : false,
        'user' => $user ? $user->name : null,
        'timestamp' => now()->toISOString(),
    ]);
})->name('api.test');
