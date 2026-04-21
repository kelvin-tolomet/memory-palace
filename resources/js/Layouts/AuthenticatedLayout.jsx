import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import axios from 'axios';
import GlobalGuide from '@/Components/UI/GlobalGuide';

export default function AuthenticatedLayout({ header, children, hideNavigation = false }) {
    const user = usePage().props.auth.user;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    return (
        <div className="min-h-screen bg-[#020617] selection:bg-[#D4AF37] selection:text-black">
            {/* Modern Navigation */}
            {!hideNavigation && (
                <nav className="bg-[#020617]/80 backdrop-blur-md border-b-2 border-[#D4AF37]/30 shadow-2xl sticky top-0 z-40">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between items-center">
                        {/* Logo and Brand */}
                        <div className="flex items-center space-x-8">
                            <Link 
                                href="/palace" 
                                className="flex items-center space-x-2 text-white font-bold text-xl hover:text-[#D4AF37] transition-all duration-200 group"
                            >
                                <svg className="w-8 h-8 text-[#D4AF37] group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                                <span className="hidden sm:block text-gradient-gold">Kibabii University Archive</span>
                            </Link>
                            
                                <div className="hidden lg:flex items-center space-x-1">
                                    {[
                                        { href: route('palace.index'), label: 'Palace', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6', current: 'palace.index' },
                                        { href: route('memories.index'), label: 'Archive', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253', current: 'memories.index' },
                                        { href: route('palace.search'), label: 'Search', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z', current: 'palace.search' },
                                        { href: route('palace.insights'), label: 'Insights', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', current: 'palace.insights' },
                                        { href: route('settings.index'), label: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z', current: 'settings.index' }
                                    ].map((item) => (
                                        <Link
                                            key={item.current}
                                            href={item.href}
                                            className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 ${
                                                route().current(item.current)
                                                    ? 'bg-[#D4AF37] text-black shadow-lg border border-[#D4AF37]/50 ring-2 ring-[#D4AF37]/20'
                                                    : 'text-slate-400 hover:text-white hover:bg-[#D4AF37]/10'
                                            }`}
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                                            </svg>
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                        </div>

                        {/* User Menu - Desktop */}
                            <div className="flex items-center">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <button className="flex items-center space-x-3 px-3 py-2 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-all cursor-pointer">
                                            <div className="w-8 h-8 bg-gradient-to-r from-[#1E3A8A] to-[#D4AF37] rounded-full flex items-center justify-center text-white text-sm font-bold shadow-sm">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            <span className="text-slate-200 text-sm font-medium">{user.name}</span>
                                            <svg className="ml-2 h-4 w-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content>
                                        <div className="px-4 py-2 border-b border-white/5 bg-white/5">
                                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Account Registry</p>
                                        </div>
                                        <Dropdown.Link href={route('profile.edit')} className="flex items-center gap-2">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                            View Identity
                                        </Dropdown.Link>
                                        <Dropdown.Link href={route('profile.edit', { active: 'password' })} className="flex items-center gap-2">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                            </svg>
                                            Secure Access
                                        </Dropdown.Link>
                                        <div className="border-t border-white/5"></div>
                                        <Dropdown.Link href={route('logout')} method="post" as="button" className="flex items-center gap-2 text-red-400">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                            </svg>
                                            Depart Sanctuary
                                        </Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>

                        {/* Mobile Menu Button */}
                        <div className="flex items-center lg:hidden">
                            <button
                                onClick={() => setShowingNavigationDropdown((prev) => !prev)}
                                className="inline-flex items-center justify-center rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                            >
                                <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                    <path 
                                        className={!showingNavigationDropdown ? 'inline-flex' : 'hidden'} 
                                        strokeLinecap="round" 
                                        strokeLinejoin="round" 
                                        strokeWidth="2" 
                                        d="M4 6h16M4 12h16M4 18h16" 
                                    />
                                    <path 
                                        className={showingNavigationDropdown ? 'inline-flex' : 'hidden'} 
                                        strokeLinecap="round" 
                                        strokeLinejoin="round" 
                                        strokeWidth="2" 
                                        d="M6 18L18 6M6 6l12 12" 
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation Menu */}
                <div className={`${showingNavigationDropdown ? 'block' : 'hidden'} lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-200`}>
                    <div className="px-4 py-3 space-y-1">
                        {/* User Info */}
                        <div className="flex items-center space-x-3 px-3 py-3 bg-gray-50 rounded-lg mb-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-[#1E3A8A] to-[#D4AF37] rounded-full flex items-center justify-center text-white font-bold">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <div className="text-gray-900 font-medium">{user.name}</div>
                                <div className="text-gray-500 text-sm">{user.email}</div>
                            </div>
                        </div>

                        {/* Navigation Links */}
                        {[
                            { href: route('palace.index'), label: 'Sanctuary', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6', current: 'palace.index' },
                            { href: route('memories.index'), label: 'Archive', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253', current: 'memories.index' },
                            { href: route('palace.search'), label: 'Query', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z', current: 'palace.search' },
                            { href: route('palace.insights'), label: 'Insights', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', current: 'palace.insights' },
                            { href: route('settings.index'), label: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z', current: 'settings.index' }
                        ].map((item) => (
                            <Link
                                key={item.current}
                                href={item.href}
                                className={`flex items-center gap-3 px-3 py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${
                                    route().current(item.current)
                                        ? 'bg-[#D4AF37] text-black shadow-lg border border-[#D4AF37]/50 ring-2 ring-[#D4AF37]/20'
                                        : 'text-slate-400 hover:text-white hover:bg-[#D4AF37]/10'
                                }`}
                                onClick={() => setShowingNavigationDropdown(false)}
                            >
                                <svg className="w-5 h-5 font-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                                </svg>
                                {item.label}
                            </Link>
                        ))}

                        {/* Logout Button */}
                        <button
                            onClick={async () => {
                                try {
                                    await axios.post('/logout');
                                    window.location.reload();
                                } catch (error) {
                                    console.error('Logout failed:', error);
                                }
                            }}
                            className="w-full mt-4 flex items-center justify-center gap-3 px-4 py-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl hover:bg-red-500/20 transition-all text-xs font-bold uppercase tracking-widest"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            Depart Sanctuary
                        </button>
                    </div>
                </div>
            </nav>
            )}

            {/* Header Section */}
            {header && !hideNavigation && (
                <header className="bg-gradient-to-r from-[#1E3A8A]/10 to-[#D4AF37]/10 backdrop-blur-sm shadow-sm border-b border-[#D4AF37]/20">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        <div className="text-white border-l-4 border-[#D4AF37] pl-4">
                            {header}
                        </div>
                    </div>
                </header>
            )}

            {/* Main Content */}
            <main className="flex-1 relative bg-[#020617]">
                <div className="relative z-10">
                    {children}
                </div>
                <GlobalGuide />
            </main>

            {/* Footer */}
            {!hideNavigation && (
                <footer className="bg-[#020617]/90 backdrop-blur-md border-t border-[#D4AF37]/20 mt-auto">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                            <div className="text-slate-400 text-sm">
                                © 2025 Memory Palace Builder - AI-Powered 3D Memory Management
                            </div>
                            <div className="flex items-center space-x-6 text-xs text-slate-500">
                                <span className="flex items-center gap-1.5">
                                    <svg className="w-3.5 h-3.5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                    Built for Kibabii University Archive
                                </span>
                                <span>•</span>
                                <span className="flex items-center gap-1.5">
                                    <svg className="w-3.5 h-3.5 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                                    </svg>
                                    Refining Consciousness
                                </span>
                            </div>
                        </div>
                    </div>
                </footer>
            )}
        </div>
    );
}