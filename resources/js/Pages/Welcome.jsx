import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth, canLogin, canRegister }) {
    return (
        <>
            <Head title="Welcome to Memory Palace" />
            <div className="palace-bg min-h-screen relative overflow-hidden">
                {/* Animated background elements - UPDATED to Gold/White */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="floating absolute top-1/4 left-1/4 w-3 h-3 bg-palace-gold/40 rounded-full shadow-[0_0_20px_#D4AF37]"></div>
                    <div className="floating absolute top-1/3 right-1/4 w-4 h-4 bg-amber-500/30 rounded-full"></div>
                    <div className="floating absolute bottom-1/4 left-1/3 w-2 h-2 bg-white/20 rounded-full"></div>
                    <div className="floating absolute bottom-1/3 right-1/3 w-3 h-3 bg-palace-gold/30 rounded-full shadow-[0_0_15px_#D4AF37]"></div>
                    <div className="floating absolute top-1/2 left-1/6 w-1 h-1 bg-white/60 rounded-full"></div>
                    <div className="floating absolute top-2/3 right-1/6 w-2 h-2 bg-amber-400/20 rounded-full"></div>
                    <div className="floating absolute top-3/4 left-2/3 w-2 h-2 bg-palace-gold/40 rounded-full shadow-[0_0_20px_#D4AF37]"></div>
                    <div className="floating absolute bottom-1/6 left-1/5 w-1.5 h-1.5 bg-white/30 rounded-full"></div>
                </div>

                {/* Header */}
                <header className="relative z-10 px-6 py-8">
                    <nav className="flex justify-between items-center max-w-7xl mx-auto">
                        <div className="flex items-center space-x-4">
                            <h1 className="text-2xl font-bold hero-text flex items-center gap-3">
                                <svg className="w-8 h-8 text-palace-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                                Memory Palace
                            </h1>
                        </div>
                        
                        {auth.user ? (
                            <Link
                                href={route('palace.index')}
                                className="palace-btn-primary"
                            >
                                Enter Your Palace
                            </Link>
                        ) : (
                            <div className="flex items-center space-x-4">
                                {canLogin && (
                                    <Link
                                        href={route('login')}
                                        className="palace-btn-secondary"
                                    >
                                        Log in
                                    </Link>
                                )}
                                {canRegister && (
                                    <Link
                                        href={route('register')}
                                        className="palace-btn-primary"
                                    >
                                        Get Started
                                    </Link>
                                )}
                            </div>
                        )}
                    </nav>
                </header>

                {/* Hero Section */}
                <main className="relative z-10 px-6 pt-20 pb-32">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-20">
                            <div className="mb-8 animate-pulse">
                                <svg className="w-32 h-32 mx-auto text-palace-gold drop-shadow-[0_0_30px_rgba(212,175,55,0.6)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>
                            <h1 className="text-6xl md:text-8xl font-bold hero-text mb-8 drop-shadow-lg">
                                Memory Palace
                            </h1>
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 max-w-5xl mx-auto border border-white/20">
                                <p className="text-2xl md:text-3xl text-white mb-6 font-medium flex items-center justify-center gap-3">
                                    <svg className="w-8 h-8 text-palace-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    The world's first <span className="text-palace-gold font-bold">FULLY AUTOMATED</span> memory palace
                                </p>
                                <p className="text-lg text-white/90 leading-relaxed">
                                    Transform your emails, photos, and events into an interactive 3D palace where memories are spatially organized and visually explored. <span className="text-palace-gold font-semibold">No manual setup required</span> - connect your APIs and watch your palace generate automatically!
                                </p>
                            </div>
                            
                            {!auth.user && (
                                <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
                                    <Link
                                        href={route('register')}
                                        className="palace-btn-primary text-xl px-10 py-5 transform hover:scale-105 transition-all duration-200 shadow-2xl flex items-center gap-3"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                        Build Your Palace Free
                                    </Link>
                                    <Link
                                        href={route('login')}
                                        className="palace-btn-secondary text-xl px-10 py-5 transform hover:scale-105 transition-all duration-200 flex items-center gap-3"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                                        </svg>
                                        Sign In
                                    </Link>
                                </div>
                            )}
                            
                            {auth.user && (
                                <div className="text-center">
                                    <Link
                                        href={route('palace.index')}
                                        className="palace-btn-primary text-xl px-12 py-6 transform hover:scale-105 transition-all duration-200 shadow-2xl flex items-center gap-4 mx-auto w-fit"
                                    >
                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                        Enter Your Palace
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Features Section */}
                        <div className="mb-20">
                            <div className="text-center mb-12">
                                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">✨ What Makes This Special</h2>
                                <p className="text-xl text-white/80 max-w-3xl mx-auto">
                                    Unlike traditional memory palace builders that require hours of manual setup, this system is <span className="text-palace-gold font-semibold">fully automated</span>
                                </p>
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {/* AI-Powered Processing */}
                                <div className="glass-card p-8 text-center hover:scale-105 transition-all duration-300 border-palace-gold/30">
                                    <div className="w-16 h-16 bg-palace-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                        <svg className="w-8 h-8 text-palace-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-4">Automatically Generates 3D Objects</h3>
                                    <p className="text-white/80 leading-relaxed font-light italic">
                                        • AI-powered room assignment based on content analysis<br/>
                                        • Dynamic visual styling using sentiment analysis<br/>
                                        • Real-time updates as new memories are collected
                                    </p>
                                </div>

                                {/* Multiple Data Sources */}
                                <div className="glass-card p-8 text-center hover:scale-105 transition-all duration-300 border-palace-gold/20">
                                    <div className="w-16 h-16 bg-palace-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                        <svg className="w-8 h-8 text-palace-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-4">Multi-API Integration</h3>
                                    <p className="text-white/80 leading-relaxed font-light italic">
                                        • Gmail, Calendar, Spotify, Photos<br/>
                                        • Automated workflows via MCP servers<br/>
                                        • Built for Kibabii University Archive
                                    </p>
                                </div>

                                {/* 3D Visualization */}
                                <div className="glass-card p-8 text-center hover:scale-105 transition-all duration-300 border-palace-gold/20">
                                    <div className="w-16 h-16 bg-palace-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                        <svg className="w-8 h-8 text-palace-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-4">Interactive 3D Navigation</h3>
                                    <p className="text-white/80 leading-relaxed font-light italic">
                                        • Orbital controls with zoom and hover effects<br/>
                                        • Three.js powered 3D engine<br/>
                                        • Spatially organized memory objects
                                    </p>
                                </div>

                                {/* Real-time Updates */}
                                <div className="glass-card p-8 text-center hover:scale-105 transition-all duration-300 border-palace-gold/20">
                                    <div className="w-16 h-16 bg-palace-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                        <svg className="w-8 h-8 text-palace-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-4">Zero Manual Setup</h3>
                                    <p className="text-white/80 leading-relaxed font-light italic">
                                        • Palace builds itself from your data<br/>
                                        • Instant results - working palace in seconds<br/>
                                        • No hours of manual configuration needed
                                    </p>
                                </div>

                                {/* Privacy First */}
                                <div className="glass-card p-8 text-center hover:scale-105 transition-all duration-300 border-palace-gold/20">
                                    <div className="w-16 h-16 bg-palace-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                        <svg className="w-8 h-8 text-palace-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-4">Smart Search & Analytics</h3>
                                    <p className="text-white/80 leading-relaxed font-light italic">
                                        • Full-text search across all memories<br/>
                                        • Advanced filters by type, sentiment, date<br/>
                                        • Memory statistics and trends
                                    </p>
                                </div>

                                {/* Insights & Patterns */}
                                <div className="glass-card p-8 text-center hover:scale-105 transition-all duration-300 border-palace-gold/20">
                                    <div className="w-16 h-16 bg-palace-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                        <svg className="w-8 h-8 text-palace-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12l4-4m-4 4l4 4" />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-4">MCP Server Integration</h3>
                                    <p className="text-white/80 leading-relaxed font-light italic">
                                        • Custom MCP server with 3 specialized tools<br/>
                                        • Automated data collection from APIs<br/>
                                        • Dynamic 3D object generation
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* CTA Section */}
                        {!auth.user && (
                            <div className="text-center glass-card p-12">
                                <h2 className="text-4xl font-bold text-white mb-6">
                                    Ready to build your Memory Palace?
                                </h2>
                                <p className="text-xl text-white/80 mb-8">
                                    Join thousands of users who have transformed their digital lives into immersive 3D experiences.
                                </p>
                                <div className="flex justify-center space-x-4">
                                    <Link
                                        href={route('register')}
                                        className="palace-btn-primary text-lg px-10 py-4"
                                    >
                                        Start Building Free
                                    </Link>
                                    <Link
                                        href={route('login')}
                                        className="palace-btn-secondary text-lg px-10 py-4"
                                    >
                                        Sign In
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>
                </main>

                {/* Footer */}
                <footer className="relative z-10 px-6 py-8 border-t border-white/10">
                    <div className="max-w-7xl mx-auto text-center">
                            Transform your memories into an immersive 3D experience • Built with ❤️ for Kibabii University Archive
                    </div>
                </footer>
            </div>
        </>
    );
}
