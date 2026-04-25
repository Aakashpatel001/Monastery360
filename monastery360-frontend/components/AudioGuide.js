import React, { useState } from 'react';

const LANGUAGES = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'Hindi' },
    { code: 'ne', name: 'Nepali' },
    { code: 'bo', name: 'Tibetan' }
];

export default function AudioGuide() {
    const [selectedLanguage, setSelectedLanguage] = useState('en');
    const [playing, setPlaying] = useState(false);

    const handlePlay = () => {
        setPlaying(!playing);
        // In real implementation, this would play audio
        console.log(`Playing audio in ${selectedLanguage}`);
    };

    return (
        <div className="bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] rounded-xl shadow-lg p-6 text-white">
            <h3 className="text-2xl font-bold mb-4">Audio Guide</h3>
            <p className="mb-6 opacity-90">
                Choose language and play narrated walkthroughs.
            </p>

            <div className="space-y-4">
                {/* Language Selector */}
                <div>
                    <label className="block text-sm font-semibold mb-2">Select Language</label>
                    <select
                        value={selectedLanguage}
                        onChange={(e) => setSelectedLanguage(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-20 border border-white border-opacity-30 text-white focus:outline-none focus:border-[var(--secondary)]"
                    >
                        {LANGUAGES.map((lang) => (
                            <option key={lang.code} value={lang.code} className="text-gray-800">
                                {lang.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Play Button */}
                <button
                    onClick={handlePlay}
                    className="w-full bg-[var(--secondary)] text-[var(--dark)] py-4 rounded-lg font-semibold hover:bg-[var(--light)] transition-colors duration-300 flex items-center justify-center gap-3"
                >
                    <i className={`fas ${playing ? 'fa-pause' : 'fa-play'} text-xl`}></i>
                    <span>{playing ? 'Pause Guide' : 'Play Sample'}</span>
                </button>

                {/* Progress Bar (when playing) */}
                {playing && (
                    <div className="space-y-2">
                        <div className="w-full bg-white bg-opacity-20 rounded-full h-2">
                            <div className="bg-[var(--secondary)] h-2 rounded-full w-1/3 transition-all duration-300"></div>
                        </div>
                        <div className="flex justify-between text-sm opacity-75">
                            <span>0:45</span>
                            <span>2:30</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
