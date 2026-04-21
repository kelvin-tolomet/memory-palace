import React from 'react';

const Dashboard = ({ stats, onNavigate, onIntegrate }) => {
    const isIntegrating = stats.isIntegrating || false;
    const unprocessedCount = stats.unprocessedCount || 0;

    const StatCard = ({ title, value, subtitle, color = 'blue', onClick }) => (
        <div 
            className={`card p-6 cursor-pointer ${onClick ? 'hover:bg-white/5' : ''}`}
            onClick={onClick}
        >
            <div className="flex items-center">
                <div className="flex-1">
                    <p className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest mb-1">{title}</p>
                    <p className={`text-3xl font-bold text-white`}>{value}</p>
                    {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
                </div>
            </div>
        </div>
    );

    const SentimentChart = ({ breakdown }) => {
        const total = breakdown.positive + breakdown.neutral + breakdown.negative;
        if (total === 0) return <div className="text-slate-500 italic">No data discovered</div>;

        const positivePercent = (breakdown.positive / total) * 100;
        const neutralPercent = (breakdown.neutral / total) * 100;
        const negativePercent = (breakdown.negative / total) * 100;

        return (
            <div className="space-y-4">
                <div>
                    <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Positive Resonance</span>
                        <span className="text-xs font-bold text-green-400">{breakdown.positive}</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden border border-white/5">
                        <div className="bg-green-500 h-full rounded-full shadow-[0_0_10px_rgba(34,197,94,0.3)]" style={{ width: `${positivePercent}%` }}></div>
                    </div>
                </div>

                <div>
                    <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Neutral Equilibrium</span>
                        <span className="text-xs font-bold text-slate-300">{breakdown.neutral}</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden border border-white/5">
                        <div className="bg-slate-500 h-full rounded-full" style={{ width: `${neutralPercent}%` }}></div>
                    </div>
                </div>

                <div>
                    <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Negative Dissonance</span>
                        <span className="text-xs font-bold text-red-400">{breakdown.negative}</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden border border-white/5">
                        <div className="bg-red-500 h-full rounded-full shadow-[0_0_10px_rgba(239,68,68,0.3)]" style={{ width: `${negativePercent}%` }}></div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-6">
            {/* Main Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Memories"
                    value={stats.totalMemories || 0}
                    subtitle="Across all rooms"
                    color="blue"
                    onClick={() => onNavigate?.('memories')}
                />
                <StatCard
                    title="Palace Rooms"
                    value={stats.totalRooms || 0}
                    subtitle="Active rooms"
                    color="blue"
                    onClick={() => onNavigate?.('palace')}
                />
                <StatCard
                    title="Recent Memories"
                    value={stats.recentCount || 0}
                    subtitle="Last 7 days"
                    color="green"
                />
                <StatCard
                    title="API Connections"
                    value={stats.apiConnections || 0}
                    subtitle="Active connections"
                    color="orange"
                    onClick={() => onNavigate?.('settings')}
                />
            </div>

            {/* Detailed Analytics */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Processing Status */}
                <div className="card p-6 relative overflow-hidden">
                    {unprocessedCount > 0 && (
                        <div className="absolute top-0 right-0 px-3 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-widest border-l border-b border-blue-500/20">
                            Aetheric Backlog: {unprocessedCount}
                        </div>
                    )}
                    <h3 className="text-sm font-bold text-white uppercase tracking-[0.2em] mb-6 flex items-center">
                        <span className={`w-2 h-2 ${unprocessedCount > 0 ? 'bg-blue-400 animate-pulse' : 'bg-blue-600'} rounded-full mr-3`}></span>
                        Processing Status
                    </h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-400 font-medium">Archived Memories</span>
                            <span className="text-white font-bold">{stats.processedCount || 0}</span>
                        </div>
                        <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden border border-white/5 p-0.5">
                            <div 
                                className="bg-gradient-to-r from-[#1E3A8A] to-blue-400 h-full rounded-full transition-all duration-1000" 
                                style={{ 
                                    width: `${stats.totalMemories > 0 ? (stats.processedCount / stats.totalMemories) * 100 : 0}%` 
                                }}
                            ></div>
                        </div>
                        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest text-right">
                            {stats.totalMemories > 0 ? 
                                `${Math.round((stats.processedCount / stats.totalMemories) * 100)}% integration complete` : 
                                'Awaiting Signals'
                            }
                        </div>
                    </div>
                </div>

                {/* Sentiment Analysis */}
                <div className="card p-6">
                    <h3 className="text-sm font-bold text-white uppercase tracking-[0.2em] mb-6 flex items-center">
                        <span className="w-2 h-2 bg-[#D4AF37] rounded-full mr-3 anim-pulse-gold"></span>
                        Sentiment Overview
                    </h3>
                    <SentimentChart breakdown={stats.sentimentBreakdown || { positive: 0, neutral: 0, negative: 0 }} />
                </div>
            </div>

            {/* Quick Actions */}
            <div className="card p-6">
                <h3 className="text-sm font-bold text-white uppercase tracking-[0.2em] mb-6">Master Controls</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <button 
                        onClick={() => onNavigate?.('palace')}
                        className="btn-primary py-4 flex flex-col items-center justify-center space-y-2 group"
                    >
                        <svg className="w-8 h-8 text-black group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        <span className="text-[10px] font-bold uppercase tracking-widest">Enter Sanctuary</span>
                    </button>
                    
                    <button 
                        onClick={() => onNavigate?.('search')}
                        className="btn-secondary py-4 flex flex-col items-center justify-center space-y-2 group"
                    >
                        <svg className="w-8 h-8 text-[#D4AF37] group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <span className="text-[10px] font-bold uppercase tracking-widest">Query Archive</span>
                    </button>
                    
                    <button 
                        onClick={() => onNavigate?.('insights')}
                        className="btn-secondary py-4 flex flex-col items-center justify-center space-y-2 group"
                    >
                        <svg className="w-8 h-8 text-[#D4AF37] group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <span className="text-[10px] font-bold uppercase tracking-widest">View Insights</span>
                    </button>

                    <button 
                        onClick={onIntegrate}
                        disabled={unprocessedCount === 0 || isIntegrating}
                        className={`py-4 rounded-xl border flex flex-col items-center justify-center space-y-2 transition-all group ${
                            unprocessedCount > 0 
                                ? 'bg-blue-500/10 border-blue-500/50 hover:bg-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]' 
                                : 'bg-white/5 border-white/5 text-slate-600 cursor-not-allowed opacity-50'
                        }`}
                    >
                        <svg className={`w-8 h-8 ${unprocessedCount > 0 ? 'text-blue-400 group-hover:rotate-180 transition-transform duration-700' : 'text-slate-600'} ${isIntegrating ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        <span className="text-[10px] font-bold uppercase tracking-widest">
                            {isIntegrating ? 'Integrating...' : 'Initialize Integration'}
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;