import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import KnowledgeGraph from '@/Components/Insights/KnowledgeGraph';

export default function Insights({ 
    auth, 
    insights: initialInsights = [], 
    trends: initialTrends = [], 
    categories: initialCategories = [], 
    patterns: initialPatterns = [],
    memories = []
}) {
    const [activeTab, setActiveTab] = useState('overview');

    const TrendChart = ({ trends }) => {
        if (!trends || trends.length === 0) {
            return <div className="text-gray-500 text-center py-8">No trend data available</div>;
        }

        const maxCount = Math.max(...trends.map(t => t.count));
        
        return (
            <div className="space-y-4">
                <h4 className="font-bold text-[#D4AF37] uppercase tracking-widest text-xs">Memory Creation Trends</h4>
                <div className="flex items-end space-x-2 h-40">
                    {trends.map((trend, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center">
                            <div 
                                className="bg-blue-500 w-full rounded-t"
                                style={{ 
                                    height: `${(trend.count / maxCount) * 120}px`,
                                    minHeight: trend.count > 0 ? '4px' : '0px'
                                }}
                                title={`${trend.date}: ${trend.count} memories`}
                            ></div>
                            <div className="text-xs text-gray-500 mt-1 transform -rotate-45 origin-left">
                                {new Date(trend.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const CategoryChart = ({ categories }) => {
        if (!categories || categories.length === 0) {
            return <div className="text-gray-500 text-center py-8">No category data available</div>;
        }

        return (
            <div className="space-y-4">
                <h4 className="font-bold text-[#D4AF37] uppercase tracking-widest text-xs">Top Memory Categories</h4>
                <div className="space-y-3">
                    {categories.map((category, index) => (
                        <div key={index} className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                                <span className="text-sm font-medium">{category.name}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <div className="w-24 bg-gray-200 rounded-full h-2">
                                    <div 
                                        className="bg-blue-500 h-2 rounded-full"
                                        style={{ width: `${category.percentage}%` }}
                                    ></div>
                                </div>
                                <span className="text-sm text-gray-600 w-12 text-right">
                                    {category.count}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const ActivityPattern = ({ patterns }) => {
        if (!patterns || patterns.length === 0) {
            return <div className="text-gray-500 text-center py-8">No activity pattern data available</div>;
        }

        const maxCount = Math.max(...patterns.map(p => p.count));

        return (
            <div className="space-y-4">
                <h4 className="font-bold text-[#D4AF37] uppercase tracking-widest text-xs">Daily Activity Patterns</h4>
                <div className="grid grid-cols-12 gap-1">
                    {Array.from({ length: 24 }, (_, hour) => {
                        const pattern = patterns.find(p => p.hour === hour) || { hour, count: 0 };
                        const intensity = maxCount > 0 ? (pattern.count / maxCount) : 0;
                        
                        return (
                            <div key={hour} className="text-center">
                                <div 
                                    className="w-full h-8 bg-blue-500 rounded mb-1"
                                    style={{ 
                                        opacity: intensity,
                                        minHeight: '4px'
                                    }}
                                    title={`${pattern.label || `${hour}:00`}: ${pattern.count} memories`}
                                ></div>
                                <div className="text-xs text-gray-500">
                                    {hour}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    const InsightCard = ({ insight }) => (
        <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-6 backdrop-blur-xl">
            <div className="flex items-start justify-between mb-4">
                <h3 className="font-bold text-white text-lg tracking-tight">{insight.title}</h3>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                    {new Date(insight.created_at).toLocaleDateString()}
                </span>
            </div>
            <p className="text-slate-300 mb-6 font-light leading-relaxed">{insight.description}</p>
            
            {insight.data && (
                <div className="bg-black/20 rounded-xl p-4 border border-white/5">
                    <pre className="text-xs text-blue-400/80 font-mono whitespace-pre-wrap">
                        {typeof insight.data === 'string' ? insight.data : JSON.stringify(insight.data, null, 2)}
                    </pre>
                </div>
            )}
            
            {insight.confidence_score && (
                <div className="mt-6 flex items-center">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mr-4">Confidence</span>
                    <div className="flex-1 bg-white/5 rounded-full h-1.5 overflow-hidden">
                        <div 
                            className="bg-gradient-to-r from-[#1E3A8A] to-[#D4AF37] h-full rounded-full"
                            style={{ width: `${insight.confidence_score * 100}%` }}
                        ></div>
                    </div>
                    <span className="text-[10px] text-white font-bold ml-4">
                        {Math.round(insight.confidence_score * 100)}%
                    </span>
                </div>
            )}
        </div>
    );

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Memory Insights</h2>}
        >
            <Head title="Memory Insights" />

            <div className="py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Tab Navigation */}
                    <div className="bg-slate-900/80 border border-white/5 rounded-2xl shadow-2xl mb-8 overflow-hidden backdrop-blur-2xl">
                        <div className="border-b border-white/5 flex flex-col md:flex-row justify-between items-center sm:pr-6">
                            <nav className="-mb-px flex space-x-8 px-6 overflow-x-auto scrollbar-hide">
                                {[
                                    { id: 'overview', name: 'Overview' },
                                    { id: 'trends', name: 'Trends' },
                                    { id: 'categories', name: 'Categories' },
                                    { id: 'patterns', name: 'Patterns' },
                                    { id: 'insights', name: 'AI Insights' },
                                    { id: 'graph', name: 'Semantic Graph' }
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                                            activeTab === tab.id
                                                ? 'border-[#D4AF37] text-[#D4AF37]'
                                                : 'border-transparent text-slate-500 hover:text-white hover:border-white/20'
                                        }`}
                                    >
                                        {tab.name}
                                    </button>
                                ))}
                            </nav>
                            
                            <button 
                                onClick={() => window.print()}
                                className="my-2 md:my-0 flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-xl text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                                </svg>
                                Official Report
                            </button>
                        </div>
                    </div>

                    {/* Print Only Report Template */}
                    <div className="hidden print:block fixed inset-0 bg-white z-[9999] p-10 text-black leading-relaxed">
                        <div className="border-b-4 border-black pb-8 mb-8 flex justify-between items-end">
                            <div>
                                <h1 className="text-4xl font-black uppercase tracking-tighter">Archival Summary</h1>
                                <p className="text-sm font-bold text-gray-600">Kibabii University Archive | Academic Submission</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-bold uppercase tracking-widest">Scholar: {auth.user.name}</p>
                                <p className="text-xs text-gray-500">Dated: {new Date().toLocaleDateString()}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-8 mb-12">
                            <div className="p-4 border-2 border-black">
                                <p className="text-[10px] font-bold uppercase mb-2">Total Records</p>
                                <p className="text-3xl font-black">{memories.length}</p>
                            </div>
                            <div className="p-4 border-2 border-black">
                                <p className="text-[10px] font-bold uppercase mb-2">Thematic Sectors</p>
                                <p className="text-3xl font-black">{initialCategories.length}</p>
                            </div>
                            <div className="p-4 border-2 border-black">
                                <p className="text-[10px] font-bold uppercase mb-2">AI Resonance</p>
                                <p className="text-3xl font-black">{initialInsights.length > 0 ? "High" : "Optimal"}</p>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <section>
                                <h2 className="text-xl font-bold uppercase border-b-2 border-black mb-4">Core Archive Insights</h2>
                                {initialInsights.map((insight, i) => (
                                    <div key={i} className="mb-4">
                                        <h3 className="font-bold text-sm underline">{insight.title}</h3>
                                        <p className="text-xs text-gray-700 mt-1">{insight.description}</p>
                                    </div>
                                ))}
                            </section>

                            <section>
                                <h2 className="text-xl font-bold uppercase border-b-2 border-black mb-4">Thematic Distribution</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    {initialCategories.map((cat, i) => (
                                        <div key={i} className="flex justify-between text-xs py-1 border-b border-gray-100">
                                            <span className="font-bold">{cat.name}</span>
                                            <span>{cat.count} records ({cat.percentage}%)</span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>

                        <div className="fixed bottom-10 left-10 right-10 flex justify-between items-center pt-8 border-t border-gray-300">
                            <p className="text-[8px] uppercase tracking-widest text-gray-400 font-mono">Archive Verifier: {Math.random().toString(36).substring(7).toUpperCase()}</p>
                            <p className="text-[8px] uppercase tracking-widest text-gray-400 font-mono">CONFIDENTIAL SCHOLAR DATA</p>
                        </div>
                    </div>

                    {/* Tab Content */}
                    <div className="space-y-6">
                        {activeTab === 'overview' && (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-8 backdrop-blur-xl">
                                    <TrendChart trends={initialTrends} />
                                </div>
                                <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-8 backdrop-blur-xl">
                                    <CategoryChart categories={initialCategories} />
                                </div>
                            </div>
                        )}

                        {activeTab === 'trends' && (
                            <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-8 backdrop-blur-xl">
                                <TrendChart trends={initialTrends} />
                                <div className="mt-10 pt-10 border-t border-white/5">
                                    <h4 className="font-bold text-[#D4AF37] uppercase tracking-widest text-xs mb-8">Trend Analysis</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                        <div className="text-center p-6 bg-black/20 rounded-2xl border border-white/5">
                                            <div className="text-3xl font-bold text-blue-400 mb-2">
                                                {initialTrends.reduce((sum, t) => sum + t.count, 0)}
                                            </div>
                                            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Total Memories</div>
                                        </div>
                                        <div className="text-center p-6 bg-black/20 rounded-2xl border border-white/5">
                                            <div className="text-3xl font-bold text-[#D4AF37] mb-2">
                                                {initialTrends.length > 0 ? 
                                                    Math.round(initialTrends.reduce((sum, t) => sum + t.count, 0) / initialTrends.length) : 0
                                                }
                                            </div>
                                            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Daily Average</div>
                                        </div>
                                        <div className="text-center p-6 bg-black/20 rounded-2xl border border-white/5">
                                            <div className="text-3xl font-bold text-emerald-400 mb-2">
                                                {initialTrends.length > 0 ? 
                                                    (initialTrends.reduce((sum, t) => sum + (t.sentiment || 0), 0) / initialTrends.length).toFixed(1) : '0.0'
                                                }
                                            </div>
                                            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Avg Sentiment</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'categories' && (
                            <div className="bg-white rounded-lg shadow p-6">
                                <CategoryChart categories={initialCategories} />
                            </div>
                        )}

                        {activeTab === 'patterns' && (
                            <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-8 backdrop-blur-xl">
                                <ActivityPattern patterns={initialPatterns} />
                            </div>
                        )}

                        {activeTab === 'insights' && (
                            <div className="space-y-6">
                                {initialInsights.length > 0 ? (
                                    initialInsights.map((insight) => (
                                        <InsightCard key={insight.id} insight={insight} />
                                    ))
                                ) : (
                                    <div className="bg-slate-900/50 border border-white/5 rounded-[2.5rem] p-20 text-center backdrop-blur-3xl">
                                        <div className="text-slate-500 mb-6 font-light">
                                            <svg className="w-16 h-16 mx-auto mb-8 text-white/10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                            </svg>
                                            <span className="text-xl text-white font-bold tracking-tight">No AI insights generated yet.</span>
                                        </div>
                                        <p className="text-slate-400 mb-10 max-w-md mx-auto leading-relaxed">
                                            AI insights will appear here as your memory palace grows and patterns are discovered within the archive.
                                        </p>
                                        <button className="px-8 py-3 bg-gradient-to-r from-[#1E3A8A] to-[#D4AF37] text-white rounded-full text-[11px] font-bold uppercase tracking-widest hover:brightness-110 transition-all shadow-lg">
                                            Generate Local Insights
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'graph' && (
                            <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-8 backdrop-blur-xl">
                                <KnowledgeGraph memories={memories} />
                                <div className="mt-8 p-6 bg-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-2xl">
                                    <div className="flex gap-4 items-center">
                                        <div className="w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center text-black">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h5 className="text-[#D4AF37] font-bold text-xs uppercase tracking-widest">About Semantic Resonance</h5>
                                            <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider leading-relaxed">
                                                The Aetheric Oracle maps memories based on shared entities, temporal proximity, and thematic resonance. 
                                                Lines represent 'Knowledge Bridges' between archival shards.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}