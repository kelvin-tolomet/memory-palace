import React, { useState } from 'react';
import axios from 'axios';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import Toast from '@/Components/Toast';

export default function Settings({ auth, apiConnections = [] }) {
    const [activeTab, setActiveTab] = useState('connections');
    const [showConnectionModal, setShowConnectionModal] = useState(false);
    const [selectedProvider, setSelectedProvider] = useState(null);
    const [connectionForm, setConnectionForm] = useState({});
    const [toast, setToast] = useState(null);
    const [syncingConnections, setSyncingConnections] = useState(new Set());
    
    const showToast = (message, type = 'info') => {
        setToast({ message, type });
    };

    const handleConnect = (provider) => {
        setSelectedProvider(provider);
        setConnectionForm(getProviderFields(provider));
        setShowConnectionModal(true);
    };
    
    const handleConfigure = (connection) => {
        setSelectedProvider(connection.provider);
        setConnectionForm({
            id: connection.id,
            provider: connection.provider,
            email: connection.email,
            account_name: connection.metadata?.account_name || connection.provider + ' Account',
            client_id: connection.metadata?.client_id || '',
            client_secret: connection.metadata?.client_secret || '',
            api_key: connection.metadata?.api_key || '',
            webhook_url: connection.metadata?.webhook_url || '',
            scopes: connection.scopes || [],
            sync_frequency: connection.metadata?.sync_frequency || 'hourly'
        });
        setShowConnectionModal(true);
    };
    
    const getProviderFields = (provider) => {
        const providerMap = {
            'Gmail': 'gmail',
            'Google Calendar': 'google_calendar', 
            'Google Photos': 'google_photos',
            'Spotify': 'spotify',
            'Location Services': 'location_services'
        };
        
        const baseFields = {
            provider: providerMap[provider] || provider.toLowerCase().replace(' ', '_'),
            email: '',
            account_name: provider + ' Account',
            scopes: getDefaultScopes(provider),
            sync_frequency: 'hourly'
        };
        
        return baseFields;
    };
    
    const getDefaultScopes = (provider) => {
        const scopeMap = {
            'Gmail': ['https://www.googleapis.com/auth/gmail.readonly'],
            'Google Calendar': ['https://www.googleapis.com/auth/calendar.readonly'],
            'Google Photos': ['https://www.googleapis.com/auth/photoslibrary.readonly'],
            'Spotify': ['user-read-recently-played', 'user-library-read'],
            'Location Services': ['location-read']
        };
        return scopeMap[provider] || [];
    };
    
    const handleSubmitConnection = async (e) => {
        e.preventDefault();
        console.log('Form submission started', { connectionForm, selectedProvider });
        
        try {
            const url = connectionForm.id ? `/api/v1/connections/${connectionForm.id}` : '/api/v1/connections';
            const method = connectionForm.id ? 'put' : 'post';
            
            console.log('Making request to:', url, 'with data:', connectionForm);
            
            const response = await axios({
                url,
                method,
                data: connectionForm
            });
            
            console.log('Response:', response);
            
            const result = response.data;
            if (!connectionForm.id && result.oauth_url) {
                console.log('OAuth URL found, redirecting to:', result.oauth_url);
                setShowConnectionModal(false);
                window.location.href = result.oauth_url;
            } else {
                showToast(connectionForm.id ? 'Connection updated successfully!' : 'Connection created successfully!', 'success');
                setShowConnectionModal(false);
                setTimeout(() => window.location.reload(), 1500);
            }
        } catch (error) {
            console.error('Connection creation error:', error);
            const errorMessage = error.response?.data?.message || error.message || 'Unknown error';
            showToast('Operation failed: ' + errorMessage, 'error');
        }
    };
    
    const handleSync = async (connectionId) => {
        setSyncingConnections(prev => new Set([...prev, connectionId]));
        showToast('🔄 Sync in progress via MCP server... Fetching your latest data', 'info');
        
        try {
            const response = await axios.post(`/api/v1/connections/${connectionId}/sync`);
            const data = response.data;
            
            showToast(`✅ ${data.message} - ${data.memories_created || 0} new memories via MCP!`, 'success');
            setTimeout(() => window.location.reload(), 2000);
        } catch (error) {
            const errorMessage = error.response?.data?.error || error.response?.data?.message || error.message;
            showToast('❌ MCP Sync failed: ' + errorMessage, 'error');
        } finally {
            setSyncingConnections(prev => {
                const newSet = new Set(prev);
                newSet.delete(connectionId);
                return newSet;
            });
        }
    };
    
    const getProviderIcon = (provider) => {
        switch (provider?.toLowerCase()) {
            case 'gmail':
                return (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                );
            case 'google_calendar':
                return (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                );
            case 'google_photos':
                return (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                );
            case 'spotify':
                return (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                    </svg>
                );
            case 'location':
            case 'location_services':
                return (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                );
            default:
                return (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.826a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                );
        }
    };

    const handleDisconnect = async (connectionId) => {
        if (confirm('Are you sure you want to disconnect this service?')) {
            try {
                const response = await axios.delete(`/api/v1/connections/${connectionId}`);
                showToast('Service disconnected successfully!', 'success');
                setTimeout(() => window.location.reload(), 1500);
            } catch (error) {
                showToast('Disconnect failed. Please try again.', 'error');
            }
        }
    };

    const ConnectionCard = ({ connection }) => {
        const getStatusColor = (status) => {
            switch (status) {
                case 'active': return 'text-green-600 bg-green-100';
                case 'error': return 'text-red-600 bg-red-100';
                case 'pending': return 'text-yellow-600 bg-yellow-100';
                default: return 'text-gray-600 bg-gray-100';
            }
        };

        const isSync = syncingConnections.has(connection.id);

        return (
            <div className="card p-6 border-white/5 bg-white/5 hover:bg-white/10 transition-all group">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-xl flex items-center justify-center text-[#D4AF37] border border-[#D4AF37]/30 group-hover:scale-110 transition-transform">
                            {getProviderIcon(connection.provider)}
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-white capitalize tracking-tight">
                                {connection.provider.replace('_', ' ')}
                            </h3>
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">{connection.email || 'Authorized Logic'}</p>
                        </div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${getStatusColor(connection.is_active ? 'active' : 'inactive')}`}>
                        {connection.is_active ? 'Signal Active' : 'Signal Lost'}
                    </span>
                </div>

                <div className="space-y-3 mb-6 bg-[#0f172a]/40 p-4 rounded-xl border border-white/5">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                        <span className="text-slate-500">Last Pulse:</span>
                        <span className="text-white">
                            {connection.last_sync_at ? 
                                new Date(connection.last_sync_at).toLocaleDateString() : 
                                'NEVER'
                            }
                        </span>
                    </div>
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                        <span className="text-slate-500">Aether Memories:</span>
                        <span className="text-[#D4AF37]">{connection.memories_count || 0}</span>
                    </div>
                </div>

                <div className="flex gap-2">
                    <button 
                        onClick={() => handleSync(connection.id)}
                        disabled={isSync}
                        className={`flex-1 px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all ${
                            isSync 
                                ? 'bg-blue-500/20 text-blue-400 cursor-not-allowed border border-blue-500/30' 
                                : 'bg-blue-600/20 text-blue-400 border border-blue-500/30 hover:bg-blue-600/40'
                        }`}
                    >
                        {isSync ? 'Syncing...' : 'Sync Pulse'}
                    </button>
                    <button 
                        onClick={() => handleConfigure(connection)}
                        className="px-4 py-2 bg-white/5 text-slate-400 border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-colors"
                    >
                        Logic
                    </button>
                    <button 
                        onClick={() => handleDisconnect(connection.id)}
                        className="px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-red-500/20 transition-colors"
                    >
                        Purge
                    </button>
                </div>
            </div>
        );
    };

    const AddConnectionCard = ({ provider, description, icon }) => (
        <div className="card p-8 border-2 border-dashed border-white/10 bg-white/[0.02] hover:border-[#D4AF37]/50 transition-all group text-center">
            <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-2xl flex items-center justify-center text-[#D4AF37]/60 text-3xl mx-auto mb-6 group-hover:scale-110 group-hover:text-[#D4AF37] transition-all">
                {icon}
            </div>
            <h3 className="text-lg font-bold text-white mb-2 tracking-tight">{provider}</h3>
            <p className="text-xs text-slate-500 mb-8 font-light italic leading-relaxed">{description}</p>
            <button 
                onClick={() => handleConnect(provider)}
                className="btn-primary w-full py-3 text-[10px] font-bold uppercase tracking-widest"
            >
                Authorize Signal
            </button>
        </div>
    );

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div>
                    <h2 className="font-bold text-3xl text-white tracking-tight flex items-center gap-3">
                        <svg className="w-8 h-8 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Sanctuary Protocols
                    </h2>
                    <p className="text-[#D4AF37]/60 text-xs font-bold uppercase tracking-[0.2em] mt-1 pl-11">Aetheric Logic Infrastructure</p>
                </div>
            }
        >
            <Head title="Settings" />

            <div className="py-8 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="card shadow-2xl mb-10 border-white/5 p-1">
                        <div className="border-b border-white/5">
                            <nav className="-mb-px flex space-x-12 px-8">
                                {[
                                    { id: 'connections', name: 'Logic Gates', icon: (
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.826a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                        </svg>
                                    )},
                                    { id: 'privacy', name: 'Encryption', icon: (
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                    )},
                                    { id: 'palace', name: 'Geometry', icon: (
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                    )},
                                    { id: 'notifications', name: 'Echoes', icon: (
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                        </svg>
                                    )}
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`py-6 px-1 flex items-center gap-3 border-b-2 font-bold text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                                            activeTab === tab.id
                                                ? 'border-[#D4AF37] text-white'
                                                : 'border-transparent text-slate-500 hover:text-slate-300 hover:border-white/10'
                                        }`}
                                    >
                                        <span className={activeTab === tab.id ? 'text-[#D4AF37]' : 'text-slate-600'}>{tab.icon}</span>
                                        {tab.name}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {activeTab === 'connections' && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <div className="mb-10 pl-4 border-l-2 border-[#D4AF37]/30">
                                    <h3 className="text-xl font-bold text-white mb-2 tracking-tight">Active Logic Gates</h3>
                                    <p className="text-slate-500 text-sm font-light italic">Synchronized signal channels feeding the archive infrastructure.</p>
                                </div>

                                {apiConnections.length > 0 && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                                        {apiConnections.map((connection) => (
                                            <ConnectionCard key={connection.id} connection={connection} />
                                        ))}
                                    </div>
                                )}

                                <div className="mb-10 pl-4 border-l-2 border-white/10">
                                    <h3 className="text-xl font-bold text-white mb-2 tracking-tight">Available Nodes</h3>
                                    <p className="text-slate-500 text-sm font-light italic">Establish new resonance frequencies for automatic collection.</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    <AddConnectionCard provider="Gmail" description="Decipher correspondence signal threads" icon={getProviderIcon('gmail')} />
                                    <AddConnectionCard provider="Google Calendar" description="Map temporal events to 3D gateway nodes" icon={getProviderIcon('google_calendar')} />
                                    <AddConnectionCard provider="Google Photos" description="Crystallize visual artifacts for curation" icon={getProviderIcon('google_photos')} />
                                    <AddConnectionCard provider="Spotify" description="Audit auditory resonance frequencies" icon={getProviderIcon('spotify')} />
                                    <AddConnectionCard provider="Location Services" description="Trace geoscpatial memory coordinates" icon={getProviderIcon('location_services')} />
                                </div>
                            </div>
                        )}

                        {activeTab === 'privacy' && (
                            <div className="card p-8 border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="p-2 bg-[#D4AF37]/10 rounded-lg text-[#D4AF37]">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-white tracking-tight">Encryption & Stealth Protocols</h3>
                                </div>
                                
                                <div className="space-y-8">
                                    <div className="flex items-center justify-between p-6 bg-white/[0.02] rounded-2xl border border-white/5 group hover:border-[#D4AF37]/20 transition-all">
                                        <div>
                                            <h4 className="font-bold text-white text-sm uppercase tracking-widest">Aetheric Retention</h4>
                                            <p className="text-xs text-slate-500 mt-1 italic">Temporal duration for memory shard storage</p>
                                        </div>
                                        <select className="bg-slate-900 border-white/10 text-slate-300 text-xs font-bold uppercase tracking-widest rounded-lg focus:ring-[#D4AF37] focus:border-[#D4AF37]">
                                            <option>Eternal</option>
                                            <option>5 Cycles</option>
                                            <option>2 Cycles</option>
                                            <option>1 Cycle</option>
                                        </select>
                                    </div>

                                    <div className="flex items-center justify-between p-6 bg-white/[0.02] rounded-2xl border border-white/5 group hover:border-[#D4AF37]/20 transition-all">
                                        <div>
                                            <h4 className="font-bold text-white text-sm uppercase tracking-widest">Neural AI Resonance</h4>
                                            <p className="text-xs text-slate-500 mt-1 italic">Authorize synthetic analysis of archival data</p>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" defaultChecked />
                                            <div className="w-12 h-6 bg-slate-800 rounded-full peer peer-checked:bg-[#D4AF37] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                                        </label>
                                    </div>
                                </div>

                                <div className="mt-12 pt-8 border-t border-white/5 space-y-6">
                                    <h4 className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em]">Identity Purge Controls</h4>
                                    <div className="flex space-x-4">
                                        <button className="px-6 py-3 bg-white/5 text-white border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
                                            Export Schema
                                        </button>
                                        <button className="px-6 py-3 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-red-500/20 transition-all">
                                            Sever All Ties
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'palace' && (
                            <div className="card p-8 border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="p-2 bg-[#D4AF37]/10 rounded-lg text-[#D4AF37]">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-white tracking-tight">Geometry & Architectural Logic</h3>
                                </div>
                                
                                <div className="space-y-8">
                                    <div className="p-6 bg-white/[0.02] rounded-2xl border border-white/5">
                                        <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em] mb-4">Aetheric Sanctuary Theme</label>
                                        <select className="w-full bg-slate-900 border-white/10 text-[#D4AF37] text-sm font-bold uppercase tracking-widest rounded-xl p-4 focus:ring-[#D4AF37] focus:border-[#D4AF37]">
                                            <option>Radiant Sanctuary (Modern Dark)</option>
                                            <option>Classical Archive</option>
                                            <option>Minimalist Void</option>
                                            <option>Cozy Chamber</option>
                                        </select>
                                    </div>

                                    <div className="p-6 bg-white/[0.02] rounded-2xl border border-white/5">
                                        <div className="flex justify-between items-center mb-6">
                                            <label className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em]">Resonance Density</label>
                                            <span className="text-[#D4AF37] text-xs font-mono font-bold tracking-widest">LEVEL 05</span>
                                        </div>
                                        <input type="range" min="1" max="10" defaultValue="5" className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]" />
                                        <div className="flex justify-between text-[8px] text-slate-700 font-bold uppercase tracking-widest mt-4">
                                            <span>Sparse Aether</span>
                                            <span>Dense Resonance</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'notifications' && (
                            <div className="card p-8 border-white/5 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="p-2 bg-[#D4AF37]/10 rounded-lg text-[#D4AF37]">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-white tracking-tight">Signal Echoes & Resonances</h3>
                                </div>
                                
                                <div className="space-y-8">
                                    <div className="flex items-center justify-between p-6 bg-white/[0.02] rounded-2xl border border-white/5 group hover:border-[#D4AF37]/20 transition-all">
                                        <div>
                                            <h4 className="font-bold text-white text-sm uppercase tracking-widest">New Trace Pulse</h4>
                                            <p className="text-xs text-slate-500 mt-1 italic">Alert protocols when new memory shards are crystallized</p>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" defaultChecked />
                                            <div className="w-12 h-6 bg-slate-800 rounded-full peer peer-checked:bg-[#D4AF37] after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            
             {showConnectionModal && (
                <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
                    <div className="card p-10 w-full max-w-xl animate-in zoom-in-95 duration-300 border-white/10">
                        <div className="flex justify-between items-center mb-10 pb-6 border-b border-white/5">
                            <div>
                                <h3 className="text-2xl font-bold text-white tracking-tight">
                                    {connectionForm.id ? 'Reconfigure' : 'Establish'} <span className="text-[#D4AF37]">{selectedProvider}</span> Sector
                                </h3>
                                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Symmetry Protocol Authorization</p>
                            </div>
                            <button 
                                onClick={() => setShowConnectionModal(false)}
                                className="w-10 h-10 rounded-full bg-white/5 text-slate-500 hover:text-white transition-all flex items-center justify-center text-2xl"
                            >
                                ×
                            </button>
                        </div>
                        
                        <form onSubmit={handleSubmitConnection} className="space-y-8">
                            <div className="space-y-3">
                                <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em]">
                                    Archive Signal Identity
                                </label>
                                <input
                                    type="text"
                                    value={connectionForm.account_name || ''}
                                    onChange={(e) => setConnectionForm({...connectionForm, account_name: e.target.value})}
                                    className="w-full bg-slate-950 border-white/10 text-white rounded-xl p-4 focus:ring-[#D4AF37] focus:border-[#D4AF37] placeholder-slate-800 transition-all"
                                    placeholder="e.g. Primary Executive Intelligence"
                                    required
                                />
                            </div>
                            
                            <div className="space-y-3">
                                <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em]">
                                    {selectedProvider === 'Spotify' ? 'Aether Hub ID (Email)' : 'Encryption Subject (Email)'}
                                </label>
                                <input
                                    type="text"
                                    value={connectionForm.email || ''}
                                    onChange={(e) => setConnectionForm({...connectionForm, email: e.target.value})}
                                    className="w-full bg-slate-950 border-white/10 text-white rounded-xl p-4 focus:ring-[#D4AF37] focus:border-[#D4AF37] placeholder-slate-800 transition-all font-mono"
                                    placeholder="identity@archive.nexus"
                                    required
                                />
                            </div>
                            
                            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                                <div className="flex items-start gap-4">
                                    <div className="p-2 bg-[#D4AF37]/20 rounded-lg text-[#D4AF37]">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <p className="text-xs text-slate-400 leading-relaxed font-light italic">
                                        By establishing this resonance, you authorize the Sanctuary to mirror and analyze data streams from <span className="text-[#D4AF37] font-bold">{selectedProvider}</span>.
                                    </p>
                                </div>
                            </div>
                            
                            <div className="flex gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowConnectionModal(false)}
                                    className="flex-1 py-4 bg-white/5 text-slate-500 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white/10 transition-all"
                                >
                                    Abort
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 btn-primary py-4 text-[10px] font-bold uppercase tracking-[0.2em]"
                                >
                                    Authorize Signal
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Toast Notifications */}
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </AuthenticatedLayout>
    );
}