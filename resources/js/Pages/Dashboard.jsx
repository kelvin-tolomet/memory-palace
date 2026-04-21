import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import PalaceButton from '@/Components/PalaceButton';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="font-bold text-3xl text-white tracking-tight flex items-center gap-3">
                            <svg className="w-8 h-8 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            Sanctuary Dashboard
                        </h2>
                        <p className="text-[#D4AF37]/60 text-xs font-bold uppercase tracking-[0.2em] mt-1 pl-11">Executive Command Center</p>
                    </div>
                    <PalaceButton href={route('palace.index')} variant="primary" className="text-xs uppercase tracking-widest font-bold px-8">
                        Enter Palace
                    </PalaceButton>
                </div>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12 px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    {/* Welcome Section */}
                    <div className="card p-12 mb-10 text-center relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50"></div>
                        <h1 className="text-5xl font-bold text-white mb-6 tracking-tighter">
                            Welcome, <span className="text-[#D4AF37]">Guardian</span>
                        </h1>
                        <p className="text-slate-400 text-xl mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                            Your digital sanctuary is resonating. All archive sectors are standing by for your commands.
                        </p>
                        <div className="flex justify-center gap-6">
                            <PalaceButton href={route('palace.index')} size="lg" className="px-10 py-4 text-xs font-bold uppercase tracking-widest">
                                Explore Sanctuary
                            </PalaceButton>
                            <PalaceButton href={route('profile.edit')} variant="secondary" size="lg" className="px-10 py-4 text-xs font-bold uppercase tracking-widest">
                                Identity Cipher
                            </PalaceButton>
                        </div>
                    </div>

                    {/* Palace Overview */}
                    <div className="card p-8 mb-10 border-[#D4AF37]/10">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-2 bg-[#D4AF37]/10 rounded-lg">
                                <svg className="w-6 h-6 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-white tracking-tight">Active Sectors</h2>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-2">Collected Signal</div>
                                <div className="text-3xl font-bold text-white mb-1">2,418</div>
                                <div className="text-[10px] text-green-400 font-bold uppercase tracking-tight">+12% Resonating</div>
                            </div>
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-2">Palace Volume</div>
                                <div className="text-3xl font-bold text-white mb-1">12 <span className="text-xs text-slate-500 font-normal">Rooms</span></div>
                                <div className="text-[10px] text-blue-400 font-bold uppercase tracking-tight">3 sectors active</div>
                            </div>
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-2">Logic Threads</div>
                                <div className="text-3xl font-bold text-white mb-1">8 <span className="text-xs text-slate-500 font-normal">APIs</span></div>
                                <div className="text-[10px] text-amber-400 font-bold uppercase tracking-tight">Sync operational</div>
                            </div>
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-2">AI Resonance</div>
                                <div className="text-3xl font-bold text-white mb-1">98%</div>
                                <div className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-tight">Peak performance</div>
                            </div>
                        </div>
                    </div>


                    {/* Quick Actions Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="card p-8 border-white/5 hover:border-[#D4AF37]/30 transition-all group">
                            <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">Signal: Gmail</h3>
                            <p className="text-slate-400 text-sm mb-6 leading-relaxed font-light italic">Sync your correspondence threads into the sanctuary architecture.</p>
                            <PalaceButton className="w-full text-[10px] font-bold uppercase tracking-widest" variant="secondary">
                                Connect Component
                            </PalaceButton>
                        </div>

                        <div className="card p-8 border-white/5 hover:border-[#D4AF37]/30 transition-all group">
                            <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">Signal: Calendar</h3>
                            <p className="text-slate-400 text-sm mb-6 leading-relaxed font-light italic">Transform temporal events into immersive 3D gateway nodes.</p>
                            <PalaceButton className="w-full text-[10px] font-bold uppercase tracking-widest" variant="secondary">
                                Connect Component
                            </PalaceButton>
                        </div>

                        <div className="card p-8 border-white/5 hover:border-[#D4AF37]/30 transition-all group">
                            <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-400 mb-6 group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">Signal: Photos</h3>
                            <p className="text-slate-400 text-sm mb-6 leading-relaxed font-light italic">Crystallize visual memories into radiant palace artifacts.</p>
                            <PalaceButton className="w-full text-[10px] font-bold uppercase tracking-widest" variant="secondary">
                                Connect Component
                            </PalaceButton>
                        </div>

                        <div className="card p-8 border-white/5 hover:border-[#D4AF37]/30 transition-all group">
                            <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">Signal: Spotify</h3>
                            <p className="text-slate-400 text-sm mb-6 leading-relaxed font-light italic">Weave auditory resonances into the sanctuary's atmosphere.</p>
                            <PalaceButton className="w-full text-[10px] font-bold uppercase tracking-widest" variant="secondary">
                                Connect Component
                            </PalaceButton>
                        </div>

                        <div className="card p-8 border-white/5 hover:border-[#D4AF37]/30 transition-all group">
                            <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">Archive Analysis</h3>
                            <p className="text-slate-400 text-sm mb-6 leading-relaxed font-light italic">Scan the temporal stream for latent patterns and insights.</p>
                            <PalaceButton className="w-full text-[10px] font-bold uppercase tracking-widest" variant="secondary">
                                View Insights
                            </PalaceButton>
                        </div>

                        <div className="card p-8 border-white/5 hover:border-[#D4AF37]/30 transition-all group">
                            <div className="w-12 h-12 bg-slate-500/10 rounded-2xl flex items-center justify-center text-slate-400 mb-6 group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 tracking-tight">Identity Cipher</h3>
                            <p className="text-slate-400 text-sm mb-6 leading-relaxed font-light italic">Reconfigure Sanctuary protocols and security encryption.</p>
                            <PalaceButton href={route('profile.edit')} className="w-full text-[10px] font-bold uppercase tracking-widest" variant="secondary">
                                Open Cipher
                            </PalaceButton>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
