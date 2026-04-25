import React, { useState } from 'react';

export default function DirectionsModal({ isOpen, onClose, monastery }) {
    const [origin, setOrigin] = useState('');
    const [useCurrentLocation, setUseCurrentLocation] = useState(true);
    const [travelMode, setTravelMode] = useState('driving');
    const [gettingLocation, setGettingLocation] = useState(false);

    if (!isOpen || !monastery) return null;

    const handleGetDirections = () => {
        const destination = `${monastery.coords[0]},${monastery.coords[1]}`;
        let directionsUrl = 'https://www.google.com/maps/dir/?api=1';

        // Add destination
        directionsUrl += `&destination=${destination}`;

        // Add origin if specified
        if (!useCurrentLocation && origin.trim()) {
            directionsUrl += `&origin=${encodeURIComponent(origin)}`;
        }

        // Add travel mode
        directionsUrl += `&travelmode=${travelMode}`;

        // Open in new tab
        window.open(directionsUrl, '_blank');
    };

    const handleUseCurrentLocation = () => {
        setGettingLocation(true);
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setOrigin(`${position.coords.latitude},${position.coords.longitude}`);
                    setUseCurrentLocation(true);
                    setGettingLocation(false);
                },
                (error) => {
                    console.error('Error getting location:', error);
                    alert('Could not get your current location. Please enter manually.');
                    setGettingLocation(false);
                    setUseCurrentLocation(false);
                }
            );
        } else {
            alert('Geolocation is not supported by your browser.');
            setGettingLocation(false);
            setUseCurrentLocation(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <div className="relative bg-white rounded-xl max-w-md w-full p-6">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors"
                >
                    <i className="fas fa-times text-xl"></i>
                </button>

                {/* Header */}
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-[var(--primary)] mb-2">
                        <i className="fas fa-directions mr-2"></i>
                        Get Directions
                    </h2>
                    <p className="text-gray-600">To: <span className="font-semibold">{monastery.name}</span></p>
                </div>

                {/* Origin Selection */}
                <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Starting Point
                    </label>

                    {/* Current Location Toggle */}
                    <div className="flex items-center mb-3">
                        <input
                            type="checkbox"
                            id="useCurrentLocation"
                            checked={useCurrentLocation}
                            onChange={(e) => setUseCurrentLocation(e.target.checked)}
                            className="w-4 h-4 text-[var(--secondary)] border-gray-300 rounded focus:ring-[var(--secondary)]"
                        />
                        <label htmlFor="useCurrentLocation" className="ml-2 text-sm text-gray-700">
                            Use my current location
                        </label>
                    </div>

                    {/* Get Location Button */}
                    {useCurrentLocation && (
                        <button
                            onClick={handleUseCurrentLocation}
                            disabled={gettingLocation}
                            className="btn w-full mb-3"
                        >
                            {gettingLocation ? (
                                <>
                                    <i className="fas fa-spinner fa-spin mr-2"></i>
                                    Getting Location...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-location-arrow mr-2"></i>
                                    Detect My Location
                                </>
                            )}
                        </button>
                    )}

                    {/* Manual Origin Input */}
                    {!useCurrentLocation && (
                        <input
                            type="text"
                            value={origin}
                            onChange={(e) => setOrigin(e.target.value)}
                            placeholder="Enter starting address or city"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--secondary)]"
                        />
                    )}
                </div>

                {/* Travel Mode Selection */}
                <div className="mb-6">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Travel Mode
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                        <button
                            onClick={() => setTravelMode('driving')}
                            className={`p-3 rounded-lg border-2 transition-all ${travelMode === 'driving'
                                    ? 'border-[var(--secondary)] bg-[var(--secondary)]/10 text-[var(--secondary)]'
                                    : 'border-gray-300 hover:border-[var(--secondary)]'
                                }`}
                        >
                            <i className="fas fa-car text-xl mb-1"></i>
                            <p className="text-xs">Drive</p>
                        </button>
                        <button
                            onClick={() => setTravelMode('transit')}
                            className={`p-3 rounded-lg border-2 transition-all ${travelMode === 'transit'
                                    ? 'border-[var(--secondary)] bg-[var(--secondary)]/10 text-[var(--secondary)]'
                                    : 'border-gray-300 hover:border-[var(--secondary)]'
                                }`}
                        >
                            <i className="fas fa-bus text-xl mb-1"></i>
                            <p className="text-xs">Transit</p>
                        </button>
                        <button
                            onClick={() => setTravelMode('walking')}
                            className={`p-3 rounded-lg border-2 transition-all ${travelMode === 'walking'
                                    ? 'border-[var(--secondary)] bg-[var(--secondary)]/10 text-[var(--secondary)]'
                                    : 'border-gray-300 hover:border-[var(--secondary)]'
                                }`}
                        >
                            <i className="fas fa-walking text-xl mb-1"></i>
                            <p className="text-xs">Walk</p>
                        </button>
                        <button
                            onClick={() => setTravelMode('bicycling')}
                            className={`p-3 rounded-lg border-2 transition-all ${travelMode === 'bicycling'
                                    ? 'border-[var(--secondary)] bg-[var(--secondary)]/10 text-[var(--secondary)]'
                                    : 'border-gray-300 hover:border-[var(--secondary)]'
                                }`}
                        >
                            <i className="fas fa-bicycle text-xl mb-1"></i>
                            <p className="text-xs">Bike</p>
                        </button>
                    </div>
                </div>

                {/* Monastery Info */}
                <div className="mb-6 p-4 bg-[var(--light)] rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Destination</p>
                    <p className="font-semibold text-[var(--primary)]">{monastery.name}</p>
                    <p className="text-sm text-gray-500 mt-1">
                        <i className="fas fa-map-marker-alt mr-1"></i>
                        {monastery.coords[0].toFixed(4)}, {monastery.coords[1].toFixed(4)}
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 px-4 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleGetDirections}
                        className="flex-1 btn"
                    >
                        <i className="fas fa-route mr-2"></i>
                        Get Directions
                    </button>
                </div>

                {/* Info Note */}
                <p className="text-xs text-gray-500 mt-4 text-center">
                    <i className="fas fa-info-circle mr-1"></i>
                    Opens in Google Maps
                </p>
            </div>
        </div>
    );
}
