import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Show({ memory }) {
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
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="font-bold text-2xl text-white tracking-tight flex items-center gap-3">
                            <svg className="w-8 h-8 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                            Archive Detail
                        </h2>
                        <p className="text-[#D4AF37]/60 text-xs font-bold uppercase tracking-[0.2em] mt-1 pl-11">Memory Resonator Analysis</p>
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
            <Head title={`Memory: ${memory.title}`} />

            <div className="py-8 px-4 sm:px-6 lg:px-8 min-h-screen">
                <div className="mx-auto max-w-4xl">
                    <div className="card shadow-2xl overflow-hidden border-white/5 bg-white/5">
                        {/* Header Section */}
                        <div className="bg-[#0f172a]/60 backdrop-blur-xl px-10 py-10 border-b border-white/5">
                            <h1 className="text-4xl font-bold text-white mb-6 tracking-tight">
                                {memory.title}
                            </h1>
                            <div className="flex flex-wrap items-center gap-4 mb-6">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${getSentimentColor(memory.sentiment)}`}>
                                    {memory.sentiment}
                                </span>
                                <span className="flex items-center gap-2 px-2 py-0.5 bg-[#1E3A8A]/30 text-blue-300 border border-blue-500/30 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    {memory.type}
                                </span>
                                {memory.memory_date && (
                                    <span className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                                        <svg className="w-3.5 h-3.5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        {formatDate(memory.memory_date)}
                                    </span>
                                )}
                            </div>
                            {memory.palace_room && (
                                <div className="flex items-center gap-2 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                                    <svg className="w-3.5 h-3.5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                    </svg>
                                    Located in: <span className="text-[#D4AF37] font-bold">{memory.palace_room.name}</span>
                                </div>
                            )}
                        </div>

                        {/* Content Section */}
                        <div className="p-8">
                            <div className="space-y-8">
                                {memory.description && (
                                    <div>
                                        <h3 className="text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                            </svg>
                                            Description
                                        </h3>
                                        <p className="text-white/80 leading-relaxed bg-[#0f172a]/40 p-6 rounded-2xl border border-white/5 font-light italic">{memory.description}</p>
                                    </div>
                                )}

                                {memory.content && (
                                    <div>
                                        <h3 className="text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                            {memory.type === 'email' ? 'Signal Content' : 'Raw Transcription'}
                                        </h3>
                                        <div className="bg-[#0f172a]/60 border border-white/5 p-8 rounded-2xl max-h-96 overflow-y-auto">
                                            <div className="text-slate-300 leading-relaxed font-light">
                                                {memory.content.split('\n').map((line, index) => (
                                                    <p key={index} className="mb-2 last:mb-0">
                                                        {line.trim() || '\u00A0'}
                                                    </p>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Tags */}
                                {memory.tags && memory.tags.length > 0 && (
                                    <div>
                                        <h3 className="text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                            </svg>
                                            Resonance Tags
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {memory.tags.map((tag, index) => (
                                                <span
                                                    key={index}
                                                    className="px-2 py-1 bg-white/5 border border-white/10 text-slate-400 rounded-md text-[10px] font-bold uppercase tracking-wider"
                                                >
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* People */}
                                {memory.people && memory.people.length > 0 && (
                                    <div>
                                        <h3 className="text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                            </svg>
                                            Linked Presences
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {memory.people.map((person, index) => (
                                                <span
                                                    key={index}
                                                    className="px-2 py-1 bg-[#4C1D95]/20 border border-blue-500/30 text-blue-300 rounded-md text-[10px] font-bold uppercase tracking-wider"
                                                >
                                                    {person}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Location */}
                                {memory.location && (
                                    <div>
                                        <h3 className="text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            Origin Point
                                        </h3>
                                        <p className="text-slate-300 bg-[#0f172a]/40 p-6 rounded-2xl border border-white/5 font-light">{memory.location}</p>
                                    </div>
                                )}

                                {/* Sentiment Analysis */}
                                {(memory.sentiment_score !== undefined && memory.sentiment_score !== null && typeof memory.sentiment_score === 'number') && (
                                    <div>
                                        <h3 className="text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                            </svg>
                                            Emotional Resonance Frequency
                                        </h3>
                                        <div className="bg-[#0f172a]/40 p-8 rounded-2xl border border-white/5">
                                            <div className="flex items-center space-x-6">
                                                <div className="flex-1 bg-white/5 rounded-full h-2">
                                                    <div 
                                                        className={`h-2 rounded-full shadow-[0_0_10px_rgba(212,175,55,0.4)] transition-all duration-1000 ${
                                                            memory.sentiment_score > 0.5 ? 'bg-green-400' : 
                                                            memory.sentiment_score < 0.5 ? 'bg-red-400' : 'bg-[#D4AF37]'
                                                        }`}
                                                        style={{ 
                                                            width: `${Math.abs(typeof memory.sentiment_score === 'number' ? memory.sentiment_score : 0) * 100}%` 
                                                        }}
                                                    ></div>
                                                </div>
                                                <span className="text-white font-bold text-2xl tracking-tighter">
                                                    {typeof memory.sentiment_score === 'number' ? memory.sentiment_score.toFixed(2) : '0.00'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* External Link */}
                                {memory.external_url && (
                                    <div>
                                        <h3 className="text-xs font-bold text-[#D4AF37] uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.826a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                            </svg>
                                            External Source Link
                                        </h3>
                                        <a 
                                            href={memory.external_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-400 hover:text-white transition-colors bg-blue-500/10 p-6 rounded-2xl border border-blue-500/20 block font-bold uppercase tracking-widest text-[10px]"
                                        >
                                            Access Original Signal Channel →
                                        </a>
                                    </div>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="mt-12 pt-8 border-t border-white/5 flex justify-between items-center">
                                <Link
                                    href={route('palace.index')}
                                    className="btn-secondary px-8 py-3 text-[10px] font-bold uppercase tracking-widest"
                                >
                                    ← Back to Sanctuary
                                </Link>
                                
                                <div className="flex items-center space-x-4">
                                    {memory.is_favorite && (
                                        <span className="flex items-center gap-2 px-3 py-1 bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 rounded-full text-[10px] font-bold uppercase tracking-widest">
                                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                            Resonance Favorited
                                        </span>
                                    )}
                                    <span className="px-3 py-1 bg-white/5 text-slate-500 border border-white/10 rounded-full text-[10px] font-bold tracking-widest">
                                        SIG_ID: {memory.id}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}