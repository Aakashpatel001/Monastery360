import React, { useState, useEffect } from 'react';

export default function InstallPrompt() {
    const [deferredPrompt, setDeferredPrompt] = useState(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handler = (e) => {
            // Prevent the mini-infobar from appearing on mobile
            e.preventDefault();
            // Stash the event so it can be triggered later.
            setDeferredPrompt(e);
            // Update UI notify the user they can install the PWA
            setIsVisible(true);
        };

        window.addEventListener('beforeinstallprompt', handler);

        return () => {
            window.removeEventListener('beforeinstallprompt', handler);
        };
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;

        // Show the install prompt
        deferredPrompt.prompt();

        // Wait for the user to respond to the prompt
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`User response to the install prompt: ${outcome}`);

        // We've used the prompt, so verify it can't be used again
        setDeferredPrompt(null);
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-4 left-4 right-4 z-50 bg-[var(--primary)] text-white p-4 rounded-lg shadow-xl flex items-center justify-between animate-fade-in-up">
            <div className="flex items-center">
                <div className="bg-white p-2 rounded-full mr-3">
                    <img src="/icons/icon-192x192.png" alt="App Icon" className="w-8 h-8" onError={(e) => e.target.style.display = 'none'} />
                </div>
                <div>
                    <h3 className="font-bold text-lg">Install Monastery360</h3>
                    <p className="text-sm opacity-90">Add to your home screen for offline access</p>
                </div>
            </div>
            <div className="flex gap-2">
                <button
                    onClick={() => setIsVisible(false)}
                    className="px-3 py-1 text-sm font-medium hover:bg-white/10 rounded"
                >
                    Not now
                </button>
                <button
                    onClick={handleInstallClick}
                    className="px-4 py-2 bg-white text-[var(--primary)] font-bold rounded shadow hover:bg-gray-100 transition-colors"
                >
                    Install
                </button>
            </div>
        </div>
    );
}
