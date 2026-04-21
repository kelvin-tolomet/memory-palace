import React from 'react';

const Minimap = ({ rooms = [], playerPos = { x: 0, z: 0 } }) => {
    // Normalization factors for the map
    const scale = 2; // 1 meter = 2 pixels on map
    const mapSize = 150; // 150px square map
    const offset = mapSize / 2;

    return (
        <div className="fixed top-24 right-8 w-[150px] h-[150px] bg-[#020617]/80 backdrop-blur-md border border-[#D4AF37]/30 rounded-2xl shadow-2xl z-40 overflow-hidden pointer-events-none">
            {/* Grid background */}
            <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: 'radial-gradient(#D4AF37 1px, transparent 1px)',
                backgroundSize: '10px 10px'
            }}></div>

            <div className="relative w-full h-full transform scale-100">
                {rooms.map(room => (
                    <div
                        key={room.id}
                        className="absolute border border-[#D4AF37]/40 bg-[#1E3A8A]/10 rounded-sm"
                        style={{
                            width: (room.dimensions?.width || 10) * scale,
                            height: (room.dimensions?.depth || 10) * scale,
                            left: offset + (room.position?.x || 0) * scale - ((room.dimensions?.width || 10) * scale / 2),
                            top: offset + (room.position?.z || 0) * scale - ((room.dimensions?.depth || 10) * scale / 2),
                        }}
                    >
                        <span className="absolute -top-4 left-0 text-[6px] text-slate-500 uppercase tracking-tighter whitespace-nowrap">
                            {room.name}
                        </span>
                    </div>
                ))}

                {/* Player Indicator */}
                <div 
                    className="absolute w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white] z-10 transition-all duration-100 ease-out"
                    style={{
                        left: offset + playerPos.x * scale - 4,
                        top: offset + playerPos.z * scale - 4,
                    }}
                >
                    <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-50"></div>
                </div>
            </div>

            {/* Compass labels */}
            <div className="absolute top-1 left-1/2 -translate-x-1/2 text-[8px] text-[#D4AF37]/40 font-bold">N</div>
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[8px] text-[#D4AF37]/40 font-bold">S</div>
            <div className="absolute left-1 top-1/2 -translate-y-1/2 text-[8px] text-[#D4AF37]/40 font-bold">W</div>
            <div className="absolute right-1 top-1/2 -translate-y-1/2 text-[8px] text-[#D4AF37]/40 font-bold">E</div>
        </div>
    );
};

export default Minimap;
