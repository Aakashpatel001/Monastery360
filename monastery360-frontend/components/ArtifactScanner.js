import React from 'react';

export default function ArtifactScanner({ onClose }) {
    return (
        <div className="fixed inset-0 z-50 bg-black/90 text-white flex flex-col items-center justify-center p-4">
            <div className="bg-gray-800 p-8 rounded-xl max-w-md w-full text-center relative border border-gray-700 shadow-2xl">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                >
                    <i className="fas fa-times text-xl"></i>
                </button>

                <div className="w-20 h-20 bg-[var(--primary)] rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                    <i className="fas fa-search-location text-4xl"></i>
                </div>

                <h2 className="text-2xl font-bold mb-2">Artifact Scanner</h2>
                <p className="text-gray-400 mb-6">
                    Point your camera at artifacts to identify them. This feature is currently in simulation mode.
                </p>

                <button
                    onClick={onClose}
                    className="bg-[var(--secondary)] text-white px-6 py-2 rounded-lg font-semibold hover:bg-yellow-600 transition-colors w-full"
                >
                    Close Scanner
                </button>
            </div>
        </div>
    );
}
