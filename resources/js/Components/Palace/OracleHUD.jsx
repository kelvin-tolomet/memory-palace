import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

const OracleHUD = ({ isOpen, onClose }) => {
    const [query, setQuery] = useState('');
    const [messages, setMessages] = useState([
        { role: 'oracle', text: 'I am the Aetheric Oracle. Seek and you shall find resonance in your memories. What do you wish to know?' }
    ]);
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!query.trim() || loading) return;

        const userMsg = query.trim();
        setQuery('');
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setLoading(true);

        try {
            const response = await axios.post('/api/v1/oracle/query', { query: userMsg });
            setMessages(prev => [...prev, { 
                role: 'oracle', 
                text: response.data.answer,
                thoughts: response.data.thought_process
            }]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'oracle', text: 'Resonance error. The Aetheric connection is weak. Please try again.' }]);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed bottom-24 left-8 w-96 max-h-[500px] flex flex-col bg-[#020617]/90 backdrop-blur-xl border border-[#D4AF37]/30 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] z-50 overflow-hidden animate-fadeIn">
            {/* Header */}
            <div className="p-4 border-b border-[#D4AF37]/20 flex justify-between items-center bg-gradient-to-r from-[#1E3A8A]/20 to-transparent">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse shadow-[0_0_10px_#D4AF37]"></div>
                    <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.3em]">Aetheric Oracle</span>
                </div>
                <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[300px] scrollbar-hide">
                {messages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                            msg.role === 'user' 
                                ? 'bg-[#D4AF37] text-black font-medium' 
                                : 'bg-white/5 border border-white/10 text-slate-200'
                        }`}>
                            {msg.text}
                            {msg.thoughts && (
                                <div className="mt-2 pt-2 border-t border-white/5 text-[9px] text-slate-500 italic">
                                    {msg.thoughts}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-white/5 border border-white/10 p-3 rounded-2xl">
                            <div className="flex gap-1">
                                <div className="w-1 h-1 bg-[#D4AF37] rounded-full animate-bounce"></div>
                                <div className="w-1 h-1 bg-[#D4AF37] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                <div className="w-1 h-1 bg-[#D4AF37] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 border-t border-[#D4AF37]/20 bg-slate-950/50">
                <div className="relative">
                    <input 
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Inquire of the records..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#D4AF37]/50 transition-all font-light"
                    />
                    <button 
                        type="submit"
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#D4AF37] hover:scale-110 transition-transform"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </form>
        </div>
    );
};

export default OracleHUD;
