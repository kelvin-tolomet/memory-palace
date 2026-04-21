<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Memory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

class AethericOracleController extends Controller
{
    /**
     * Handle a natural language query for the Aetheric Oracle.
     * 
     * This implements a "Semantic Search Hybrid" that simulates an AI consciousness
     * by retrieving relevant memories and synthesizing a narrative response.
     */
    public function query(Request $request)
    {
        $request->validate([
            'query' => 'required|string|max:500',
        ]);

        $user = Auth::user();
        $queryString = $request->input('query');
        
        // 1. Extract keywords for simple search
        $keywords = $this->extractKeywords($queryString);
        
        // 2. Search for relevant memories
        $memories = Memory::where('user_id', $user->id)
            ->where(function($q) use ($keywords) {
                foreach ($keywords as $keyword) {
                    $q->orWhere('title', 'like', "%{$keyword}%")
                      ->orWhere('content', 'like', "%{$keyword}%")
                      ->orWhere('description', 'like', "%{$keyword}%");
                }
            })
            ->latest('memory_date')
            ->limit(5)
            ->get();

        // 3. Synthesize the response
        $response = $this->synthesizeResponse($queryString, $memories);

        return response()->json([
            'answer' => $response['text'],
            'suggested_memories' => $memories->map(function($m) {
                return [
                    'id' => $m->id,
                    'title' => $m->title,
                    'type' => $m->type,
                    'sentiment' => $m->sentiment
                ];
            }),
            'thought_process' => $response['thought_process']
        ]);
    }

    /**
     * Extract meaningful keywords from the query.
     */
    private function extractKeywords($query)
    {
        // Remove common stop words
        $stopWords = ['a', 'an', 'the', 'is', 'are', 'was', 'were', 'to', 'from', 'in', 'at', 'on', 'my', 'your', 'tell', 'me', 'about', 'what', 'who', 'where', 'when', 'how', 'why', 'find'];
        
        $words = explode(' ', strtolower(preg_replace('/[^a-zA-Z0-9\s]/', '', $query)));
        $keywords = array_filter($words, function($word) use ($stopWords) {
            return strlen($word) > 2 && !in_array($word, $stopWords);
        });
        
        return array_values($keywords);
    }

    /**
     * Generate a professional, narrative-style response based on found memories.
     */
    private function synthesizeResponse($query, $memories)
    {
        if ($memories->isEmpty()) {
            return [
                'text' => "I have scanned the archival sectors, but no clear resonance matches your query. Perhaps you should try rephrasing or integrating more data sources into the sanctuary.",
                'thought_process' => "Sector scan complete. Zero match probability."
            ];
        }

        $count = $memories->count();
        $titles = $memories->pluck('title')->toArray();
        $primaryTheme = $memories->first()->type;
        $sentiment = $this->calculateAggregateSentiment($memories);

        $intro = "Accessing the Aetheric records... I found {$count} historical entry matches. ";
        
        if ($sentiment === 'positive') {
            $narrative = "The resonance is quite bright. Specifically, " . implode(', ', array_slice($titles, 0, 2)) . " seem highly relevant to your life at the moment.";
        } else if ($sentiment === 'negative') {
            $narrative = "I detect some significant weight in these records, particularly regarding " . $memories->first()->title . ".";
        } else {
            $narrative = "The records indicate a focused pattern around " . implode(' and ', array_slice($titles, 0, 2)) . ".";
        }

        $outro = " You can find these localized in your 3D Sanctuary for deeper inspection.";

        return [
            'text' => $intro . $narrative . $outro,
            'thought_process' => "Synthesized from {$count} active memory nodes. Predominant theme: {$primaryTheme}."
        ];
    }

    private function calculateAggregateSentiment($memories)
    {
        $scores = $memories->pluck('sentiment_score')->filter();
        if ($scores->isEmpty()) return 'neutral';
        
        $avg = $scores->average();
        if ($avg > 0.2) return 'positive';
        if ($avg < -0.2) return 'negative';
        return 'neutral';
    }
}
