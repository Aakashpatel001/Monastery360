import mongoose from 'mongoose';

const { Schema } = mongoose;

// Hotel Model
const hotelSchema = new Schema({
    name: { type: String, required: true },
    location: { type: String, required: true },
    monasteryId: { type: String, index: true }, // Link to specific monastery
    distance: { type: String }, // e.g., "0.5 km from Rumtek"
    rating: { type: Number, min: 0, max: 5 },
    price: { type: String }, // e.g., "₹3,500"
    priceNumeric: { type: Number }, // For filtering/sorting
    image: { type: String },
    images: [{ type: String }], // Multiple images
    amenities: [{ type: String }],
    description: { type: String },
    availability: { type: Boolean, default: true },
    contactPhone: { type: String },
    contactEmail: { type: String },
    address: { type: String },
    coords: [{ type: Number }], // [lat, lng]
}, { timestamps: true });

export const Hotel = mongoose.model('Hotel', hotelSchema);

// Restaurant Model
const restaurantSchema = new Schema({
    name: { type: String, required: true },
    location: { type: String, required: true },
    monasteryId: { type: String, index: true },
    cuisine: { type: String },
    rating: { type: Number, min: 0, max: 5 },
    price: { type: String }, // e.g., "₹₹"
    priceRange: { type: String, enum: ['₹', '₹₹', '₹₹₹', '₹₹₹₹'] },
    image: { type: String },
    images: [{ type: String }],
    specialties: [{ type: String }],
    description: { type: String },
    openingHours: { type: String },
    contactPhone: { type: String },
    acceptsReservations: { type: Boolean, default: true },
    coords: [{ type: Number }],
}, { timestamps: true });

export const Restaurant = mongoose.model('Restaurant', restaurantSchema);

// Transportation Model
const transportationSchema = new Schema({
    type: { type: String, required: true }, // Taxi, Bus, Private Car, etc.
    name: { type: String, required: true },
    service: { type: String }, // e.g., "Full Day Monastery Tour"
    monasteryId: { type: String, index: true },
    price: { type: String },
    priceNumeric: { type: Number },
    icon: { type: String }, // FontAwesome icon class
    description: { type: String },
    features: [{ type: String }],
    availability: { type: Boolean, default: true },
    capacity: { type: Number }, // Number of passengers
    contactPhone: { type: String },
    contactEmail: { type: String },
}, { timestamps: true });

export const Transportation = mongoose.model('Transportation', transportationSchema);

// Travel Package Model
const travelPackageSchema = new Schema({
    name: { type: String, required: true },
    duration: { type: String }, // e.g., "3 Days / 2 Nights"
    durationDays: { type: Number }, // For filtering
    price: { type: String },
    priceNumeric: { type: Number },
    image: { type: String },
    images: [{ type: String }],
    includes: [{ type: String }], // Accommodation, Meals, Transport, etc.
    monasteries: [{ type: String }], // List of monastery IDs or names
    description: { type: String },
    itinerary: [{
        day: { type: Number },
        title: { type: String },
        activities: [{ type: String }]
    }],
    availability: { type: Boolean, default: true },
    maxGroupSize: { type: Number },
    difficulty: { type: String, enum: ['Easy', 'Moderate', 'Challenging'] },
    contactPhone: { type: String },
    contactEmail: { type: String },
}, { timestamps: true });

export const TravelPackage = mongoose.model('TravelPackage', travelPackageSchema);

// Attraction Model
const attractionSchema = new Schema({
    name: { type: String, required: true },
    type: { type: String }, // Nature, Adventure, History, Culture, etc.
    monasteryId: { type: String, index: true },
    distance: { type: String }, // e.g., "40 km from Gangtok"
    distanceKm: { type: Number }, // For filtering/sorting
    image: { type: String },
    images: [{ type: String }],
    description: { type: String },
    entryFee: { type: String },
    openingHours: { type: String },
    bestTimeToVisit: { type: String },
    coords: [{ type: Number }],
    activities: [{ type: String }],
}, { timestamps: true });

export const Attraction = mongoose.model('Attraction', attractionSchema);

// Travel Booking Model
const travelBookingSchema = new Schema({
    bookingType: {
        type: String,
        required: true,
        enum: ['Hotel Stay', 'Table Reservation', 'Transport', 'Tour Package', 'Guided Tour', 'Visit']
    },
    // Reference to the booked item
    itemType: { type: String }, // 'hotel', 'restaurant', 'transportation', 'package'
    itemId: { type: Schema.Types.ObjectId },
    itemName: { type: String }, // Denormalized for easy access

    // Monastery reference
    monasteryId: { type: String },
    monasteryName: { type: String },

    // User information
    userName: { type: String, required: true },
    userEmail: { type: String, required: true },
    userPhone: { type: String, required: true },

    // Booking details
    date: { type: Date },
    time: { type: String },
    fromDate: { type: Date },
    toDate: { type: Date },
    visitors: { type: Number, default: 1 },
    specialRequests: { type: String },

    // Booking status
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'cancelled', 'completed'],
        default: 'pending'
    },
    confirmationCode: { type: String, unique: true },

    // Payment information (for future integration)
    totalAmount: { type: Number },
    currency: { type: String, default: 'INR' },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'refunded'],
        default: 'pending'
    },
    paymentId: { type: String },

    // Notifications
    emailSent: { type: Boolean, default: false },
    emailSentAt: { type: Date },

    // Metadata
    notes: { type: String }, // Internal notes
}, { timestamps: true });

// Generate confirmation code before saving
travelBookingSchema.pre('save', function (next) {
    if (!this.confirmationCode) {
        this.confirmationCode = `MB${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    }
    next();
});

export const TravelBooking = mongoose.model('TravelBooking', travelBookingSchema);
