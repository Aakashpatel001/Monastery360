import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import A-Frame to avoid SSR issues
const AFrameScene = dynamic(() => import('./AFrameScene'), { ssr: false });

export default function HeritageLens({ monastery, onClose }) {
    const [mode, setMode] = useState('vr'); // 'vr' or 'ar'
    const [showInfo, setShowInfo] = useState(false);
    const [isScanning, setIsScanning] = useState(false);
    const [scanComplete, setScanComplete] = useState(false);
    const [audioEnabled, setAudioEnabled] = useState(false);

    const handleScan = () => {
        setIsScanning(true);
        setScanComplete(false);
        // Simulate scanning process
        setTimeout(() => {
            setIsScanning(false);
            setScanComplete(true);
            setShowInfo(true);
        }, 3000);
    };

    const toggleAudio = () => {
        setAudioEnabled(!audioEnabled);
        // In a real app, this would play/pause an audio track
    };

    return (
        <div className="fixed inset-0 z-50 bg-black">
            {/* Header Controls */}
            <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/90 to-transparent p-4 flex justify-between items-start">
                <div>
                    <h2 className="text-white text-xl font-bold shadow-black drop-shadow-md">
                        <i className="fas fa-cube mr-2 text-[var(--secondary)]"></i>
                        Heritage Lens
                    </h2>
                    <p className="text-gray-300 text-sm">{monastery?.name}</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={toggleAudio}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${audioEnabled ? 'bg-[var(--secondary)] text-black' : 'bg-black/50 text-white hover:bg-black/70'
                            }`}
                        title={audioEnabled ? "Mute Audio" : "Enable Audio Guide"}
                    >
                        <i className={`fas fa-${audioEnabled ? 'volume-up' : 'volume-mute'}`}></i>
                    </button>
                    <button
                        onClick={onClose}
                        className="w-10 h-10 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center transition-colors"
                    >
                        <i className="fas fa-times"></i>
                    </button>
                </div>
            </div>

            {/* Mode Toggle & Scan */}
            <div className="absolute top-20 left-4 z-10 flex flex-col gap-3">
                <div className="bg-black/60 backdrop-blur-sm rounded-lg p-1 flex flex-col gap-1">
                    <button
                        onClick={() => setMode('vr')}
                        className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors flex items-center ${mode === 'vr'
                            ? 'bg-[var(--primary)] text-white'
                            : 'text-gray-300 hover:bg-white/10'
                            }`}
                    >
                        <i className="fas fa-vr-cardboard mr-2"></i>
                        VR Mode
                    </button>
                </div>

                <button
                    onClick={handleScan}
                    disabled={isScanning}
                    className={`px-4 py-3 rounded-lg font-bold shadow-lg transition-all flex items-center justify-center ${isScanning
                        ? 'bg-yellow-500/80 text-black cursor-wait'
                        : 'bg-[var(--secondary)] text-[var(--dark)] hover:bg-yellow-400'
                        }`}
                >
                    <i className={`fas ${isScanning ? 'fa-spinner fa-spin' : 'fa-search-location'} mr-2`}></i>
                    {isScanning ? 'Scanning...' : 'Scan Area'}
                </button>
            </div>

            {/* A-Frame Scene */}
            <div className="w-full h-full relative">
                <AFrameScene monastery={monastery} mode={mode} />

                {/* Scanning Effect Overlay */}
                {isScanning && (
                    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                        <div className="w-full h-1 bg-[var(--secondary)] shadow-[0_0_15px_rgba(255,215,0,0.8)] absolute top-0 animate-scan-line"></div>
                        <div className="absolute inset-0 border-2 border-[var(--secondary)] opacity-50 m-8 rounded-lg"></div>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[var(--secondary)] font-mono text-xl font-bold tracking-widest animate-pulse">
                            ANALYZING STRUCTURE...
                        </div>
                    </div>
                )}
            </div>

            {/* Info Panel */}
            {(showInfo || scanComplete) && (
                <div className="absolute bottom-16 left-4 right-4 md:left-auto md:right-4 md:w-80 md:bottom-20 z-20 animate-fade-in-up">
                    <div className="bg-black/80 backdrop-blur-md text-white p-6 rounded-xl border border-gray-700 shadow-2xl">
                        <div className="flex justify-between items-start mb-3">
                            <h3 className="text-xl font-bold text-[var(--secondary)]">
                                {scanComplete ? 'Artifacts Detected' : `About ${monastery?.name}`}
                            </h3>
                            <button onClick={() => { setShowInfo(false); setScanComplete(false); }} className="text-gray-400 hover:text-white">
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        {scanComplete ? (
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 bg-white/10 p-2 rounded-lg">
                                    <div className="w-10 h-10 bg-[var(--primary)] rounded-full flex items-center justify-center text-white">
                                        <i className="fas fa-om"></i>
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm">Ancient Mural</p>
                                        <p className="text-xs text-gray-400">17th Century • Wall Painting</p>
                                    </div>
                                    <button className="ml-auto text-[var(--secondary)] text-sm font-semibold">View</button>
                                </div>
                                <div className="flex items-center gap-3 bg-white/10 p-2 rounded-lg">
                                    <div className="w-10 h-10 bg-[var(--primary)] rounded-full flex items-center justify-center text-white">
                                        <i className="fas fa-scroll"></i>
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm">Sacred Text</p>
                                        <p className="text-xs text-gray-400">Tibetan Script • Preserved</p>
                                    </div>
                                    <button className="ml-auto text-[var(--secondary)] text-sm font-semibold">Read</button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <p className="text-sm text-gray-300 mb-4 leading-relaxed">{monastery?.description}</p>
                                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-gray-400">
                                    <div><strong className="text-gray-200">Founded:</strong> 1700s</div>
                                    <div><strong className="text-gray-200">Style:</strong> Tibetan</div>
                                    <div><strong className="text-gray-200">Altitude:</strong> 1500m</div>
                                    <div><strong className="text-gray-200">Entry:</strong> Free</div>
                                </div>
                            </>
                        )}

                        <div className="mt-4 pt-3 border-t border-gray-700 flex justify-between items-center">
                            <span className="text-xs text-gray-500">
                                <i className="fas fa-info-circle mr-1"></i>
                                Point camera at structures
                            </span>
                            <button className="text-[var(--secondary)] text-sm hover:underline">More Details</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Bottom Instructions */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white px-6 py-2 rounded-full text-xs font-medium tracking-wide border border-white/10">
                {mode === 'vr' ? 'DRAG TO LOOK AROUND' : 'POINT CAMERA AT MONASTERY'}
            </div>

            <style jsx>{`
                @keyframes scan-line {
                    0% { top: 0%; opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { top: 100%; opacity: 0; }
                }
                .animate-scan-line {
                    animation: scan-line 2s linear infinite;
                }
                .cursor-wait {
                    cursor: wait;
                }
            `}</style>
        </div>
    );
}
