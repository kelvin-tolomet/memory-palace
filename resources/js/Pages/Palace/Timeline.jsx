import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import axios from 'axios';

export default function Timeline({ auth }) {
    const [memories, setMemories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [timeRange, setTimeRange] = useState('month'); // week, month, year, all
    const [groupBy, setGroupBy] = useState('day'); // day, week, month

    useEffect(() => {
        loadTimelineData();
    }, [timeRange]);

    const loadTimelineData = async () => {
        setLoading(true);
        try {
            const response = await axios.get('/api/v1/memories', {
                params: {
                    timeline: true,
                    range: timeRange,
                    group_by: groupBy,
                    per_page: 100
                }
            });
            
            const groupedMemories = groupMemoriesByDate(response.data.data || []);
            setMemories(groupedMemories);
        } catch (error) {
            console.error('Failed to load timeline data:', error);
        } finally {
            setLoading(false);
        }
    };

    const groupMemoriesByDate = (memoriesArray) => {
        const grouped = {};
        
        memoriesArray.forEach(memory => {
            const date = new Date(memory.memory_date);
            let key;
            
            switch (groupBy) {
                case 'day':
                    key = date.toISOString().split('T')[0];
                    break;
                case 'week':
                    const weekStart = new Date(date);
                    weekStart.setDate(date.getDate() - date.getDay());
                    key = weekStart.toISOString().split('T')[0];
                    break;
                case 'month':
                    key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
                    break;
                default:
                    key = date.toISOString().split('T')[0];
            }
            
            if (!grouped[key]) {
                grouped[key] = [];
            }
            grouped[key].push(memory);
        });

        return Object.entries(grouped)
            .sort(([a], [b]) => new Date(b) - new Date(a))
            .map(([date, memories]) => ({ date, memories }));
    };

    const formatDateGroup = (dateString) => {
        const date = new Date(dateString);
        
        switch (groupBy) {
            case 'day':
                return date.toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric' 
                });
            case 'week':
                const weekEnd = new Date(date);
                weekEnd.setDate(date.getDate() + 6);
                return `Cycle: ${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${weekEnd.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
            case 'month':
                return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
            default:
                return dateString;
        }
    };

    const getSentimentColor = (sentiment) => {
        switch (sentiment) {
            case 'positive': return 'text-green-400 bg-green-500/10 border border-green-500/20';
            case 'negative': return 'text-red-400 bg-red-500/10 border border-red-500/20';
            default: return 'text-slate-400 bg-white/5 border border-white/10';
        }
    };

    const getTypeIcon = (type) => {
        switch (type?.toLowerCase()) {
            case 'email':
                return (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                );
            case 'photo':
            case 'image':
                return (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                );
            case 'music':
            case 'spotify':
                return (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                    </svg>
                );
            case 'calendar':
            case 'event':
                return (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                );
            case 'location':
                return (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                );
            default:
                return (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                );
        }
    };

    const MemoryCard = ({ memory }) => (
        <div className="card p-5 border-white/5 bg-white/5 hover:bg-white/10 transition-all cursor-pointer group">
            <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center border border-[#D4AF37]/30 text-[#D4AF37] group-hover:scale-110 transition-transform">
                    {getTypeIcon(memory.type)}
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                        <h4 className="text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors truncate">
                            {memory.title}
                        </h4>
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                            {new Date(memory.memory_date).toLocaleTimeString('en-US', { 
                                hour: '2-digit', 
                                minute: '2-digit' 
                            })}
                        </span>
                    </div>
                    
                    <p className="text-sm text-slate-400 mb-3 line-clamp-2 leading-relaxed font-light italic">
                        {memory.description || memory.content?.substring(0, 100) + '...'}
                    </p>
                    
                    <div className="flex items-center space-x-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getSentimentColor(memory.sentiment)}`}>
                            {memory.sentiment}
                        </span>
                        <span className="px-2 py-0.5 bg-[#1E3A8A]/30 text-blue-300 border border-blue-500/30 rounded-full text-[10px] font-bold uppercase tracking-wider">
                            {memory.type}
                        </span>
                        {memory.palace_room && (
                            <span className="px-2 py-0.5 bg-[#D4AF37]/10 text-gold-300 border border-[#D4AF37]/30 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                {memory.palace_room.name}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div>
                    <h2 className="font-bold text-2xl text-white tracking-tight flex items-center gap-3">
                        <svg className="w-8 h-8 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Temporal Resonance
                    </h2>
                    <p className="text-[#D4AF37]/60 text-xs font-bold uppercase tracking-[0.2em] mt-1 pl-11">Memory Signal Chronology</p>
                </div>
            }
        >
            <Head title="Memory Timeline" />

            <div className="py-6">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Controls */}
                    {/* Controls */}
                    <div className="card p-6 mb-8 border-white/5 bg-white/5 filter backdrop-blur-md">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                            <div className="grid grid-cols-2 gap-4 flex-1">
                                <div>
                                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                                        Time Range
                                    </label>
                                    <select
                                        value={timeRange}
                                        onChange={(e) => setTimeRange(e.target.value)}
                                        className="input !py-2 text-[10px] font-bold uppercase tracking-widest w-full"
                                    >
                                        <option value="week">Past Cycle</option>
                                        <option value="month">Lunar Phase</option>
                                        <option value="year">Solar Orbit</option>
                                        <option value="all">Infinite Stream</option>
                                    </select>
                                </div>
                                
                                <div>
                                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                                        Granularity
                                    </label>
                                    <select
                                        value={groupBy}
                                        onChange={(e) => setGroupBy(e.target.value)}
                                        className="input !py-2 text-[10px] font-bold uppercase tracking-widest w-full"
                                    >
                                        <option value="day">Diurnal</option>
                                        <option value="week">Cyclical</option>
                                        <option value="month">Epochal</option>
                                    </select>
                                </div>
                            </div>
                            
                            <button
                                onClick={loadTimelineData}
                                disabled={loading}
                                className="btn-primary px-8 py-3 text-[10px] font-bold uppercase tracking-widest min-w-[120px]"
                            >
                                {loading ? 'Syncing...' : 'Sync Stream'}
                            </button>
                        </div>
                    </div>

                    {/* Timeline */}
                    {loading ? (
                        <div className="flex items-center justify-center py-12">
                            <div className="text-gray-600">Loading timeline...</div>
                        </div>
                    ) : memories.length > 0 ? (
                        <div className="space-y-8">
                            {memories.map(({ date, memories: dayMemories }) => (
                                <div key={date} className="relative">
                                    {/* Date Header */}
                                    <div className="sticky top-0 z-10 bg-slate-950/80 backdrop-blur-md border-b border-white/5 px-6 py-4 mb-6 rounded-xl">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-3">
                                                <div className="w-2 h-8 bg-[#D4AF37] rounded-full"></div>
                                                {formatDateGroup(date)}
                                            </h3>
                                            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] bg-white/5 px-3 py-1 rounded-full border border-white/10">
                                                {dayMemories.length} Resonance{dayMemories.length === 1 ? '' : 's'}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Timeline Line */}
                                    <div className="relative pl-8">
                                        <div className="absolute left-10 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#D4AF37] via-blue-500/20 to-transparent"></div>
                                        
                                        {/* Memories */}
                                        <div className="space-y-6">
                                            {dayMemories.map((memory, index) => (
                                                <div key={memory.id} className="relative flex items-start">
                                                    {/* Timeline Dot */}
                                                    <div className="absolute left-[-2px] w-6 h-6 bg-[#0B1120] rounded-full border-2 border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.3)] z-10 transform -translate-x-full mt-5"></div>
                                                    
                                                    {/* Memory Content */}
                                                    <div className="flex-1">
                                                        <MemoryCard memory={memory} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="card p-16 border-white/5 bg-white/[0.02] text-center filter backdrop-blur-xl animate-in fade-in zoom-in duration-1000">
                            <div className="text-slate-500 mb-6">
                                <div className="w-16 h-16 mx-auto mb-6 bg-[#D4AF37]/10 rounded-2xl flex items-center justify-center border border-[#D4AF37]/30 text-[#D4AF37] animate-pulse">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-white tracking-tight mb-2">No Perceptual Resonance</h3>
                                <p className="text-sm text-slate-400 font-light italic leading-relaxed max-w-sm mx-auto">
                                    The temporal archive is currently void of signals. Adjust your search parameters or synchronize more memory shards.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}