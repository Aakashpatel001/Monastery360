import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import DirectionsModal from './DirectionsModal';

// Dynamically import map to avoid SSR issues
const LeafletMap = dynamic(() => import('./LeafletMap'), { ssr: false });

export default function InteractiveMapSection({ monasteries, selected, onSelectMonastery, onOpen360 }) {
    const [directionsOpen, setDirectionsOpen] = useState(false);
    const [selectedForDirections, setSelectedForDirections] = useState(null);

    const handleGetDirections = (monastery) => {
        setSelectedForDirections(monastery);
        setDirectionsOpen(true);
    };

    const handleCloseDirections = () => {
        setDirectionsOpen(false);
        setSelectedForDirections(null);
    };

    return (
        <section id="map" className="py-20 bg-white">
            <div className="container">
                <h2 className="section-title">Explore Monasteries on Map</h2>
                <p className="section-subtitle">
                    Click on markers to view monastery details and explore their locations across Sikkim
                </p>

                <div className="mt-12 rounded-xl overflow-hidden shadow-2xl" style={{ height: '500px' }}>
                    <LeafletMap
                        monasteries={monasteries}
                        selected={selected}
                        onSelectMonastery={onSelectMonastery}
                    />
                </div>

                {/* Selected Monastery Info */}
                {selected && (
                    <div className="mt-8 bg-[var(--light)] rounded-xl p-6 shadow-lg">
                        <div className="flex flex-col md:flex-row gap-6 items-center">
                            <img
                                src={selected.thumbnail}
                                alt={selected.name}
                                className="w-full md:w-48 h-48 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                                <h3 className="text-2xl font-bold mb-2 text-[var(--primary)]">{selected.name}</h3>
                                <p className="text-gray-700 mb-4">{selected.description}</p>
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => onOpen360(selected)}
                                        className="btn"
                                    >
                                        <i className="fas fa-vr-cardboard mr-2"></i>
                                        View in 360°
                                    </button>
                                    <button
                                        onClick={() => handleGetDirections(selected)}
                                        className="btn bg-green-600 hover:bg-green-700"
                                    >
                                        <i className="fas fa-directions mr-2"></i>
                                        Get Directions
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Directions Modal */}
            <DirectionsModal
                isOpen={directionsOpen}
                onClose={handleCloseDirections}
                monastery={selectedForDirections}
            />
        </section>
    );
}
