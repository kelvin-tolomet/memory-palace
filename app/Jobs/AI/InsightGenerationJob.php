<?php

namespace App\Jobs\AI;

use App\Models\Memory;
use App\Models\User;
use App\Models\UserInsight;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Carbon\Carbon;

class InsightGenerationJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected User $user;

    /**
     * Create a new job instance.
     */
    public function __construct(User $user)
    {
        $this->user = $user;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        // 1. Fetch unprocessed memories for the user
        $memoriesToAnalyze = Memory::where('user_id', $this->user->id)
                                   ->where('is_processed', false)
                                   ->limit(20) // Limit for batch processing
                                   ->get();

        if ($memoriesToAnalyze->isEmpty()) {
            // If no unprocessed memories, try to generate insights from already processed ones
            $this->generateInsightsFromProcessedMemories();
            return;
        }

        // 2. Dispatch ContentAnalysisJob for each unprocessed memory
        foreach ($memoriesToAnalyze as $memory) {
            ContentAnalysisJob::dispatch($this->user->id, $memory->api_connection_id);
        }

        // 3. After dispatching, we can either wait for them to be processed
        //    or dispatch another job to run after a delay to check for processed memories.
        //    For simplicity, we'll assume they will be processed and then generate insights.
        //    In a real application, you might use a chain of jobs or a delayed job.
        
        // For now, we'll immediately try to generate insights from *all* processed memories
        // This might not include the ones just dispatched if the queue is slow.
        // A more robust solution would involve a delayed job or job chaining.
        $this->generateInsightsFromProcessedMemories();
    }

    private function generateInsightsFromProcessedMemories(): void
    {
        $processedMemories = Memory::where('user_id', $this->user->id)
                                   ->where('is_processed', true)
                                   ->orderBy('memory_date', 'desc')
                                   ->limit(20)
                                   ->get();

        if ($processedMemories->isEmpty()) {
            return; 
        }

        $sentimentSummary = ['positive' => 0, 'negative' => 0, 'neutral' => 0];
        $themes = [];
        $relatedIds = [];
        
        // Categorized memories for narrative
        $workMemories = [];
        $personalMemories = [];
        $creativeMemories = [];

        foreach ($processedMemories as $memory) {
            $sentimentSummary[$memory->sentiment ?: 'neutral']++;
            $relatedIds[] = $memory->id;
            
            // Extract themes from memory metadata
            $memoryThemes = $memory->categories ?? [];
            if ($memory->tags) $memoryThemes = array_merge($memoryThemes, $memory->tags);
            $themes = array_merge($themes, $memoryThemes);
            
            // Categorize for narrative
            if (in_array('work', $memoryThemes) || $memory->type === 'email') $workMemories[] = $memory->title;
            elseif (in_array('music', $memoryThemes) || in_array('social', $memoryThemes)) $creativeMemories[] = $memory->title;
            else $personalMemories[] = $memory->title;
        }

        $uniqueThemes = array_slice(array_unique(array_filter($themes)), 0, 5);
        $topSentiment = array_keys($sentimentSummary, max($sentimentSummary))[0];
        
        // BUILD NARRATIVE
        $title = "Weekly Memory Drift: " . ucfirst($topSentiment) . " Energy";
        $narrative = "### 🌟 The Atmosphere\n";
        $narrative .= "Your recent memories carry a **" . $topSentiment . "** tone. ";
        if ($topSentiment === 'positive') $narrative .= "There's a strong sense of momentum and clarity in your digital footprint.\n\n";
        else $narrative .= "Things have been neutral and steady. A good time for reflection.\n\n";

        if (!empty($workMemories)) {
            $narrative .= "### 🛠️ Professional Focus\n";
            $narrative .= "You've been active with **" . count($workMemories) . "** work-related touchpoints, including focus on: *" . implode(', ', array_slice($workMemories, 0, 2)) . "*.\n\n";
        }

        if (!empty($creativeMemories) || !empty($uniqueThemes)) {
            $narrative .= "### 🎨 Creative & Social Pulse\n";
            $narrative .= "Themes like **" . implode(', ', $uniqueThemes) . "** are emerging. ";
            if (!empty($creativeMemories)) $narrative .= "Your soundtrack and social events suggest a focus on *" . $creativeMemories[0] . "*.\n\n";
        }

        $narrative .= "---\n*This insight was distilled from " . $processedMemories->count() . " memory artifacts in your Palace.*";

        UserInsight::create([
            'user_id' => $this->user->id,
            'type' => 'ai_summary',
            'category' => 'narrative',
            'title' => $title,
            'description' => $narrative,
            'confidence_score' => (float) 0.85,
            'relevance_score' => (int) 90,
            'period_start' => $processedMemories->last()->memory_date,
            'period_end' => $processedMemories->first()->memory_date,
            'related_memories' => $relatedIds,
            'is_active' => true,
            'is_read' => false,
            'expires_at' => Carbon::now()->addDays(14),
        ]);
    }
}
