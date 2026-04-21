import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import GamePalaceRenderer from '@/Components/Three/GamePalaceRenderer';
import MemoryModal from '@/Components/Palace/MemoryModal';
import Dashboard from '@/Components/Palace/Dashboard';
import axios from 'axios';

// Configure axios to include CSRF token (relying on XSRF-TOKEN cookie for automatic handling)
axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
// Ensure cookies are sent with requests for session authentication
axios.defaults.withCredentials = true;
// axios.defaults.headers.common['X-CSRF-TOKEN'] is typically handled automatically by axios from XSRF-TOKEN cookie

export default function Index({ auth, rooms: initialRooms = [], memories: initialMemories = [], stats: initialStats = {} }) {
    const [view, setView] = useState('dashboard'); // 'dashboard' | '3d'
    const [rooms, setRooms] = useState(initialRooms);
    const [memoryObjects, setMemoryObjects] = useState([]);
    const [selectedMemory, setSelectedMemory] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [stats, setStats] = useState(initialStats);
    const [loading, setLoading] = useState(false);
    const [currentRoom, setCurrentRoom] = useState(null);

    // Load 3D data when switching to 3D view or if user is not authenticated
    useEffect(() => {
        if (!auth.user) {
            loginAsTestUser();
        } else if (view === '3d') {
            load3DData();
        }
    }, [view, auth.user]);

    const load3DData = async () => {
        setLoading(true);
        try {
            console.log('Loading 3D data...');
            const [roomsResponse, objectsResponse] = await Promise.all([
                axios.get('/api/v1/palace/rooms'),
                axios.get('/api/v1/palace/memory-objects')
            ]);
            
            console.log('Rooms response:', roomsResponse.data);
            console.log('Objects response:', objectsResponse.data);
            
            setRooms(roomsResponse.data.rooms || []);
            setMemoryObjects(objectsResponse.data.memory_objects || []);
            
            console.log('Set rooms:', roomsResponse.data.rooms || []);
            console.log('Set memory objects:', objectsResponse.data.memory_objects || []);
        } catch (error) {
            console.error('Failed to load 3D data:', error);
            console.error('Error details:', error.response?.data);
            console.error('Error status:', error.response?.status);
        } finally {
            console.log('Setting loading to false');
            setLoading(false);
        }
    };

    const handleObjectClick = (memoryData) => {
        setSelectedMemory(memoryData);
        setIsModalOpen(true);
    };

    const handleRoomChange = (room) => {
        setCurrentRoom(room);
        // Reload 3D data when room changes to filter memories
        if (view === '3d') {
            load3DData();
        }
    };

    const handleIntegrate = async () => {
        if (loading) return;

        setStats(prev => ({ ...prev, isIntegrating: true }));
        try {
            const response = await axios.post('/api/v1/palace/integrate');
            
            // Refresh stats to reflect processed count
            const statsResponse = await axios.get('/api/v1/palace/rooms'); // The stats are actually part of the index initial props, but we can re-fetch if we had a dedicated stats endpoint. 
            // Actually, let's just refresh the whole page state or re-fetch what we need.
            
            // We'll just refresh initial data by re-fetching palace data
            window.location.reload(); 
            
        } catch (error) {
            console.error('Integration failed:', error);
            alert('Aetheric integration failed. Please check logs.');
        } finally {
            setStats(prev => ({ ...prev, isIntegrating: false }));
        }
    };

    const handleNavigate = (destination) => {
        switch (destination) {
            case 'palace':
                setView('3d');
                break;
            case 'dashboard':
                setView('dashboard');
                break;
            case 'search':
                window.location.href = '/palace/search';
                break;
            case 'insights':
                window.location.href = '/palace/insights';
                break;
            case 'settings':
                window.location.href = '/settings';
                break;
            case 'memories':
                window.location.href = '/memories';
                break;
        }
    };
    
    const loginAsTestUser = async () => {
        try {
            // For web authentication, Inertia's axios setup should handle CSRF automatically
            // The /sanctum/csrf-cookie endpoint is primarily for SPA authentication with Sanctum tokens,
            // but for session-based login, the browser handles the XSRF-TOKEN cookie.
            // We just need to ensure the POST request is made to the correct web login route.
            
            await axios.post('/login', {
                email: 'simiyusamuel869@gmail.com',
                password: 'password'
            });
            console.log('Login successful via web route.');
            window.location.reload();
        } catch (error) {
            console.error('Login failed:', error);
            if (error.response) {
                console.error('Login error status:', error.response.status);
                console.error('Login error data:', error.response.data);
                if (error.response.status === 419) {
                    console.error('419 Page Expired error. This usually means the CSRF token is invalid or missing.');
                }
            } else {
                console.error('Network error or other issue during login:', error.message);
            }
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            hideNavigation={view === '3d'}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-white leading-tight">
                        Memory Palace {currentRoom && `- ${currentRoom.name}`}
                    </h2>
                    <div className="flex space-x-2">
                        <button
                            onClick={() => setView('dashboard')}
                            className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                                view === 'dashboard' 
                                    ? 'bg-[#D4AF37] text-black shadow-[0_0_15px_rgba(212,175,55,0.3)]' 
                                    : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
                            }`}
                        >
                            Overview
                        </button>
                        <button
                            onClick={() => setView('3d')}
                            className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                                view === '3d' 
                                    ? 'bg-[#D4AF37] text-black shadow-[0_0_15px_rgba(212,175,55,0.3)]' 
                                    : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'
                            }`}
                        >
                            Enter Sanctuary
                        </button>

                    </div>
                </div>
            }
        >
            <Head title="Memory Palace" />

            {view === 'dashboard' ? (
                <div className="py-6">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <Dashboard 
                            stats={stats} 
                            onNavigate={handleNavigate}
                            onIntegrate={handleIntegrate}
                        />
                    </div>
                </div>
            ) : (
                <div className="fixed inset-0 z-50 bg-black">
                    <div className="h-screen w-screen relative">
                        {/* Floating Controls Overlay */}
                        <div className="absolute top-6 left-6 z-[60] flex items-center space-x-4">
                            <button
                                onClick={() => setView('dashboard')}
                                className="px-6 py-2 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-xl hover:bg-white/20 transition-all font-bold flex items-center"
                            >
                                <span className="mr-2">🔙</span> Exit Palace
                            </button>
                            {currentRoom && (
                                <div className="px-4 py-2 bg-[#D4AF37]/80 backdrop-blur-md text-white rounded-xl font-bold shadow-xl border border-white/20">
                                    📍 Room: {currentRoom.name}
                                </div>
                            )}
                        </div>

                        {loading ? (
                            <div className="flex items-center justify-center h-full text-white bg-[#1E3A8A]">
                                <div className="text-center">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                                    <div className="text-xl font-bold">Constructing Your Palace...</div>
                                </div>
                            </div>
                        ) : (
                            <GamePalaceRenderer
                                rooms={rooms}
                                memories={memoryObjects}
                                onObjectClick={handleObjectClick}
                            />
                        )}
                    </div>
                </div>
            )}

            {/* Memory Detail Modal */}
            <MemoryModal
                memory={selectedMemory}
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setSelectedMemory(null);
                }}
            />
        </AuthenticatedLayout>
    );
}
