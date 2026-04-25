import React from 'react';
import { shareVRTour } from '../lib/shareUtils';

export default function Modal360({ isOpen, onClose, monastery }) {
    if (!isOpen || !monastery) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-[2000] flex items-center justify-center p-4">
            <div className="bg-[var(--light)] rounded-xl overflow-hidden max-w-5xl w-full max-h-[90vh] flex flex-col">
                {/* Modal Header */}
                <div className="bg-[var(--primary)] text-[var(--light)] px-6 py-4 flex justify-between items-center">
                    <h3 className="text-2xl font-bold m-0">{monastery.name} — 360° Experience</h3>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => shareVRTour(monastery)}
                            title="Share this VR Tour"
                            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors"
                        >
                            <i className="fas fa-share-alt"></i>
                            <span className="hidden sm:inline">Share Tour</span>
                        </button>
                        <button
                            onClick={onClose}
                            className="text-[var(--light)] text-3xl hover:text-[var(--secondary)] transition-colors duration-300 bg-transparent border-none cursor-pointer"
                        >
                            ×
                        </button>
                    </div>
                </div>

                {/* Modal Body */}
                <div className="p-6 flex-1 overflow-auto">
                    <div className="relative w-full h-[70vh] bg-gray-900 rounded-lg overflow-hidden">
                        <iframe
                            title="360-view"
                            srcDoc={`
                                <!DOCTYPE html>
                                <html>
                                <head>
                                    <meta name="viewport" content="width=device-width, initial-scale=1">
                                    <script src="https://aframe.io/releases/1.4.0/aframe.min.js"></script>
                                    <style>html,body{margin:0;height:100%;background:#000}</style>
                                </head>
                                <body>
                                    <a-scene embedded vr-mode-ui="enabled: true">
                                        <a-sky src="${monastery.panorama}" rotation="0 -90 0"></a-sky>
                                    </a-scene>
                                </body>
                                </html>
                            `}
                            className="w-full h-full border-0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; xr-spatial-tracking"
                        />
                    </div>

                    {/* Monastery Info */}
                    <div className="mt-6">
                        <h4 className="text-xl font-bold mb-2">{monastery.name}</h4>
                        <p className="text-gray-700">{monastery.description}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

