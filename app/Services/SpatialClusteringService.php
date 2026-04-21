<?php

namespace App\Services;

use App\Models\Memory;
use App\Models\PalaceRoom;

class SpatialClusteringService
{
    /**
     * Calculate an intelligent 3D position for a memory object within a room.
     * 
     * Uses 'Semantic Clustering' to place related memories in proximity.
     */
    public function getClusteredPosition(Memory $memory, PalaceRoom $room)
    {
        // 1. Identify existing clusters in the room
        $existingMemories = Memory::where('palace_room_id', $room->id)
            ->where('id', '!=', $memory->id)
            ->whereHas('memoryObjects')
            ->with('memoryObjects')
            ->get();

        if ($existingMemories->isEmpty()) {
            // First object in room - place near center
            return [
                'x' => rand(-5, 5),
                'y' => rand(1, 3),
                'z' => rand(-5, 5)
            ];
        }

        // 2. Find the 'Semantic Anchor'
        // We look for memories with shared tags or people
        $anchor = $this->findSemanticAnchor($memory, $existingMemories);

        if ($anchor && $anchor->memoryObjects->first()) {
            $anchorPos = $anchor->memoryObjects->first()->position;
            
            // Place nearby with a larger offset (Distance: 8m to 14m)
            // This prevents the 'warehouse clutter' seen in the image
            $angle = deg2rad(rand(0, 360));
            $distance = rand(80, 140) / 10.0;
            
            return [
                'x' => $this->clamp($anchorPos['x'] + cos($angle) * $distance, -18, 18),
                'y' => $this->clamp($anchorPos['y'] + (rand(-20, 20) / 10.0), 1, 6),
                'z' => $this->clamp($anchorPos['z'] + sin($angle) * $distance, -18, 18)
            ];
        }

        // 3. No semantic match - place in a wider random sector
        return [
            'x' => rand(-22, 22),
            'y' => rand(1, 6),
            'z' => rand(-22, 22)
        ];
    }

    /**
     * Finds a memory that shares traits (tags, type, sentiment) with the subject.
     */
    private function findSemanticAnchor($subject, $candidates)
    {
        $bestMatch = null;
        $highestScore = 0;

        foreach ($candidates as $candidate) {
            $score = 0;
            
            // Share tags?
            if ($subject->tags && $candidate->tags) {
                $commonTags = array_intersect($subject->tags, $candidate->tags);
                $score += count($commonTags) * 2;
            }
            
            // Same type (email, photo, etc)?
            if ($subject->type === $candidate->type) {
                $score += 1;
            }
            
            // Same sender/person?
            if ($subject->people && $candidate->people) {
                $commonPeople = array_intersect($subject->people, $candidate->people);
                $score += count($commonPeople) * 3;
            }

            if ($score > $highestScore) {
                $highestScore = $score;
                $bestMatch = $candidate;
            }
        }

        return $highestScore > 0 ? $bestMatch : null;
    }

    private function clamp($val, $min, $max)
    {
        return max($min, min($max, $val));
    }
}
