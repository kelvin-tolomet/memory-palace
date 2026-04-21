import React, { useState, useEffect, useRef } from 'react';

const KnowledgeGraph = ({ memories = [] }) => {
    const svgRef = useRef(null);
    const [nodes, setNodes] = useState([]);
    const [links, setLinks] = useState([]);
    const [hoverNode, setHoverNode] = useState(null);

    useEffect(() => {
        if (memories.length === 0) return;

        // 1. Process Data into Nodes and Links
        const newNodes = memories.map(m => ({
            id: m.id,
            name: m.title,
            type: m.type,
            sentiment: m.sentiment,
            x: Math.random() * 800,
            y: Math.random() * 400,
            vx: 0,
            vy: 0
        }));

        const newLinks = [];
        // Create links based on shared tags or type
        for (let i = 0; i < newNodes.length; i++) {
            for (let j = i + 1; j < newNodes.length; j++) {
                const m1 = memories[i];
                const m2 = memories[j];
                
                let strength = 0;
                if (m1.type === m2.type) strength += 0.2;
                if (m1.sentiment === m2.sentiment) strength += 0.1;
                
                const sharedTags = m1.tags?.filter(t => m2.tags?.includes(t)) || [];
                if (sharedTags.length > 0) strength += sharedTags.length * 0.4;

                if (strength > 0) {
                    newLinks.push({ source: i, target: j, strength });
                }
            }
        }

        setNodes(newNodes);
        setLinks(newLinks);
    }, [memories]);

    // 2. Simple Force Simulation Loop
    useEffect(() => {
        let animationFrame;
        const tick = () => {
            setNodes(prevNodes => {
                if (prevNodes.length === 0) return prevNodes;
                
                const nextNodes = prevNodes.map(n => ({ ...n }));
                const k = 0.05; // Force constant
                const center = { x: 400, y: 200 };

                // Apply forces
                for (let i = 0; i < nextNodes.length; i++) {
                    const n1 = nextNodes[i];
                    
                    // Centering force
                    n1.vx += (center.x - n1.x) * 0.005;
                    n1.vy += (center.y - n1.y) * 0.005;

                    // Repulsion between all nodes
                    for (let j = 0; j < nextNodes.length; j++) {
                        if (i === j) continue;
                        const n2 = nextNodes[j];
                        const dx = n2.x - n1.x;
                        const dy = n2.y - n1.y;
                        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
                        if (dist < 150) {
                            n1.vx -= (dx / dist) * (20 / dist);
                            n1.vy -= (dy / dist) * (20 / dist);
                        }
                    }

                    // Attraction via links
                    links.forEach(link => {
                        if (link.source === i || link.target === i) {
                            const otherIdx = link.source === i ? link.target : link.source;
                            const other = nextNodes[otherIdx];
                            const dx = other.x - n1.x;
                            const dy = other.y - n1.y;
                            n1.vx += dx * 0.01 * link.strength;
                            n1.vy += dy * 0.01 * link.strength;
                        }
                    });

                    // Update positions with friction
                    n1.vx *= 0.9;
                    n1.vy *= 0.9;
                    n1.x += n1.vx;
                    n1.y += n1.vy;
                }
                return nextNodes;
            });
            animationFrame = requestAnimationFrame(tick);
        };

        animationFrame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(animationFrame);
    }, [links]);

    return (
        <div className="relative w-full h-[500px] bg-[#020617]/50 rounded-3xl border border-white/5 overflow-hidden">
            <div className="absolute top-6 left-8 z-10">
                <h4 className="text-sm font-bold text-white mb-2">Semantic Knowledge Graph</h4>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">Visualizing archival relationships</p>
            </div>

            <svg ref={svgRef} viewBox="0 0 800 400" className="w-full h-full cursor-move">
                {/* Lines */}
                {links.map((link, i) => (
                    <line
                        key={i}
                        x1={nodes[link.source]?.x}
                        y1={nodes[link.source]?.y}
                        x2={nodes[link.target]?.x}
                        y2={nodes[link.target]?.y}
                        stroke="#D4AF37"
                        strokeWidth={link.strength}
                        strokeOpacity={0.2}
                    />
                ))}

                {/* Nodes */}
                {nodes.map((node, i) => (
                    <g 
                        key={i}
                        onMouseEnter={() => setHoverNode(node)}
                        onMouseLeave={() => setHoverNode(null)}
                        className="transition-all duration-300"
                    >
                        <circle
                            cx={node.x}
                            cy={node.y}
                            r={hoverNode?.id === node.id ? 8 : 5}
                            fill={node.type === 'email' ? '#3b82f6' : node.type === 'photo' ? '#f59e0b' : '#10b981'}
                            className="drop-shadow-[0_0_10px_currentColor]"
                        />
                        {hoverNode?.id === node.id && (
                            <text
                                x={node.x + 10}
                                y={node.y + 5}
                                fill="white"
                                fontSize="10"
                                fontWeight="bold"
                                className="pointer-events-none"
                            >
                                {node.name}
                            </text>
                        )}
                    </g>
                ))}
            </svg>

            {/* Legend */}
            <div className="absolute bottom-6 right-8 flex gap-4 text-[10px] font-bold uppercase tracking-widest opacity-60">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Email</div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-amber-500"></div> Photo</div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> Logic</div>
            </div>
        </div>
    );
};

export default KnowledgeGraph;
