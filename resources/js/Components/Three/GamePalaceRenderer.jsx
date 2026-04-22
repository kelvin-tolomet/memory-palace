import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import OracleHUD from '@/Components/Palace/OracleHUD';
import Minimap from '@/Components/UI/Minimap';

export default function GamePalaceRenderer({ rooms = [], memories = [], onObjectClick = null }) {
    const mountRef = useRef(null);
    const sceneRef = useRef(null);
    const rendererRef = useRef(null);
    const cameraRef = useRef(null);
    const characterRef = useRef(null);
    const frameId = useRef(null);
    const raycasterRef = useRef(new THREE.Raycaster());
    const mouseRef = useRef(new THREE.Vector2());
    const keysRef = useRef({});
    
    // State & Refs for Premium Controls
    const [isLoading, setIsLoading] = useState(true);
    const [focusedMemory, setFocusedMemory] = useState(null);
    const [currentRoom, setCurrentRoom] = useState('Living Room');
    const [cursorStyle, setCursorStyle] = useState('grab');
    const [oracleOpen, setOracleOpen] = useState(false);
    const [playerPos, setPlayerPos] = useState({ x: 0, z: 0 });
    const [isAudioEnabled, setIsAudioEnabled] = useState(false);
    
    const interactiveObjects = useRef([]);
    const roomBounds = useRef({});
    const audioContextRef = useRef(null);
    const ambientGainRef = useRef(null);
    const isDragging = useRef(false);
    const cameraRotation = useRef({ horizontal: 0, vertical: 0.5 });
    const targetRotation = useRef({ horizontal: 0, vertical: 0.5 });
    const zoomDistance = useRef(40);
    const targetZoomDistance = useRef(40);
    const textureLoader = useRef(new THREE.TextureLoader());

    useEffect(() => {
        if (!mountRef.current) return;
        initGameWorld();
        setIsLoading(false);
        return () => cleanup();
    }, []);

    useEffect(() => {
        if (sceneRef.current && memories.length > 0) {
            renderMemoryObjects();
        }
    }, [memories]);

    const initGameWorld = () => {
        const width = mountRef.current.clientWidth;
        const height = mountRef.current.clientHeight;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x020617); // Premium Slate-950
        scene.fog = new THREE.Fog(0x020617, 10, 150);
        sceneRef.current = scene;

        const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
        cameraRef.current = camera;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        rendererRef.current = renderer;

        mountRef.current.appendChild(renderer.domElement);

        addLighting();
        createPalaceArchitecture();
        createCharacter();
        addControls();
        animate();
        
        window.addEventListener('resize', handleResize);
    };

    const toggleAudio = () => {
        if (!isAudioEnabled) {
            // Initialize Audio
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            const ctx = new AudioContext();
            audioContextRef.current = ctx;
            
            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 2); // Fade in
            gain.connect(ctx.destination);
            ambientGainRef.current = gain;

            // Sanctuary Hum (Subtle 528Hz "Solfeggio" frequency for focus)
            const osc = ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(52.8, ctx.currentTime); // Deep hum
            
            // Subtle modulation
            const mod = ctx.createOscillator();
            mod.frequency.setValueAtTime(0.5, ctx.currentTime);
            const modGain = ctx.createGain();
            modGain.gain.setValueAtTime(2, ctx.currentTime);
            mod.connect(modGain);
            modGain.connect(osc.frequency);
            
            osc.connect(gain);
            osc.start();
            mod.start();
            
            setIsAudioEnabled(true);
        } else {
            // Shutdown Audio
            if (ambientGainRef.current) {
                ambientGainRef.current.gain.linearRampToValueAtTime(0, audioContextRef.current.currentTime + 1);
                setTimeout(() => {
                    audioContextRef.current.close();
                    audioContextRef.current = null;
                }, 1000);
            }
            setIsAudioEnabled(false);
        }
    };

    const addLighting = () => {
        const scene = sceneRef.current;
        
        // High-End Sanctuary Palette
        const colors = {
            sanctuaryBlue: 0x020617, // Deep space blue
            sanctuaryGold: 0xD4AF37, // Professional gold
            highlightBlue: 0x1E3A8A, // Brand blue
            glowGold: 0xAA8A1E,      // Emissive gold
        };

        // --- BETTER LIGHTING ---
        // Ambient: Brighter fill with a blue tint
        const ambientLight = new THREE.AmbientLight(0x4040ff, 0.8);
        scene.add(ambientLight);

        // Hemisphere: Top-down light for natural volume
        const hemiLight = new THREE.HemisphereLight(colors.highlightBlue, colors.sanctuaryGold, 1.2);
        scene.add(hemiLight);

        // Branding Light: Gold Spotlight from above
        const ceilingLight = new THREE.SpotLight(colors.sanctuaryGold, 40, 50, Math.PI / 4, 0.4, 2);
        ceilingLight.position.set(0, 15, 0);
        ceilingLight.castShadow = true;
        scene.add(ceilingLight);

        // Main Point Light
        const pointLight = new THREE.PointLight(0xffffff, 30, 100);
        pointLight.position.set(5, 10, 5);
        scene.add(pointLight);

        // Scene Styling
        scene.background = new THREE.Color(0x0a0f1e); // Slightly lighter than pure black
        scene.fog = new THREE.FogExp2(0x0a0f1e, 0.04); 
    };

    const createPalaceArchitecture = () => {
        const scene = sceneRef.current;
        
        // Floor: Glossy and Brighter
        const floorGeometry = new THREE.PlaneGeometry(500, 500); // Larger floor for dynamic rooms
        const floorMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x0f172a, 
            roughness: 0.1, 
            metalness: 0.8,
            emissive: 0x020617,
            emissiveIntensity: 0.2
        });
        const floor = new THREE.Mesh(floorGeometry, floorMaterial);
        floor.rotation.x = -Math.PI / 2;
        floor.receiveShadow = true;
        scene.add(floor);

        // Grid: Gold Highlighted
        const grid = new THREE.GridHelper(500, 100, 0x1E3A8A, 0x334155);
        grid.position.y = 0.01;
        grid.material.transparent = true;
        grid.material.opacity = 0.2;
        scene.add(grid);

        // Create Dynamic Rooms from Prop
        if (rooms && rooms.length > 0) {
            rooms.forEach(room => {
                const x = room.position?.x || 0;
                const z = room.position?.z || 0;
                const color = room.theme === 'work' ? 0x3b82f6 : 
                             room.theme === 'personal' ? 0x10b981 : 0x94a3b8;
                
                createArchitectureRoom(room.name, x, z, color, room.dimensions);
            });
        } else {
            // Fallback for safety
            createArchitectureRoom('Living Room', 0, 0, 0x94a3b8, { width: 40, depth: 40 });
        }
    };

    const createArchitectureRoom = (name, x, z, color, dimensions = null) => {
        const width = dimensions?.width || 35;
        const depth = dimensions?.depth || 35;
        const radiusX = width / 2;
        const radiusZ = depth / 2;

        roomBounds.current[name] = { 
            minX: x - radiusX, maxX: x + radiusX, 
            minZ: z - radiusZ, maxZ: z + radiusZ, 
            centerX: x, centerZ: z 
        };
        
        const wallMat = new THREE.MeshStandardMaterial({ color: color, transparent: true, opacity: 0.1, metalness: 1 });
        
        // Horizontal Walls
        const horizontalWallGeom = new THREE.BoxGeometry(width, 12, 0.2);
        const wall1 = new THREE.Mesh(horizontalWallGeom, wallMat); wall1.position.set(x, 6, z - radiusZ); sceneRef.current.add(wall1);
        const wall2 = new THREE.Mesh(horizontalWallGeom, wallMat); wall2.position.set(x, 6, z + radiusZ); sceneRef.current.add(wall2);
        
        // Vertical Walls
        const verticalWallGeom = new THREE.BoxGeometry(0.2, 12, depth);
        const wall3 = new THREE.Mesh(verticalWallGeom, wallMat); wall3.position.set(x - radiusX, 6, z); sceneRef.current.add(wall3);
        const wall4 = new THREE.Mesh(verticalWallGeom, wallMat); wall4.position.set(x + radiusX, 6, z); sceneRef.current.add(wall4);

        const light = new THREE.PointLight(color, 2, Math.max(width, depth) * 2);
        light.position.set(x, 5, z);
        sceneRef.current.add(light);
    };

    const renderMemoryObjects = () => {
        const scene = sceneRef.current;
        interactiveObjects.current.forEach(obj => {
            scene.remove(obj);
            if (obj.userData.floorLabel) scene.remove(obj.userData.floorLabel);
        });
        interactiveObjects.current = [];

        memories.forEach((memory, index) => {
            const memoryObject = createMemoryObject(memory, index);
            if (memoryObject) {
                scene.add(memoryObject);
                interactiveObjects.current.push(memoryObject);

                const floorLabel = createFloorLabel(memory.title || 'Memory', memoryObject.position.x, memoryObject.position.z);
                scene.add(floorLabel);
                memoryObject.userData.floorLabel = floorLabel;
            }
        });
    };

    const createMemoryObject = (memory, index) => {
        const type = memory.memory?.type || memory.object_type || 'default';
        const roomName = memory.room?.name || 'Work Space';
        const roomBound = roomBounds.current[roomName] || Object.values(roomBounds.current)[0] || { centerX: 0, centerZ: 0 };

        const x = memory.position?.x !== undefined ? (roomBound.centerX + memory.position.x) : (roomBound.centerX + (Math.random() - 0.5) * 30);
        const y = memory.position?.y !== undefined ? memory.position.y : (2 + Math.random() * 5);
        const z = memory.position?.z !== undefined ? (roomBound.centerZ + memory.position.z) : (roomBound.centerZ + (Math.random() - 0.5) * 30);

        // --- PREMIUM CRYSTAL SHARD MESH (ENLARGED) ---
        // Increased radius from 2.0 to 5.0 for better visibility and clicking
        const geometry = new THREE.IcosahedronGeometry(5.0, 0); 
        
        // Define Brand Shard Palette
        const shardColors = {
            email: 0x3b82f6,    // Etheric Blue
            music: 0x10b981,    // Resonance Green
            photo: 0xf5a623,    // Temporal Gold
            default: 0x6366f1   // Archival Indigo
        };
        const color = shardColors[type] || shardColors.default;

        // Stable-Premium Material (High-Performance Standard Material)
        const material = new THREE.MeshStandardMaterial({
            color: color,
            metalness: 0.9,
            roughness: 0.1,
            transparent: true,
            opacity: 0.85, // Increased opacity for better visibility
            emissive: color,
            emissiveIntensity: 1.5,
        });

        const shard = new THREE.Mesh(geometry, material);
        shard.position.set(x, y, z);
        shard.castShadow = true;
        shard.userData = { memory, type };

        // ADD GLOWING OVERLAY (Wireframe - ENLARGED)
        const wireGeometry = new THREE.IcosahedronGeometry(5.2, 0);
        const wireMaterial = new THREE.MeshBasicMaterial({ 
            color: color, 
            wireframe: true, 
            transparent: true, 
            opacity: 0.3 
        });
        const glow = new THREE.Mesh(wireGeometry, wireMaterial);
        shard.add(glow);
        shard.userData.glow = glow;

        return shard;
    };

    const createFloorLabel = (text, x, z) => {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');
        
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.beginPath();
        ctx.roundRect(0, 0, 512, 128, 64);
        ctx.fill();
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        ctx.font = '500 32px "Outfit", sans-serif';
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text.toUpperCase(), 256, 64);
        
        const texture = new THREE.CanvasTexture(canvas);
        const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, opacity: 0.8 });
        const geom = new THREE.PlaneGeometry(7, 1.75);
        const plane = new THREE.Mesh(geom, material);
        
        plane.rotation.x = -Math.PI / 2;
        plane.position.set(x, 0.05, z);
        return plane;
    };

    const createCharacter = () => {
        const charGroup = new THREE.Group();
        
        // Torso: Radiant White + Gold Mix (LARGER)
        const torsoGeom = new THREE.IcosahedronGeometry(1.0, 1); // Increased from 0.6
        const torsoMat = new THREE.MeshStandardMaterial({ 
            color: 0xFFFFFF, // Radiant White
            metalness: 1, 
            roughness: 0.05,
            emissive: 0xD4AF37, // Gold Glow
            emissiveIntensity: 1.5 // Very Bright
        });
        const torso = new THREE.Mesh(torsoGeom, torsoMat);
        torso.position.y = 1.5;
        charGroup.add(torso);

        // Core: Pure Gold Pulsing Orb
        const coreGeom = new THREE.SphereGeometry(0.4, 32, 32);
        const coreMat = new THREE.MeshBasicMaterial({ color: 0xD4AF37 });
        const core = new THREE.Mesh(coreGeom, coreMat);
        core.position.y = 1.5;
        charGroup.add(core);

        // Head: Floating Pure White Sphere
        const headGeom = new THREE.SphereGeometry(0.5, 32, 32); // Increased from 0.35
        const headMat = new THREE.MeshStandardMaterial({ 
            color: 0xFFFFFF,
            metalness: 0, 
            roughness: 0,
            emissive: 0xFFFFFF,
            emissiveIntensity: 2.0
        });
        const head = new THREE.Mesh(headGeom, headMat);
        head.position.y = 3.0;
        charGroup.add(head);

        // Visor: Glowing White/Silver
        const visorGeom = new THREE.BoxGeometry(0.4, 0.05, 0.2);
        const visorMat = new THREE.MeshStandardMaterial({ 
            color: 0xffffff, 
            emissive: 0xffffff, 
            emissiveIntensity: 2 
        });
        const visor = new THREE.Mesh(visorGeom, visorMat);
        visor.position.set(0, 2.2, 0.25);
        charGroup.add(visor);

        // Floating Support Ring: White/Silver torrus
        const ringGeom = new THREE.TorusGeometry(0.8, 0.02, 16, 100);
        const ringMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1 });
        const ring = new THREE.Mesh(ringGeom, ringMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 0.5;
        charGroup.add(ring);

        sceneRef.current.add(charGroup);
        characterRef.current = charGroup;

        // Add a subtle point light to the character
        const charLight = new THREE.PointLight(0xD4AF37, 2, 5);
        charLight.position.y = 2;
        charGroup.add(charLight);
    };

    const addControls = () => {
        const canvas = rendererRef.current.domElement;
        let mouseDownPos = { x: 0, y: 0 };
        
        window.addEventListener('keydown', e => keysRef.current[e.code] = true);
        window.addEventListener('keyup', e => keysRef.current[e.code] = false);
        
        canvas.addEventListener('mousedown', (e) => {
            isDragging.current = true;
            setCursorStyle('grabbing');
            
            // Capture start position for click threshold
            mouseDownPos = { x: e.clientX, y: e.clientY };
            
            // Update mouseRef immediately so "no-move" clicks work
            const rect = canvas.getBoundingClientRect();
            mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        });

        window.addEventListener('mouseup', (e) => {
            isDragging.current = false;
            setCursorStyle('grab');
        });

        // ZOOM Support - Increased for massive world
        window.addEventListener('wheel', (e) => {
            targetZoomDistance.current = Math.max(5, Math.min(150, targetZoomDistance.current + e.deltaY * 0.1));
        });

        canvas.addEventListener('mousemove', (e) => {
            // Mouse Raycast for Hover Cursor
            const rect = canvas.getBoundingClientRect();
            mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

            if (isDragging.current) {
                targetRotation.current.horizontal -= e.movementX * 0.005;
                targetRotation.current.vertical = Math.max(0.1, Math.min(1.4, targetRotation.current.vertical + e.movementY * 0.005));
            }
        });

        // Interaction: Click to Select with Drag Protection
        canvas.addEventListener('click', (e) => {
            // Check if mouse moved significantly (more than 5px)
            const moveX = Math.abs(e.clientX - mouseDownPos.x);
            const moveY = Math.abs(e.clientY - mouseDownPos.y);
            if (moveX > 5 || moveY > 5) return; // It was a drag, not a click

            // Ensure mouseRef is perfectly aligned with current click (for touch/tap emulation)
            const rect = canvas.getBoundingClientRect();
            mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

            raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
            // Use recursive: true to catch glow children as well
            const intersects = raycasterRef.current.intersectObjects(interactiveObjects.current, true);
            if (intersects.length > 0 && onObjectClick) {
                // Return the memory data from the parent shard (if glow was clicked)
                const object = intersects[0].object;
                const memoryData = object.userData.memory || object.parent?.userData.memory;
                if (memoryData) {
                    onObjectClick(memoryData);
                }
            }
        });
    };

    const updateCamera = () => {
        const c = cameraRef.current;
        const char = characterRef.current;
        
        // Smooth Damping
        cameraRotation.current.horizontal += (targetRotation.current.horizontal - cameraRotation.current.horizontal) * 0.1;
        cameraRotation.current.vertical += (targetRotation.current.vertical - cameraRotation.current.vertical) * 0.1;
        zoomDistance.current += (targetZoomDistance.current - zoomDistance.current) * 0.1;

        const dist = zoomDistance.current;
        const rot = cameraRotation.current;
        
        c.position.x = char.position.x + dist * Math.sin(rot.horizontal) * Math.cos(rot.vertical);
        c.position.y = char.position.y + dist * Math.sin(rot.vertical) + 5;
        c.position.z = char.position.z + dist * Math.cos(rot.horizontal) * Math.cos(rot.vertical);
        c.lookAt(char.position.x, char.position.y + 2, char.position.z);
    };

    const animate = () => {
        frameId.current = requestAnimationFrame(animate);
        const time = Date.now() * 0.001;
        updateMovement();
        
        // Check Hover for Cursor
        raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);
        const intersects = raycasterRef.current.intersectObjects(interactiveObjects.current, true);
        if (!isDragging.current) {
            setCursorStyle(intersects.length > 0 ? 'pointer' : 'grab');
        }

        // Character Animations (Floating effects)
        if (characterRef.current) {
            const char = characterRef.current;
            char.children[1].position.y = 2.2 + Math.sin(time * 2) * 0.1; // Head bob
            char.children[0].rotation.y += 0.01; // Torso spin
            char.children[3].rotation.z += 0.02; // Ring spin
            char.children[3].position.y = 0.5 + Math.sin(time * 3) * 0.05; // Ring bob
        }

        interactiveObjects.current.forEach((obj, i) => {
            const distance = obj.position.distanceTo(characterRef.current.position);
            
            // 1. Hover Bobbing & Rotation
            obj.position.y = 2.5 + Math.sin(time + i) * 0.3;
            obj.rotation.y += 0.005;
            
            // 2. Proximity-Based Label Visibility
            // Labels fade in when the player is within 30 units
            if (obj.userData.floorLabel) {
                const labelOpacity = Math.max(0, 1 - (distance / 35));
                obj.userData.floorLabel.material.opacity = labelOpacity;
                obj.userData.floorLabel.visible = labelOpacity > 0.1;
                // Subtle scale pulse for labels when very close
                const labelScale = 1 + Math.max(0, (1 - (distance / 15)) * 0.2);
                obj.userData.floorLabel.scale.set(labelScale, labelScale, labelScale);
            }

            // 3. Shard Glow Animation
            if (obj.userData.glow) {
                obj.userData.glow.rotation.y -= 0.01;
                obj.userData.glow.rotation.x += 0.005;
                obj.userData.glow.material.opacity = 0.1 + Math.sin(time * 2 + i) * 0.1;
            }
            
            // 4. Focus Magnification
            if (focusedMemory === obj.userData.memory) {
                obj.scale.setScalar(1.2 + Math.sin(time * 5) * 0.05);
                if (obj.userData.glow) obj.userData.glow.material.opacity = 0.5;
            } else {
                obj.scale.setScalar(1);
            }
        });

        // Focus logic (Center-view based)
        const direction = new THREE.Vector3(0,0,-1).applyQuaternion(characterRef.current.quaternion);
        const focusRay = new THREE.Raycaster(characterRef.current.position.clone().add(new THREE.Vector3(0,1.5,0)), direction);
        const focusIntersects = focusRay.intersectObjects(interactiveObjects.current);
        if (focusIntersects.length > 0) {
            setFocusedMemory(focusIntersects[0].object.userData.memory);
        } else {
            setFocusedMemory(null);
        }

        rendererRef.current.render(sceneRef.current, cameraRef.current);
    };

    const updateMovement = () => {
        if (!characterRef.current) return;
        const speed = 0.5;
        const char = characterRef.current;
        let moved = false;
        
        const fX = -Math.sin(targetRotation.current.horizontal);
        const fZ = -Math.cos(targetRotation.current.horizontal);
        const rX = -Math.cos(targetRotation.current.horizontal);
        const rZ = Math.sin(targetRotation.current.horizontal);

        if (keysRef.current['KeyW'] || keysRef.current['ArrowUp']) { char.position.x += fX * speed; char.position.z += fZ * speed; moved = true; }
        if (keysRef.current['KeyS'] || keysRef.current['ArrowDown']) { char.position.x -= fX * speed; char.position.z -= fZ * speed; moved = true; }
        if (keysRef.current['KeyA'] || keysRef.current['ArrowLeft']) { char.position.x += rX * speed; char.position.z += rZ * speed; moved = true; }
        if (keysRef.current['KeyD'] || keysRef.current['ArrowRight']) { char.position.x -= rX * speed; char.position.z -= rZ * speed; moved = true; }

        if (moved) {
            char.rotation.y = Math.atan2(fX, fZ);
            
            // Sync Minimap Position
            setPlayerPos({ x: char.position.x, z: char.position.z });

            // Room detection logic...
            Object.entries(roomBounds.current).forEach(([name, b]) => {
                if (char.position.x > b.minX && char.position.x < b.maxX && char.position.z > b.minZ && char.position.z < b.maxZ) {
                    setCurrentRoom(name);
                }
            });
        }
        updateCamera();
    };

    const handleResize = () => {
        const w = mountRef.current.clientWidth;
        const h = mountRef.current.clientHeight;
        cameraRef.current.aspect = w / h;
        cameraRef.current.updateProjectionMatrix();
        rendererRef.current.setSize(w, h);
    };

    const cleanup = () => {
        cancelAnimationFrame(frameId.current);
        window.removeEventListener('resize', handleResize);
        if (rendererRef.current && mountRef.current) mountRef.current.removeChild(rendererRef.current.domElement);
    };

    return (
        <div ref={mountRef} className="w-full h-full relative" style={{ cursor: cursorStyle }}>
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950 z-50 text-white font-light tracking-widest">
                    RESTORING ARCHIVE SECTORS...
                </div>
            )}
            
            {/* Navigational Overlays */}
            <Minimap rooms={rooms} playerPos={playerPos} />
            <OracleHUD isOpen={oracleOpen} onClose={() => setOracleOpen(false)} />

            {/* HUD: Room Intel */}
            <div className="absolute top-10 left-10 z-10 pointer-events-none">
                <div className="flex items-center space-x-3 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shadow-[0_0_10px_#D4AF37]"></div>
                    <div className="text-[10px] text-[#D4AF37] uppercase tracking-[0.5em] font-bold opacity-60">Aetheric Sector</div>
                </div>
                <div className="text-4xl font-bold text-white tracking-tighter uppercase tabular-nums">
                    {currentRoom}
                </div>
            </div>

            {/* Audio Toggle Button */}
            <button 
                onClick={toggleAudio}
                className="absolute bottom-28 left-10 z-30 p-4 bg-white/5 hover:bg-white/10 text-[#D4AF37] rounded-full border border-white/10 shadow-2xl transition-all transform hover:scale-110 flex items-center gap-2 group"
                title={isAudioEnabled ? "Silence Resonance" : "Activate Atmospheric Resonance"}
            >
                <svg className={`w-6 h-6 ${isAudioEnabled ? 'animate-pulse' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
                <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.2em] pl-0 group-hover:pl-2">
                    {isAudioEnabled ? "Archive Hum Active" : "Ambient Resonance Off"}
                </span>
            </button>

            {/* Oracle Toggle Button */}
            <button 
                onClick={() => setOracleOpen(!oracleOpen)}
                className="absolute bottom-10 left-10 z-30 p-4 bg-[#D4AF37] hover:bg-[#B8860B] text-black rounded-full shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all transform hover:scale-110 flex items-center gap-2 group"
            >
                <svg className="w-6 h-6 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap text-[10px] font-bold uppercase tracking-widest pl-0 group-hover:pl-2">
                    Consult Oracle
                </span>
            </button>

            {/* Bottom HUD: Dynamic Interaction */}
            <div className={`absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-xl transition-all duration-700 pointer-events-none ${focusedMemory ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}`}>
                {focusedMemory && (
                    <div className="mx-6 p-1 bg-white/5 backdrop-blur-3xl rounded-[2.5rem] border border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] group">
                        <div className="p-8 bg-[#0B1120]/90 rounded-[2.3rem] border border-white/5 relative overflow-hidden">
                            {/* Decorative Gold Accent */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 blur-3xl -mr-16 -mt-16"></div>
                            
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center space-x-4">
                                    <div className={`w-2 h-2 rounded-full cursor-pointer shadow-[0_0_15px_currentColor] animate-pulse ${
                                        focusedMemory.type === 'email' ? 'text-blue-400 bg-blue-400' :
                                        focusedMemory.type === 'music' ? 'text-emerald-400 bg-emerald-400' : 'text-[#D4AF37] bg-[#D4AF37]'
                                    }`}></div>
                                    <div className="text-[10px] text-white/50 uppercase tracking-[0.4em] font-bold">{focusedMemory.type || 'ARCHIVE'} TRACE</div>
                                </div>
                                <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[8px] text-white/30 font-bold uppercase tracking-widest">
                                    Resonance Active
                                </div>
                            </div>
                            
                            <h3 className="text-3xl font-bold text-white mb-3 tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">{focusedMemory.title}</h3>
                            <p className="text-sm text-slate-400 font-light line-clamp-2 leading-relaxed italic">
                                "{focusedMemory.description || focusedMemory.content || 'No perceptual data recorded for this shard.'}"
                            </p>
                            
                            <div className="mt-6 flex items-center justify-center font-bold uppercase tracking-[0.3em] text-[9px] text-[#D4AF37] group-hover:animate-pulse">
                                <svg className="w-3 h-3 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Inspect Deep Record
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Premium RETICLE */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none">
                <div className="relative w-12 h-12">
                    <div className="absolute inset-0 border border-white/10 rounded-full animate-[spin_10s_linear_infinite]"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-white/40 rounded-full"></div>
                </div>
            </div>
        </div>
    );
}
