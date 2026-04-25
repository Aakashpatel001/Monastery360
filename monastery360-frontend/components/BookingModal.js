import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { CREATE_TRAVEL_BOOKING } from '../lib/TravelQueries';

export default function BookingModal({ isOpen, onClose, monastery, item = null, type = 'Visit' }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        visitors: 1,
        specialRequests: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [bookingConfirmation, setBookingConfirmation] = useState(null);

    // GraphQL mutation for creating booking
    const [createBooking, { loading: bookingLoading, error: bookingError }] = useMutation(CREATE_TRAVEL_BOOKING);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Prepare booking input
            const hasItem = item !== null;
            const bookingInput = {
                bookingType: type,
                itemType: getItemType(type),
                itemId: hasItem ? item.id : (monastery?.id || null),
                itemName: hasItem ? item.name : (monastery?.name || null),
                monasteryId: monastery?.id || (hasItem ? item.monasteryId : null),
                monasteryName: monastery?.name || (hasItem ? item.monasteryName : null),
                userName: formData.name,
                userEmail: formData.email,
                userPhone: formData.phone,
                date: formData.date || null,
                time: formData.time || null,
                visitors: parseInt(formData.visitors) || 1,
                specialRequests: formData.specialRequests || null,
            };

            // Call GraphQL mutation
            const { data } = await createBooking({
                variables: { input: bookingInput }
            });

            if (data?.createTravelBooking) {
                setBookingConfirmation(data.createTravelBooking);
                setSubmitted(true);
            }
        } catch (err) {
            console.error('Booking error:', err);
            // Error will be shown via bookingError state
        }
    };

    const handleCloseModal = () => {
        setSubmitted(false);
        setBookingConfirmation(null);
        setFormData({
            name: '',
            email: '',
            phone: '',
            date: '',
            time: '',
            visitors: 1,
            specialRequests: ''
        });
        onClose();
    };

    // Helper function to determine item type
    function getItemType(bookingType) {
        const typeMap = {
            'Hotel Stay': 'hotel',
            'Table Reservation': 'restaurant',
            'Transport': 'transportation',
            'Tour Package': 'package',
            'Guided Tour': 'tour',
            'Visit': 'visit'
        };
        return typeMap[bookingType] || 'other';
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden relative animate-fade-in-up">
                {/* Close Button */}
                <button
                    onClick={handleCloseModal}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors z-10"
                >
                    <i className="fas fa-times text-xl"></i>
                </button>

                {!submitted ? (
                    <>
                        <div className="bg-[var(--primary)] text-white p-6">
                            <h3 className="text-2xl font-bold font-serif">Book Your {type}</h3>
                            <p className="opacity-90 text-sm">To {monastery ? monastery.name : 'Sikkim Monasteries'}</p>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary)] focus:border-transparent outline-none transition-all"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Email *</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary)] focus:border-transparent outline-none transition-all"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Date *</label>
                                    <input
                                        type="date"
                                        name="date"
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary)] focus:border-transparent outline-none transition-all"
                                        value={formData.date}
                                        onChange={handleChange}
                                        min={new Date().toISOString().split('T')[0]}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Time</label>
                                    <select
                                        name="time"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary)] focus:border-transparent outline-none transition-all"
                                        value={formData.time}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Time</option>
                                        <option value="09:00">09:00 AM</option>
                                        <option value="11:00">11:00 AM</option>
                                        <option value="14:00">02:00 PM</option>
                                        <option value="16:00">04:00 PM</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Phone *</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary)] focus:border-transparent outline-none transition-all"
                                        placeholder="+91 98765 43210"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Visitors *</label>
                                    <input
                                        type="number"
                                        name="visitors"
                                        min="1"
                                        max="20"
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary)] focus:border-transparent outline-none transition-all"
                                        value={formData.visitors}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Special Requests</label>
                                <textarea
                                    name="specialRequests"
                                    rows="3"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--secondary)] focus:border-transparent outline-none transition-all"
                                    placeholder="Detailed guide needed, accessibility requirements, etc."
                                    value={formData.specialRequests}
                                    onChange={handleChange}
                                ></textarea>
                            </div>

                            {/* Error Display */}
                            {bookingError && (
                                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                                    <strong className="font-bold">Error: </strong>
                                    <span className="block sm:inline">Failed to create booking. Please try again.</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={bookingLoading}
                                className="w-full bg-[var(--primary)] text-white py-3 rounded-lg font-bold hover:bg-red-800 transition-colors shadow-lg mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {bookingLoading ? (
                                    <>
                                        <i className="fas fa-spinner fa-spin mr-2"></i>
                                        Processing...
                                    </>
                                ) : (
                                    'Confirm Booking'
                                )}
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="p-8 text-center">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <i className="fas fa-check text-4xl text-green-600"></i>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h3>

                        {bookingConfirmation && (
                            <div className="bg-[var(--light)] rounded-lg p-4 mb-6">
                                <p className="text-sm font-semibold text-gray-700 mb-2">Confirmation Code:</p>
                                <p className="text-2xl font-bold text-[var(--primary)] mb-4">
                                    {bookingConfirmation.confirmationCode}
                                </p>
                                <p className="text-xs text-gray-600">
                                    Please save this code for your records
                                </p>
                            </div>
                        )}

                        <p className="text-gray-600 mb-6">
                            Thank you, {formData.name}. Your {type.toLowerCase()} to {monastery ? monastery.name : 'the monastery'} is scheduled for {formData.date} {formData.time && `at ${formData.time}`}.
                        </p>

                        <p className="text-sm text-gray-500 mb-6">
                            <i className="fas fa-envelope mr-2"></i>
                            A confirmation email has been sent to {formData.email}
                        </p>

                        <button
                            onClick={handleCloseModal}
                            className="bg-[var(--primary)] text-white px-8 py-3 rounded-lg font-bold hover:bg-red-800 transition-colors shadow-lg"
                        >
                            Close
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
