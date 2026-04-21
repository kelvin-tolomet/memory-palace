import React, { useState } from 'react';

export default function GlobalGuide() {
    const [isOpen, setIsOpen] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    const steps = [
        {
            title: '👋 Welcome to Your Palace',
            icon: '🏰',
            content: 'Your digital life is about to become a 3D sanctuary. We turn your emails, photos, and music into physical objects you can walk through.',
        },
        {
            title: '🔗 Step 1: Connect',
            icon: '⚙️',
            content: 'First, visit the Settings page. Connect your Google account (Gmail, Photos) and Spotify to provide the raw materials for your palace.',
        },
        {
            title: '🔄 Step 2: Sync',
            icon: '✨',
            content: 'Once connected, click "Sync Memories". Our AI will organize your data into Personal and Work rooms based on their content.',
        },
        {
            title: '🕹️ Step 3: Explore',
            icon: '🎮',
            content: 'Enter the Palace! Use WASD to walk. Drag your mouse to look around smoothly. Use the Scroll Wheel to zoom in for extreme close-ups of your digital artifacts.',
        },
        {
            title: '📸 Step 4: Relive',
            icon: '🎯',
            content: 'Notice the premium floor-projected labels. Click any memory object to reveal the "Full Story"—emails, music players, and actual high-res photos.',
        },
    ];

    const nextStep = () => setCurrentStep((prev) => Math.min(steps.length - 1, prev + 1));
    const prevStep = () => setCurrentStep((prev) => Math.max(0, prev - 1));

    return (
        <div className="fixed bottom-6 right-6 z-[100]">
            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 bg-gradient-to-r from-[#1E3A8A] to-[#D4AF37] rounded-full shadow-2xl flex items-center justify-center text-2xl hover:scale-110 transition-transform border-2 border-white/20"
                title="Your Journey Guide"
            >
                {isOpen ? '✕' : 'ℹ️'}
            </button>

            {/* Guide Panel */}
            {isOpen && (
                <div className="absolute bottom-16 right-0 w-80 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-[#D4AF37]/30 overflow-hidden animate-fadeIn flex flex-col">
                    <div className="p-4 bg-gradient-to-r from-[#1E3A8A] to-[#162d6b] text-white flex justify-between items-center">
                        <h3 className="font-bold text-lg flex items-center">
                            Journey Guide
                        </h3>
                        <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                            {currentStep + 1} / {steps.length}
                        </span>
                    </div>

                    <div className="p-6 text-center space-y-4">
                        <div className="text-5xl animate-bounce mb-4">{steps[currentStep].icon}</div>
                        <h4 className="font-bold text-xl text-[#1E3A8A]">{steps[currentStep].title}</h4>
                        <p className="text-sm text-gray-600 leading-relaxed min-h-[80px]">
                            {steps[currentStep].content}
                        </p>
                    </div>

                    {/* Progress Dots */}
                    <div className="flex justify-center space-x-1 pb-2">
                        {steps.map((_, i) => (
                            <div 
                                key={i} 
                                className={`h-1.5 rounded-full transition-all ${i === currentStep ? 'w-6 bg-[#D4AF37]' : 'w-1.5 bg-gray-200'}`}
                            />
                        ))}
                    </div>

                    <div className="p-4 bg-gray-50 flex justify-between">
                        <button
                            onClick={prevStep}
                            disabled={currentStep === 0}
                            className={`px-4 py-2 text-sm font-bold rounded-lg transition-colors ${currentStep === 0 ? 'text-gray-300' : 'text-[#1E3A8A] hover:bg-white border border-gray-200'}`}
                        >
                            Back
                        </button>
                        
                        {currentStep < steps.length - 1 ? (
                            <button
                                onClick={nextStep}
                                className="px-6 py-2 bg-gradient-to-r from-[#1E3A8A] to-[#D4AF37] text-white rounded-lg text-sm font-bold shadow-md hover:opacity-90 transition-opacity"
                            >
                                Next
                            </button>
                        ) : (
                            <button
                                onClick={() => setIsOpen(false)}
                                className="px-6 py-2 bg-green-600 text-white rounded-lg text-sm font-bold shadow-md hover:bg-green-700 transition-colors"
                            >
                                Got it!
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
