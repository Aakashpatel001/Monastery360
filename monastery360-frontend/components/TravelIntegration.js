import React, { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_HOTELS, GET_RESTAURANTS, GET_TRANSPORTATION, GET_PACKAGES, GET_ATTRACTIONS } from '../lib/TravelQueries';
import BookingModal from './BookingModal';

export default function TravelIntegration({ monastery }) {
    const [activeTab, setActiveTab] = useState('hotels');
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    const [bookingType, setBookingType] = useState('Visit');
    const [selectedItem, setSelectedItem] = useState(null);

    // GraphQL Queries - only fetch data for active tab
    const monasteryId = monastery?.id || null;

    const { data: hotelsData, loading: hotelsLoading, error: hotelsError } = useQuery(GET_HOTELS, {
        variables: { monasteryId },
        skip: activeTab !== 'hotels',
    });

    const { data: restaurantsData, loading: restaurantsLoading, error: restaurantsError } = useQuery(GET_RESTAURANTS, {
        variables: { monasteryId },
        skip: activeTab !== 'restaurants',
    });

    const { data: transportationData, loading: transportationLoading, error: transportationError } = useQuery(GET_TRANSPORTATION, {
        variables: { monasteryId },
        skip: activeTab !== 'transportation',
    });

    const { data: packagesData, loading: packagesLoading, error: packagesError } = useQuery(GET_PACKAGES, {
        variables: { monasteryId },
        skip: activeTab !== 'packages',
    });

    const { data: attractionsData, loading: attractionsLoading, error: attractionsError } = useQuery(GET_ATTRACTIONS, {
        variables: { monasteryId },
        skip: activeTab !== 'attractions',
    });

    const handleBook = (type, item = null) => {
        setBookingType(type);
        setSelectedItem(item);
        setIsBookingOpen(true);
    };

    const handleCloseBooking = () => {
        setIsBookingOpen(false);
        setSelectedItem(null);
    };

    // Get current data based on active tab
    const getCurrentData = () => {
        switch (activeTab) {
            case 'hotels':
                return { data: hotelsData?.hotels || [], loading: hotelsLoading, error: hotelsError };
            case 'restaurants':
                return { data: restaurantsData?.restaurants || [], loading: restaurantsLoading, error: restaurantsError };
            case 'transportation':
                return { data: transportationData?.transportation || [], loading: transportationLoading, error: transportationError };
            case 'packages':
                return { data: packagesData?.packages || [], loading: packagesLoading, error: packagesError };
            case 'attractions':
                return { data: attractionsData?.attractions || [], loading: attractionsLoading, error: attractionsError };
            default:
                return { data: [], loading: false, error: null };
        }
    };

    const { data: currentData, loading, error } = getCurrentData();

    return (
        <section id="travel-section" className="py-20 bg-[var(--light)]">
            <div className="container">
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h2 className="section-title text-left mb-0">
                            {monastery ? `Plan Your Visit to ${monastery.name}` : 'Plan Your Visit'}
                        </h2>
                        <p className="section-subtitle text-left">
                            Complete travel solutions including nearby attractions, accommodation, dining, and transportation
                        </p>
                    </div>
                    {monastery && (
                        <button
                            onClick={() => handleBook('Guided Tour', monastery)}
                            className="bg-[var(--primary)] text-white px-6 py-3 rounded-lg font-bold hover:bg-red-800 transition-colors shadow-lg hidden md:block"
                        >
                            <i className="fas fa-user-friends mr-2"></i>
                            Book Guided Tour
                        </button>
                    )}
                </div>

                {/* Tab Navigation */}
                <div className="flex flex-wrap gap-4 justify-center mt-12 mb-8">
                    {['hotels', 'restaurants', 'transportation', 'packages', 'attractions'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-3 rounded-lg font-semibold transition-all capitalize ${activeTab === tab
                                ? 'bg-[var(--secondary)] text-[var(--dark)] shadow-lg'
                                : 'bg-white text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            <i className={`fas fa-${getIconForTab(tab)} mr-2`}></i>
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[var(--primary)]"></div>
                    </div>
                )}

                {/* Error State */}
                {error && (
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-6 rounded-lg" role="alert">
                        <div className="flex items-center">
                            <i className="fas fa-exclamation-triangle text-2xl mr-4"></i>
                            <div>
                                <p className="font-bold">Error loading data</p>
                                <p className="text-sm">Unable to fetch {activeTab} data. Please try again later.</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* No Data State */}
                {!loading && !error && currentData.length === 0 && (
                    <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-6 rounded-lg text-center">
                        <i className="fas fa-info-circle text-3xl mb-3"></i>
                        <p className="font-semibold">No {activeTab} available</p>
                        <p className="text-sm">Check back later for more options.</p>
                    </div>
                )}

                {/* Hotels Tab */}
                {!loading && !error && activeTab === 'hotels' && currentData.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {currentData.map(hotel => (
                            <div key={hotel.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                                <img src={hotel.image} alt={hotel.name} className="w-full h-48 object-cover" />
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold text-[var(--primary)]">{hotel.name}</h3>
                                        <div className="flex items-center bg-[var(--secondary)] text-[var(--dark)] px-2 py-1 rounded-full text-sm font-semibold">
                                            <i className="fas fa-star mr-1"></i>
                                            {hotel.rating}
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-1">
                                        <i className="fas fa-map-marker-alt mr-1"></i>
                                        {hotel.location}
                                    </p>
                                    <p className="text-xs text-gray-500 mb-3">{hotel.distance}</p>
                                    <p className="text-sm text-gray-700 mb-4">{hotel.description}</p>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {hotel.amenities && hotel.amenities.map((amenity, idx) => (
                                            <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                                                {amenity}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="text-xs text-gray-500">Starting from</p>
                                            <p className="text-2xl font-bold text-[var(--primary)]">{hotel.price}</p>
                                            <p className="text-xs text-gray-500">per night</p>
                                        </div>
                                        <button
                                            onClick={() => handleBook('Hotel Stay', hotel)}
                                            className="btn"
                                        >
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Restaurants Tab */}
                {!loading && !error && activeTab === 'restaurants' && currentData.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {currentData.map(restaurant => (
                            <div key={restaurant.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                                <img src={restaurant.image} alt={restaurant.name} className="w-full h-48 object-cover" />
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold text-[var(--primary)]">{restaurant.name}</h3>
                                        <div className="flex items-center bg-[var(--secondary)] text-[var(--dark)] px-2 py-1 rounded-full text-sm font-semibold">
                                            <i className="fas fa-star mr-1"></i>
                                            {restaurant.rating}
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-1">
                                        <i className="fas fa-map-marker-alt mr-1"></i>
                                        {restaurant.location}
                                    </p>
                                    <p className="text-sm text-gray-600 mb-3">
                                        <i className="fas fa-utensils mr-1"></i>
                                        {restaurant.cuisine}
                                    </p>
                                    <p className="text-sm text-gray-700 mb-4">{restaurant.description}</p>
                                    <div className="mb-4">
                                        <p className="text-xs font-semibold text-gray-700 mb-2">Specialties:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {restaurant.specialties && restaurant.specialties.map((item, idx) => (
                                                <span key={idx} className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <p className="text-lg font-bold text-[var(--primary)]">{restaurant.price}</p>
                                        <button
                                            onClick={() => handleBook('Table Reservation', restaurant)}
                                            className="btn"
                                        >
                                            Reserve Table
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Transportation Tab */}
                {!loading && !error && activeTab === 'transportation' && currentData.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {currentData.map(transport => (
                            <div key={transport.id} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                                <div className="flex items-center mb-4">
                                    <div className="w-16 h-16 bg-[var(--secondary)] rounded-full flex items-center justify-center mr-4">
                                        <i className={`fas ${transport.icon} text-3xl text-[var(--dark)]`}></i>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase">{transport.type}</p>
                                        <h3 className="text-xl font-bold text-[var(--primary)]">{transport.name}</h3>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600 mb-1 font-semibold">{transport.service}</p>
                                <p className="text-sm text-gray-700 mb-4">{transport.description}</p>
                                <div className="mb-4">
                                    <p className="text-xs font-semibold text-gray-700 mb-2">Features:</p>
                                    <ul className="space-y-1">
                                        {transport.features && transport.features.map((feature, idx) => (
                                            <li key={idx} className="text-sm text-gray-600">
                                                <i className="fas fa-check text-green-600 mr-2"></i>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                                    <div>
                                        <p className="text-xs text-gray-500">Price</p>
                                        <p className="text-2xl font-bold text-[var(--primary)]">{transport.price}</p>
                                    </div>
                                    <button
                                        onClick={() => handleBook('Transport', transport)}
                                        className="btn"
                                    >
                                        Book Ride
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Packages Tab */}
                {!loading && !error && activeTab === 'packages' && currentData.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {currentData.map(pkg => (
                            <div key={pkg.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                                <div className="relative">
                                    <img src={pkg.image} alt={pkg.name} className="w-full h-48 object-cover" />
                                    <div className="absolute top-4 right-4 bg-[var(--secondary)] text-[var(--dark)] px-3 py-1 rounded-full text-sm font-semibold">
                                        {pkg.duration}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-[var(--primary)] mb-2">{pkg.name}</h3>
                                    <p className="text-sm text-gray-700 mb-4">{pkg.description}</p>

                                    <div className="mb-4">
                                        <p className="text-xs font-semibold text-gray-700 mb-2">Package Includes:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {pkg.includes && pkg.includes.map((item, idx) => (
                                                <span key={idx} className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                                                    <i className="fas fa-check mr-1"></i>
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <p className="text-xs font-semibold text-gray-700 mb-2">Monasteries Covered:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {pkg.monasteries && pkg.monasteries.map((monastery, idx) => (
                                                <span key={idx} className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                                                    {monastery}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                                        <div>
                                            <p className="text-xs text-gray-500">Starting from</p>
                                            <p className="text-2xl font-bold text-[var(--primary)]">{pkg.price}</p>
                                            <p className="text-xs text-gray-500">per person</p>
                                        </div>
                                        <button
                                            onClick={() => handleBook('Tour Package', pkg)}
                                            className="btn"
                                        >
                                            Book Package
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Attractions Tab */}
                {!loading && !error && activeTab === 'attractions' && currentData.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {currentData.map(attraction => (
                            <div key={attraction.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer group">
                                <div className="relative overflow-hidden h-48">
                                    <img
                                        src={attraction.image}
                                        alt={attraction.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 left-4 bg-[var(--primary)] text-white px-3 py-1 rounded-full text-sm font-semibold">
                                        {attraction.type}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-[var(--primary)] mb-2">{attraction.name}</h3>
                                    <p className="text-sm text-gray-600 mb-3">
                                        <i className="fas fa-location-arrow mr-1 text-[var(--secondary)]"></i>
                                        {attraction.distance}
                                    </p>
                                    <p className="text-gray-700 mb-4 text-sm">{attraction.description}</p>
                                    <button className="text-[var(--primary)] font-semibold hover:text-[var(--secondary)] transition-colors text-sm">
                                        View Details <i className="fas fa-arrow-right ml-1"></i>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Quick Tips */}
                <div className="mt-12 bg-white rounded-xl p-6 shadow-lg">
                    <h3 className="text-xl font-bold text-[var(--primary)] mb-4">
                        <i className="fas fa-lightbulb mr-2"></i>
                        Travel Tips for Monastery Visits
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="flex items-start">
                            <i className="fas fa-tshirt text-[var(--secondary)] text-2xl mr-3 mt-1"></i>
                            <div>
                                <p className="font-semibold text-gray-800">Dress Modestly</p>
                                <p className="text-sm text-gray-600">Cover shoulders and knees when visiting monasteries</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <i className="fas fa-camera text-[var(--secondary)] text-2xl mr-3 mt-1"></i>
                            <div>
                                <p className="font-semibold text-gray-800">Photography</p>
                                <p className="text-sm text-gray-600">Ask permission before taking photos inside temples</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <i className="fas fa-clock text-[var(--secondary)] text-2xl mr-3 mt-1"></i>
                            <div>
                                <p className="font-semibold text-gray-800">Best Time</p>
                                <p className="text-sm text-gray-600">Visit between March-May or September-November</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <i className="fas fa-shoe-prints text-[var(--secondary)] text-2xl mr-3 mt-1"></i>
                            <div>
                                <p className="font-semibold text-gray-800">Remove Shoes</p>
                                <p className="text-sm text-gray-600">Always remove footwear before entering prayer halls</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Booking Modal */}
            <BookingModal
                isOpen={isBookingOpen}
                onClose={handleCloseBooking}
                item={selectedItem}
                monastery={monastery}
                type={bookingType}
            />
        </section>
    );
}

function getIconForTab(tab) {
    switch (tab) {
        case 'hotels': return 'hotel';
        case 'restaurants': return 'utensils';
        case 'transportation': return 'bus';
        case 'packages': return 'suitcase';
        case 'attractions': return 'map-marked-alt';
        default: return 'circle';
    }
}
