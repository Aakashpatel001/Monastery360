import React from 'react';

export default function AdditionalFeatures() {
    return (
        <section className="py-20 bg-[var(--light)]">
            <div className="container">
                <h2 className="section-title">More Features</h2>
                <p className="section-subtitle">
                    Everything you need for an immersive monastery experience
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                    {/* Nearby Attractions */}
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="text-4xl text-[var(--secondary)] mb-4">
                            <i className="fas fa-map-marked-alt"></i>
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-[var(--primary)]">Nearby Attractions</h3>
                        <ul className="space-y-2 text-gray-700">
                            <li className="flex items-center">
                                <i className="fas fa-chevron-right text-[var(--secondary)] mr-2 text-sm"></i>
                                Local market — 1.2 km
                            </li>
                            <li className="flex items-center">
                                <i className="fas fa-chevron-right text-[var(--secondary)] mr-2 text-sm"></i>
                                Tea estate viewpoint — 3.4 km
                            </li>
                            <li className="flex items-center">
                                <i className="fas fa-chevron-right text-[var(--secondary)] mr-2 text-sm"></i>
                                Handicraft centre — 2.1 km
                            </li>
                        </ul>
                    </div>

                    {/* Travel Integration */}
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="text-4xl text-[var(--secondary)] mb-4">
                            <i className="fas fa-bus"></i>
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-[var(--primary)]">Travel Integration</h3>
                        <p className="text-gray-700 mb-4">
                            Connect to local transport providers for last-mile bookings.
                        </p>
                        <button className="btn">
                            <i className="fas fa-route mr-2"></i>
                            Plan Journey
                        </button>
                    </div>



                    {/* Booking System */}
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="text-4xl text-[var(--secondary)] mb-4">
                            <i className="fas fa-calendar-check"></i>
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-[var(--primary)]">Visit Booking</h3>
                        <p className="text-gray-700 mb-4">
                            Book guided tours and special access to restricted areas.
                        </p>
                        <button className="btn">
                            <i className="fas fa-ticket-alt mr-2"></i>
                            Book Visit
                        </button>
                    </div>

                    {/* Community Forum */}
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="text-4xl text-[var(--secondary)] mb-4">
                            <i className="fas fa-users"></i>
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-[var(--primary)]">Community</h3>
                        <p className="text-gray-700 mb-4">
                            Connect with other visitors and share your experiences.
                        </p>
                        <button className="btn">
                            <i className="fas fa-comments mr-2"></i>
                            Join Community
                        </button>
                    </div>

                    {/* AR Experience */}
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="text-4xl text-[var(--secondary)] mb-4">
                            <i className="fas fa-vr-cardboard"></i>
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-[var(--primary)]">AR Experience</h3>
                        <p className="text-gray-700 mb-4">
                            View historical reconstructions overlaid on current views.
                        </p>
                        <button className="btn">
                            <i className="fas fa-eye mr-2"></i>
                            Launch AR
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
