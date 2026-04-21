import React, { useState, useEffect, useMemo } from 'react'; // Added useMemo
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import axios from 'axios';

export default function Index({ auth }) {
    const [memories, setMemories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [view, setView] = useState('grid');
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadMemories();
    }, [filter]);

    const loadMemories = async () => {
        setLoading(true);
        try {
            const params = {};
            if (filter === 'favorites') params.is_favorite = true;
            if (filter === 'recent') params.recent = 7;
            if (searchTerm) params.q = searchTerm;
            
            const response = await axios.get('/api/v1/memories', { params });
            setMemories(response.data.data || []);
        } catch (error) {
            console.error('Failed to load memories:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = () => {
        loadMemories();
    };

    const getSentimentColor = (sentiment) => {
        switch (sentiment) {
            case 'positive': return 'text-green-400 bg-green-500/10 border-green-500/20 shadow-[0_0_10px_rgba(34,197,94,0.1)]';
            case 'negative': return 'text-red-400 bg-red-500/10 border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.1)]';
            default: return 'text-slate-400 bg-white/5 border-white/10';
        }
    };

    const getTypeIcon = (type) => {
        switch (type?.toLowerCase()) {
            case 'email':
                return (
                    <svg className="w-8 h-8 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                );
            case 'photo':
            case 'image':
                return (
                    <svg className="w-8 h-8 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                );
            case 'music':
            case 'spotify':
                return (
                    <svg className="w-8 h-8 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                    </svg>
                );
            case 'event':
            case 'calendar':
                return (
                    <svg className="w-8 h-8 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                );
            case 'location':
                return (
                    <svg className="w-8 h-8 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                );
            default:
                return (
                    <svg className="w-8 h-8 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                );
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const MemoryCard = React.memo(({ memory }) => ( // Wrapped in React.memo
        <Link href={`/memories/${memory.id}`}>
            <div className="card p-6 border-white/5 group">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-palace-gold/10 rounded-xl flex items-center justify-center border border-palace-gold/20">
                            {getTypeIcon(memory.type)}
                        </div>
                        <div>
                            <h3 className="font-bold text-white text-lg leading-tight line-clamp-2 group-hover:text-[#D4AF37] transition-colors">
                                {memory.title}
                            </h3>
                            <p className="text-[10px] uppercase tracking-widest text-[#D4AF37]/60 font-bold mt-1">
                                {formatDate(memory.memory_date)}
                            </p>
                        </div>
                    </div>
                    {memory.is_favorite && (
                        <span className="text-yellow-500 text-xl">⭐</span>
                    )}
                </div>
                
                <p className="text-slate-400 mb-4 line-clamp-3 leading-relaxed font-light italic">
                    {memory.description || memory.content?.substring(0, 120) + '...'}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getSentimentColor(memory.sentiment)}`}>
                            {memory.sentiment}
                        </span>
                        <span className="px-2 py-0.5 bg-[#1E3A8A]/30 text-blue-300 border border-blue-500/30 rounded-full text-[10px] font-bold uppercase tracking-wider">
                            {memory.type}
                        </span>
                    </div>
                </div>
                
                {memory.tags && memory.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {memory.tags.slice(0, 3).map((tag, index) => (
                            <span key={index} className="px-2 py-0.5 bg-white/5 border border-white/10 text-slate-400 rounded-md text-[10px] font-bold uppercase tracking-wider">
                                #{tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </Link>
    ));

    const memoizedFilteredMemories = useMemo(() => { // Memoized filteredMemories
        return memories.filter(memory => 
            searchTerm === '' || 
            memory.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            memory.content?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            memory.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
        );
    }, [memories, searchTerm]);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h2 className="font-bold text-2xl text-white tracking-tight flex items-center gap-3">
                            <svg className="w-8 h-8 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                            Memory Archive
                        </h2>
                        <p className="text-[#D4AF37]/60 text-xs font-bold uppercase tracking-[0.2em] mt-1 pl-11">Scribe's Collection Index</p>
                    </div>
                    <Link
                        href={route('palace.index')}
                        className="btn-secondary text-xs uppercase tracking-widest font-bold"
                    >
                        ← Return to Palace
                    </Link>
                </div>
            }
        >
            <Head title="Memories" />

            <div className="py-8 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Search and Filters */}
                    <div className="card p-6 mb-8 border-white/5">
                        <div className="flex flex-col lg:flex-row gap-6 items-center">
                            <div className="flex-1 relative w-full">
                                <input
                                    type="text"
                                    placeholder="Search archive signals..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                                    className="input pl-12"
                                />
                                <svg className="w-5 h-5 text-[#D4AF37] absolute left-4 top-3.5 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            
                            <div className="flex items-center space-x-4 w-full lg:w-auto">
                                <select
                                    value={filter}
                                    onChange={(e) => setFilter(e.target.value)}
                                    className="input !py-2 text-[10px] font-bold uppercase tracking-widest w-full lg:w-48 bg-white/5"
                                >
                                    <option value="all">Across All Rooms</option>
                                    <option value="recent">Recent Signals</option>
                                    <option value="favorites">Golden Resonance</option>
                                </select>
                                
                                <div className="flex rounded-xl border border-white/10 overflow-hidden bg-white/5">
                                    <button
                                        onClick={() => setView('grid')}
                                        className={`px-4 py-3 text-sm transition-all ${
                                            view === 'grid' 
                                                ? 'bg-[#D4AF37] text-black shadow-inner shadow-black/20' 
                                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                                        }`}
                                    >
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={() => setView('list')}
                                        className={`px-4 py-3 text-sm transition-all ${
                                            view === 'list' 
                                                ? 'bg-[#D4AF37] text-black shadow-inner shadow-black/20' 
                                                : 'text-slate-400 hover:text-white hover:bg-white/5'
                                        }`}
                                    >
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Results Summary */}
                    {!loading && (
                        <div className="mb-6">
                            <p className="text-gray-600">
                                Found <span className="font-semibold text-gray-900">{memoizedFilteredMemories.length}</span> memories
                                {searchTerm && ` matching "${searchTerm}"`}
                            </p>
                        </div>
                    )}

                    {/* Content */}
                    {loading ? (
                        <div className="flex items-center justify-center py-20">
                            <div className="text-center">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                                <div className="text-gray-600">Loading memories...</div>
                            </div>
                        </div>
                    ) : memoizedFilteredMemories.length > 0 ? (
                        <div className={`grid gap-6 ${
                            view === 'grid' 
                                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                                : 'grid-cols-1'
                        }`}>
                            {memoizedFilteredMemories.map((memory) => (
                                <MemoryCard key={memory.id} memory={memory} />
                            ))}
                        </div>
                    ) : (
                        <div className="card p-20 text-center border-white/5 bg-white/5">
                            <div className="text-slate-500 mb-6">
                                <svg className="w-20 h-20 mx-auto mb-6 text-slate-700 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                                </svg>
                                <h3 className="text-2xl font-light tracking-[0.3em] text-slate-400 uppercase mb-4">Archive Sector Silent</h3>
                                <p className="text-slate-500 max-w-sm mx-auto font-light leading-relaxed">
                                    {searchTerm 
                                        ? `No memory signals identified matching "${searchTerm}". Adjust your inquiry parameters.`
                                        : "Your sanctuary awaits its first collection. Connect signal sources to populate the archive."
                                    }
                                </p>
                            </div>
                            <div className="flex justify-center flex-col sm:flex-row gap-4">
                                {searchTerm && (
                                    <button 
                                        onClick={() => {setSearchTerm(''); loadMemories();}}
                                        className="btn-secondary px-8 py-3 text-[10px] font-bold uppercase tracking-widest"
                                    >
                                        Clear Search Signal
                                    </button>
                                )}
                                <Link
                                    href="/settings"
                                    className="btn-primary px-8 py-3 text-[10px] font-bold uppercase tracking-widest"
                                >
                                    Connect Signal Sources
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
