import React, { useEffect, useRef, useState } from 'react';

export default function LeafletMap({ monasteries, selected, onSelectMonastery }) {
    const mapRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const markersClusterRef = useRef(null);
    const [mapLoaded, setMapLoaded] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (typeof window === 'undefined' || !mapRef.current) return;

        // Prevent multiple initializations
        if (mapInstanceRef.current) return;

        setLoading(true);

        const initMap = async () => {
            try {
                // Import Leaflet first
                const L = (await import('leaflet')).default;

                // Expose L to window for plugins that depend on it
                window.L = L;

                // Import CSS
                await import('leaflet/dist/leaflet.css');
                await import('leaflet.markercluster/dist/MarkerCluster.css');
                await import('leaflet.markercluster/dist/MarkerCluster.Default.css');

                // Now import plugin
                await import('leaflet.markercluster');

                // Double check we haven't already initialized during async wait
                if (mapInstanceRef.current || !mapRef.current) return;

                // Fix default marker icons
                delete L.Icon.Default.prototype._getIconUrl;
                L.Icon.Default.mergeOptions({
                    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
                    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
                    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
                });

                // Create map instance
                const map = L.map(mapRef.current, {
                    scrollWheelZoom: true,
                    dragging: true,
                    zoomControl: true,
                    attributionControl: true
                }).setView(selected?.coords || [27.33, 88.62], 10);

                mapInstanceRef.current = map;

                // Add tile layer
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
                    maxZoom: 18,
                    minZoom: 3
                }).addTo(map);

                // Force size recalculation
                setTimeout(() => {
                    map.invalidateSize();
                }, 100);

                // Initialize marker cluster group
                const markers = L.markerClusterGroup({
                    showCoverageOnHover: false,
                    maxClusterRadius: 50,
                });
                markersClusterRef.current = markers;

                // Add markers to cluster group
                if (monasteries && monasteries.length > 0) {
                    monasteries.forEach((monastery) => {
                        const marker = L.marker(monastery.coords, {
                            title: monastery.name
                        });

                        marker.bindPopup(`
            <div style="text-align: center;">
            <strong>${monastery.name}</strong><br/>
            <span style="font-size: 12px;">${monastery.description}</span>
            </div>
        `);

                        marker.on('click', () => {
                            if (onSelectMonastery) {
                                onSelectMonastery(monastery);
                            }
                            map.setView(monastery.coords, 15, { animate: true });
                        });

                        markers.addLayer(marker);
                    });
                }

                // Add cluster group to map instead of individual markers
                map.addLayer(markers);

                setMapLoaded(true);
                setLoading(false);
                setError(null);
            } catch (err) {
                console.error('Error initializing map:', err);
                setError('Failed to load map library');
                setLoading(false);
            }
        };

        // Add a delay to ensure container is sized
        const timer = setTimeout(() => {
            initMap();
        }, 300);

        return () => {
            clearTimeout(timer);

            // Clean up markers cluster
            if (mapInstanceRef.current && markersClusterRef.current) {
                try {
                    mapInstanceRef.current.removeLayer(markersClusterRef.current);
                } catch (e) {
                    console.error('Error removing markers:', e);
                }
                markersClusterRef.current = null;
            }

            // Clean up map
            if (mapInstanceRef.current) {
                try {
                    mapInstanceRef.current.remove();
                    mapInstanceRef.current = null;
                } catch (e) {
                    console.error('Error removing map:', e);
                }
            }
        };
    }, []); // Only run once on mount

    // Update markers when monasteries data changes
    useEffect(() => {
        if (!mapInstanceRef.current || !markersClusterRef.current || !monasteries) return;

        try {
            const markers = markersClusterRef.current;
            markers.clearLayers();

            monasteries.forEach((monastery) => {
                const marker = window.L.marker(monastery.coords, {
                    title: monastery.name
                });

                marker.bindPopup(`
                    <div style="text-align: center;">
                        <strong>${monastery.name}</strong><br/>
                        <span style="font-size: 12px;">${monastery.description}</span>
                    </div>
                `);

                marker.on('click', () => {
                    if (onSelectMonastery) {
                        onSelectMonastery(monastery);
                    }
                    mapInstanceRef.current.setView(monastery.coords, 15, { animate: true });
                });

                markers.addLayer(marker);
            });

            // If we have a lot of markers, maybe fit bounds to show them all?
            // Optional: mapInstanceRef.current.fitBounds(markers.getBounds());

        } catch (e) {
            console.error('Error updating markers:', e);
        }
    }, [monasteries, mapLoaded]);

    // Update map view when selected monastery changes
    useEffect(() => {
        if (mapInstanceRef.current && selected && mapLoaded) {
            // Zoom to the selected monastery
            mapInstanceRef.current.setView(selected.coords, 15, { animate: true });
        }
    }, [selected, mapLoaded]);

    if (error) {
        return (
            <div className="w-full h-full min-h-[200px] flex items-center justify-center bg-gray-100 rounded-lg">
                <div className="text-center p-4">
                    <i className="fas fa-exclamation-triangle text-4xl text-red-500 mb-2"></i>
                    <p className="text-gray-700">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="relative w-full h-full min-h-[200px]">
            {loading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg z-10">
                    <div className="text-center">
                        <i className="fas fa-spinner fa-spin text-4xl text-[var(--primary)] mb-2"></i>
                        <p className="text-gray-700">Loading map...</p>
                    </div>
                </div>
            )}
            <div
                ref={mapRef}
                className="w-full h-full min-h-[200px] rounded-lg"
                style={{ zIndex: 1 }}
            />
        </div>
    );
}
