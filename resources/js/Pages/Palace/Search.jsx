import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import axios from 'axios';

const MemoryTypeIcon = ({ type }) => {
    switch (type?.toLowerCase()) {
        case 'email':
            return (
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            );
        case 'photo':
        case 'image':
            return (
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            );
        case 'music':
        case 'spotify':
            return (
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
            );
        case 'event':
        case 'calendar':
            return (
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            );
        case 'call':
            return (
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
            );
        default:
            return (
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            );
    }
};

export default function Search({ auth, query: initialQuery = '', filters: initialFilters = {}, rooms = [] }) {
    const [query, setQuery] = useState(initialQuery);
    const [filters, setFilters] = useState(initialFilters);
    const [memories, setMemories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [pagination, setPagination] = useState({});

    useEffect(() => {
        if (initialQuery || Object.keys(initialFilters).length > 0) {
            performSearch();
        }
    }, []);

    const performSearch = async (page = 1) => {
        setLoading(true);
        try {
            const params = { page };
            if (query) params.search = query;
            if (filters.type) params.type = filters.type;
            if (filters.sentiment) params.sentiment = filters.sentiment;
            if (filters.room_id) params.room_id = filters.room_id;
            if (filters.date_from) params.date_from = filters.date_from;
            if (filters.date_to) params.date_to = filters.date_to;
            
            const response = await axios.get('/api/v1/memories', { params });
            
            const memories = response.data.data || response.data || [];
            setMemories(memories);
            setPagination({
                current_page: 1,
                last_page: 1,
                total: memories.length
            });
        } catch (error) {
            console.error('Search failed:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        performSearch();
    };

    const clearFilters = () => {
        setQuery('');
        setFilters({});
        setMemories([]);
    };

    const getSentimentColor = (sentiment) => {
        switch (sentiment) {
            case 'positive': return 'text-green-400 bg-green-500/10 border border-green-500/20';
            case 'negative': return 'text-red-400 bg-red-500/10 border border-red-500/20';
            default: return 'text-slate-400 bg-white/5 border border-white/10';
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-white leading-tight">Search Memories</h2>}
        >
            <Head title="Search Memories" />

            <div className="py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Search Form */}
                    <div className="card p-6 mb-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Main Search */}
                            <div>
                                <label className="block text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] mb-3">
                                    Search Query
                                </label>
                                <input
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search memories, content, titles..."
                                    className="input"
                                />
                            </div>

                            {/* Filters */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                <div>
                                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                                        Memory Type
                                    </label>
                                    <select
                                        value={filters.type || ''}
                                        onChange={(e) => setFilters({...filters, type: e.target.value})}
                                        className="input"
                                    >
                                        <option value="">All Types</option>
                                        <option value="email">Email</option>
                                        <option value="photo">Photo</option>
                                        <option value="document">Document</option>
                                        <option value="call">Call</option>
                                        <option value="event">Event</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                                        Sentiment
                                    </label>
                                    <select
                                        value={filters.sentiment || ''}
                                        onChange={(e) => setFilters({...filters, sentiment: e.target.value})}
                                        className="input"
                                    >
                                        <option value="">All Sentiments</option>
                                        <option value="positive">Positive</option>
                                        <option value="neutral">Neutral</option>
                                        <option value="negative">Negative</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                                        Room
                                    </label>
                                    <select
                                        value={filters.room_id || ''}
                                        onChange={(e) => setFilters({...filters, room_id: e.target.value})}
                                        className="input"
                                    >
                                        <option value="">All Rooms</option>
                                        {rooms.map(room => (
                                            <option key={room.id} value={room.id}>
                                                {room.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                                        Date From
                                    </label>
                                    <input
                                        type="date"
                                        value={filters.date_from || ''}
                                        onChange={(e) => setFilters({...filters, date_from: e.target.value})}
                                        className="input"
                                    />
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex justify-between items-center pt-4">
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="text-slate-400 hover:text-white transition-colors"
                                >
                                    Clear Filters
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="btn-primary"
                                >
                                    {loading ? 'Searching...' : 'Search Sanctuary'}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Results */}
                    {memories.length > 0 && (
                        <div className="card">
                            <div className="p-6 border-b border-white/5">
                                <h3 className="text-lg font-semibold text-white">
                                    Archive Matches ({pagination.total || 0} discovered)
                                </h3>
                            </div>
                            
                            <div className="divide-y divide-white/5">
                                {memories.map((memory) => (
                                    <div key={memory.id} className="p-6 hover:bg-white/5 transition-colors">
                                        <div className="flex justify-between items-start">
                                            <div className="flex-1">
                                                <h4 className="text-lg font-medium text-white mb-2">
                                                    {memory.title}
                                                </h4>
                                                <p className="text-slate-400 mb-3 font-light leading-relaxed">
                                                    {memory.description || memory.content?.substring(0, 200) + '...'}
                                                </p>
                                                
                                                <div className="flex items-center space-x-3 mb-2">
                                                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getSentimentColor(memory.sentiment)}`}>
                                                        {memory.sentiment}
                                                    </span>
                                                    <span className="flex items-center gap-1.5 px-2 py-0.5 bg-[#1E3A8A]/30 text-blue-300 border border-blue-500/30 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                                        <MemoryTypeIcon type={memory.type} />
                                                        {memory.type}
                                                    </span>
                                                    {(memory.palace_room || memory.room) && (
                                                        <span className="px-2 py-0.5 bg-[#D4AF37]/10 text-gold-300 border border-[#D4AF37]/30 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                                            {memory.palace_room?.name || memory.room?.name}
                                                        </span>
                                                    )}
                                                </div>

                                                {memory.tags && memory.tags.length > 0 && (
                                                    <div className="flex flex-wrap gap-1 mb-2">
                                                        {memory.tags.slice(0, 5).map((tag, index) => (
                                                            <span
                                                                key={index}
                                                                className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs"
                                                            >
                                                                {tag}
                                                            </span>
                                                        ))}
                                                        {memory.tags.length > 5 && (
                                                            <span className="text-xs text-gray-500">
                                                                +{memory.tags.length - 5} more
                                                            </span>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                            
                                            <div className="text-right">
                                                <div className="text-sm text-gray-500 mb-2">
                                                    {formatDate(memory.memory_date)}
                                                </div>
                                                {memory.sentiment_score !== undefined && memory.sentiment_score !== null && (
                                                    <div className="text-xs text-gray-400">
                                                        Score: {Number(memory.sentiment_score).toFixed(2)}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            {pagination.last_page > 1 && (
                                <div className="p-6 border-t">
                                    <div className="flex justify-between items-center">
                                        <button
                                            onClick={() => performSearch(pagination.current_page - 1)}
                                            disabled={pagination.current_page <= 1}
                                            className="px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50"
                                        >
                                            Previous
                                        </button>
                                        <span className="text-sm text-gray-600">
                                            Page {pagination.current_page} of {pagination.last_page}
                                        </span>
                                        <button
                                            onClick={() => performSearch(pagination.current_page + 1)}
                                            disabled={pagination.current_page >= pagination.last_page}
                                            className="px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50"
                                        >
                                            Next
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* No Results */}
                    {!loading && memories.length === 0 && (query || Object.keys(filters).length > 0) && (
                        <div className="card p-20 text-center">
                            <div className="text-slate-500 mb-4">
                                <svg className="w-16 h-16 mx-auto mb-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                <p className="text-xl font-light tracking-widest text-slate-400">ARCHIVE SECTOR EMPTY</p>
                                <p className="text-sm mt-2 text-slate-500">No memory signals found matching your current parameters.</p>
                            </div>
                            <button
                                onClick={clearFilters}
                                className="text-[#D4AF37] hover:text-white transition-colors font-bold uppercase tracking-[0.2em] text-[10px] mt-6"
                            >
                                Reset Signal Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}