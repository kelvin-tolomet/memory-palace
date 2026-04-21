import React from 'react';

const MemoryModal = ({ memory, isOpen, onClose }) => {
    if (!isOpen || !memory) return null;

    const getSentimentColor = (sentiment) => {
        switch (sentiment) {
            case 'positive': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
            case 'negative': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
            default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'Undated';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getTypeIcon = (type) => {
        switch (type) {
            case 'email':
                return (
                    <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                );
            case 'photo':
                return (
                    <svg className="w-10 h-10 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                );
            case 'music':
                return (
                    <svg className="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                    </svg>
                );
            case 'event':
                return (
                    <svg className="w-10 h-10 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                );
            default:
                return (
                    <svg className="w-10 h-10 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                );
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop with extreme blur for premium feel */}
            <div 
                className="absolute inset-0 bg-slate-950/40 backdrop-blur-2xl transition-opacity animate-in fade-in duration-500" 
                onClick={onClose} 
            />
            
            {/* Modal Container */}
            <div className="relative w-full max-w-4xl bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-[0_0_80px_rgba(0,0,0,0.6)] overflow-hidden animate-in slide-in-from-bottom-8 duration-500">
                
                {/* Visual Header / Decorative Element */}
                {/* Modal Content - FIXED HEIGHT NO SCROLL */}
                <div className="h-[650px] p-10 flex flex-col">
                    
                    {/* Header */}
                    <div className="flex justify-between items-start mb-10">
                        <div className="flex-1">
                            <div className="flex items-center space-x-6 mb-4">
                                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 shadow-inner">
                                    {getTypeIcon(memory.type)}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-[#D4AF37] uppercase tracking-[0.4em] font-bold">Aetheric Trace</span>
                                    <span className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">{formatDate(memory.memory_date || memory.created_at)}</span>
                                </div>
                            </div>
                            <h2 className="text-4xl font-bold text-white tracking-tight leading-tight max-w-2xl bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                                {memory.title}
                            </h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-3 hover:bg-white/5 rounded-full text-white/40 hover:text-white transition-all text-3xl"
                        >
                            ×
                        </button>
                    </div>

                    {/* Tags & Meta Badges */}
                    <div className="flex flex-wrap items-center gap-3 mb-10">
                        <span className={`px-4 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest border ${getSentimentColor(memory.sentiment)}`}>
                            {memory.sentiment || 'NEUTRAL'}
                        </span>
                        <span className="px-4 py-1 bg-white/5 border border-white/10 text-white/60 rounded-full text-[11px] font-bold uppercase tracking-widest">
                            {memory.type || 'SIGNAL'}
                        </span>
                        {memory.location && (
                            <span className="px-4 py-1 bg-white/5 border border-white/10 text-white/60 rounded-full text-[11px] font-bold uppercase tracking-widest flex items-center">
                                <svg className="w-3 h-3 mr-2 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                {memory.location}
                            </span>
                        )}
                    </div>

                    {/* Main Content Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1 min-h-0">
                        
                        {/* Primary Content (2/3) */}
                        <div className="lg:col-span-2 space-y-10">
                            
                            {/* Photo Special Treatment */}
                            {memory.type === 'photo' && (memory.external_url || memory.metadata?.thumbnail_url) && (
                                <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black/20 h-48">
                                    <img 
                                        src={memory.external_url || memory.metadata?.thumbnail_url} 
                                        alt={memory.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            )}

                            {/* Email Special Treatment */}
                            {memory.type === 'email' && (
                                <div className="space-y-6">
                                    <div className="bg-white/5 border border-white/5 rounded-2xl p-6 space-y-3">
                                        <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                            <span className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Origin</span>
                                            <span className="text-sm text-white/70">{memory.metadata?.from || 'Unknown Sender'}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Subject</span>
                                            <span className="text-sm text-white/70 italic">{memory.title}</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Body Segment */}
                            <div className="space-y-4">
                                <h4 className="text-[10px] text-blue-400 uppercase tracking-[0.3em] font-bold">Full Extraction</h4>
                                <div className="text-slate-300 text-sm font-light leading-relaxed whitespace-pre-wrap selection:bg-blue-500/30 line-clamp-[8]">
                                    {memory.content || memory.description || "No further data extractable from this memory trace."}
                                </div>
                            </div>
                        </div>

                        {/* Side Intel (1/3) */}
                        <div className="space-y-10 border-l border-white/5 pl-8">
                            
                            {/* Entity Intelligence */}
                            {((memory.people && memory.people.length > 0) || (memory.tags && memory.tags.length > 0)) && (
                                <div className="space-y-6">
                                    {memory.people && memory.people.length > 0 && (
                                        <div>
                                            <h4 className="text-[10px] text-blue-400 uppercase tracking-[0.3em] font-bold mb-4">Linked Persons</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {memory.people.map((person, i) => (
                                                    <span key={i} className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-300 rounded-lg text-xs">
                                                        {person}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    
                                    {memory.tags && memory.tags.length > 0 && (
                                        <div>
                                            <h4 className="text-[10px] text-emerald-400 uppercase tracking-[0.3em] font-bold mb-4">Semantic Tags</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {memory.tags.map((tag, i) => (
                                                    <span key={i} className="px-3 py-1 bg-slate-800 border border-white/5 text-slate-400 rounded-lg text-xs">
                                                        #{tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Technical Forensics */}
                            <div className="space-y-4 bg-white/5 p-6 rounded-3xl border border-white/5">
                                <h4 className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-bold">Forensics</h4>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center text-[11px]">
                                        <span className="text-white/40 font-medium">Certainty Score</span>
                                        <span className="text-white/80 font-mono">{(memory.sentiment_score * 100 || 0).toFixed(0)}%</span>
                                    </div>
                                    <div className="flex justify-between items-center text-[11px]">
                                        <span className="text-white/40 font-medium">Trace ID</span>
                                        <span className="text-white/80 font-mono">{(memory.id || 'N/A').toString().slice(-8)}</span>
                                    </div>
                                    <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden mt-4">
                                        <div 
                                            className="h-full bg-blue-500" 
                                            style={{ width: `${Math.abs(memory.sentiment_score || 0.5) * 100}%` }} 
                                        />
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-6">
                        <button 
                            onClick={() => {
                                console.log('Inspecting memory:', memory);
                                if (memory.id) {
                                    window.open(`/memories/${memory.id}`, '_blank');
                                } else if (memory.memory_id) {
                                    window.open(`/memories/${memory.memory_id}`, '_blank');
                                } else {
                                    console.error('No ID found for memory:', memory);
                                    alert('Error: Could not locate the unique identifier for this memory trace.');
                                }
                            }}
                            className="group flex items-center space-x-4 text-[#D4AF37] hover:text-white transition-all"
                        >
                            <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Inspect Deep Record</span>
                            <span className="w-8 h-8 rounded-full border border-[#D4AF37]/30 flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-black transition-all">→</span>
                        </button>
                        
                        <button
                            onClick={onClose}
                            className="px-8 py-3 bg-gradient-to-r from-[#1E3A8A] to-[#D4AF37] text-white rounded-full text-[11px] font-bold uppercase tracking-widest hover:brightness-110 transition-all shadow-lg"
                        >
                            Secure Archive
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MemoryModal;