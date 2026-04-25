import mongoose from 'mongoose';
import { Hotel, Restaurant, Transportation, TravelPackage, Attraction } from './TravelModels.js';

// Sample travel data for seeding the database
export async function seedTravelData() {
    try {
        // Check if data already exists
        const hotelCount = await Hotel.countDocuments();
        if (hotelCount > 0) {
            console.log('✅ Travel data already seeded');
            return;
        }

        console.log('🌱 Seeding travel data...');

        // Hotels
        const hotels = [
            {
                name: 'Mayfair Spa Resort & Casino',
                location: 'Gangtok',
                monasteryId: 'rumtek',
                distance: 'Central Gangtok',
                rating: 4.5,
                price: '₹8,500',
                priceNumeric: 8500,
                image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
                amenities: ['Free WiFi', 'Spa', 'Restaurant', 'Pool'],
                description: 'Luxury resort with stunning mountain views and world-class amenities.',
                availability: true,
                contactPhone: '+91 3592 205000',
                contactEmail: 'info@mayfairhotels.com',
                coords: [27.3389, 88.6065]
            },
            {
                name: 'The Elgin Nor-Khill',
                location: 'Gangtok',
                monasteryId: 'rumtek',
                distance: 'Central Gangtok',
                rating: 4.7,
                price: '₹12,000',
                priceNumeric: 12000,
                image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&h=300&fit=crop',
                amenities: ['Heritage Property', 'Restaurant', 'Garden', 'Bar'],
                description: 'Historic heritage hotel offering traditional Sikkimese hospitality.',
                availability: true,
                contactPhone: '+91 3592 205637',
                coords: [27.3389, 88.6065]
            },
            {
                name: 'Rumtek Dzong Hotel',
                location: 'Rumtek',
                monasteryId: 'rumtek',
                distance: '0.5 km',
                rating: 4.0,
                price: '₹3,500',
                priceNumeric: 3500,
                image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop',
                amenities: ['View', 'Restaurant'],
                description: 'Close proximity to the monastery.',
                availability: true,
                contactPhone: '+91 9876543210',
                coords: [27.1425, 88.6304]
            },
            {
                name: 'Bamboo Retreat',
                location: 'Rumtek',
                monasteryId: 'rumtek',
                distance: '1.5 km',
                rating: 4.3,
                price: '₹5,500',
                priceNumeric: 5500,
                image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=400&h=300&fit=crop',
                amenities: ['Eco-friendly', 'Meditation'],
                description: 'Peaceful retreat amidst bamboo forests.',
                availability: true,
                coords: [27.1425, 88.6304]
            },
            {
                name: 'The Elgin Mount Pandim',
                location: 'Pelling',
                monasteryId: 'pemayangtse',
                distance: '0.5 km',
                rating: 4.8,
                price: '₹9,000',
                priceNumeric: 9000,
                image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&h=300&fit=crop',
                amenities: ['Heritage', 'Luxury'],
                description: 'Historic hotel with royal connections.',
                availability: true,
                coords: [27.3167, 88.2500]
            }
        ];

        // Restaurants
        const restaurants = [
            {
                name: 'Taste of Tibet',
                location: 'Gangtok',
                monasteryId: 'rumtek',
                cuisine: 'Tibetan, Chinese',
                rating: 4.6,
                price: '₹₹',
                priceRange: '₹₹',
                image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
                specialties: ['Momos', 'Thukpa', 'Tingmo'],
                description: 'Authentic Tibetan cuisine in a cozy traditional setting.',
                openingHours: '10:00 AM - 10:00 PM',
                contactPhone: '+91 9876543211',
                acceptsReservations: true,
                coords: [27.3389, 88.6065]
            },
            {
                name: 'The Dragon Wok',
                location: 'Gangtok',
                monasteryId: 'enchey',
                cuisine: 'Chinese, Pan-Asian',
                rating: 4.4,
                price: '₹₹₹',
                priceRange: '₹₹₹',
                image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
                specialties: ['Dim Sum', 'Noodles', 'Szechuan'],
                description: 'Upscale Asian dining with mountain views.',
                openingHours: '12:00 PM - 11:00 PM',
                acceptsReservations: true,
                coords: [27.3389, 88.6065]
            }
        ];

        // Transportation
        const transportation = [
            {
                type: 'Taxi',
                name: 'Sikkim Taxi Service',
                service: 'Full Day Monastery Tour',
                monasteryId: 'rumtek',
                price: '₹2,500',
                priceNumeric: 2500,
                icon: 'fa-taxi',
                description: 'Comfortable taxi service covering all major monasteries.',
                features: ['AC Vehicle', 'English Speaking Driver', 'Flexible Timing'],
                availability: true,
                capacity: 4,
                contactPhone: '+91 9876543212'
            },
            {
                type: 'Private Car',
                name: 'Himalayan Travels',
                service: 'Monastery Circuit',
                price: '₹4,000',
                priceNumeric: 4000,
                icon: 'fa-car',
                description: 'Premium private car service with experienced drivers.',
                features: ['Luxury Vehicle', 'Guide Available', 'Customizable Route'],
                availability: true,
                capacity: 6,
                contactPhone: '+91 9876543213'
            },
            {
                type: 'Shared Jeep',
                name: 'Sikkim Shared Transport',
                service: 'Daily Monastery Route',
                price: '₹500',
                priceNumeric: 500,
                icon: 'fa-bus',
                description: 'Affordable shared jeep service on fixed routes.',
                features: ['Fixed Schedule', 'Budget Friendly', 'Local Experience'],
                availability: true,
                capacity: 10,
                contactPhone: '+91 9876543214'
            }
        ];

        // Travel Packages
        const packages = [
            {
                name: 'Spiritual Sikkim - 3 Days',
                duration: '3 Days / 2 Nights',
                durationDays: 3,
                price: '₹15,999',
                priceNumeric: 15999,
                image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
                includes: ['Accommodation', 'Breakfast', 'Transport', 'Guide'],
                monasteries: ['Rumtek', 'Enchey', 'Tashiding', 'Pemayangtse'],
                description: 'Explore the spiritual heart of Sikkim with visits to 4 major monasteries.',
                itinerary: [
                    { day: 1, title: 'Gangtok & Rumtek', activities: ['Arrival in Gangtok', 'Visit Rumtek Monastery', 'Evening prayer ceremony'] },
                    { day: 2, title: 'Enchey & Tashiding', activities: ['Morning visit to Enchey', 'Drive to Tashiding', 'Explore monastery grounds'] },
                    { day: 3, title: 'Pemayangtse & Departure', activities: ['Visit Pemayangtse', 'Local market shopping', 'Departure'] }
                ],
                availability: true,
                maxGroupSize: 15,
                difficulty: 'Easy',
                contactPhone: '+91 9876543215',
                contactEmail: 'tours@sikkimspiritual.com'
            },
            {
                name: 'Complete Monastery Circuit - 5 Days',
                duration: '5 Days / 4 Nights',
                durationDays: 5,
                price: '₹25,999',
                priceNumeric: 25999,
                image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
                includes: ['Accommodation', 'All Meals', 'Transport', 'Guide', 'Entry Fees'],
                monasteries: ['Rumtek', 'Enchey', 'Tashiding', 'Pemayangtse', 'Dubdi', 'Ralang'],
                description: 'Comprehensive tour covering all major monasteries of Sikkim.',
                availability: true,
                maxGroupSize: 12,
                difficulty: 'Moderate',
                contactPhone: '+91 9876543216'
            }
        ];

        // Attractions
        const attractions = [
            {
                name: 'Tsomgo Lake',
                type: 'Nature',
                monasteryId: 'rumtek',
                distance: '40 km from Gangtok',
                distanceKm: 40,
                image: 'https://images.unsplash.com/photo-1566838383963-c35d9620023a?w=400&h=300&fit=crop',
                description: 'A glacial lake famous for its colour changing waters.',
                entryFee: '₹50',
                openingHours: '7:00 AM - 5:00 PM',
                bestTimeToVisit: 'April to June, September to December',
                coords: [27.3667, 88.7500],
                activities: ['Photography', 'Yak Rides', 'Nature Walks']
            },
            {
                name: 'Nathula Pass',
                type: 'Adventure',
                monasteryId: 'rumtek',
                distance: '54 km from Gangtok',
                distanceKm: 54,
                image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400&h=300&fit=crop',
                description: 'Mountain pass in the Himalayas which connects Sikkim with China.',
                entryFee: '₹200 (Permit Required)',
                openingHours: 'Wednesday to Sunday, 9:00 AM - 3:00 PM',
                bestTimeToVisit: 'May to October',
                coords: [27.3917, 88.8417],
                activities: ['Border Visit', 'Photography', 'Snow Activities']
            },
            {
                name: 'Jawaharlal Nehru Botanical Garden',
                type: 'Nature',
                monasteryId: 'rumtek',
                distance: '1 km',
                distanceKm: 1,
                image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&h=300&fit=crop',
                description: 'Houses rare plants and trees associated with the Himalayas.',
                entryFee: '₹20',
                openingHours: '8:00 AM - 5:00 PM',
                coords: [27.1425, 88.6304],
                activities: ['Nature Walks', 'Bird Watching', 'Photography']
            },
            {
                name: 'Shanti Viewpoint',
                type: 'Viewpoint',
                monasteryId: 'rumtek',
                distance: '2 km',
                distanceKm: 2,
                image: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=400&h=300&fit=crop',
                description: 'Spectacular views of Gangtok city across the valley.',
                entryFee: 'Free',
                openingHours: 'Open 24 hours',
                coords: [27.1425, 88.6304],
                activities: ['Photography', 'Sunset Viewing']
            },
            {
                name: 'Rabdentse Ruins',
                type: 'History',
                monasteryId: 'pemayangtse',
                distance: '1 km',
                distanceKm: 1,
                image: 'https://images.unsplash.com/photo-1599329712952-4a0d9236d892?w=400&h=300&fit=crop',
                description: 'Ruins of the second capital of the former Kingdom of Sikkim.',
                entryFee: '₹25',
                openingHours: '9:00 AM - 4:00 PM',
                coords: [27.3167, 88.2500],
                activities: ['Historical Tour', 'Photography', 'Trekking']
            },
            {
                name: 'Skywalk Pelling',
                type: 'Adventure',
                monasteryId: 'pemayangtse',
                distance: '2.5 km',
                distanceKm: 2.5,
                image: 'https://images.unsplash.com/photo-1595843468940-023023e9cb16?w=400&h=300&fit=crop',
                description: 'Glass skywalk featuring a giant Chenrezig statue.',
                entryFee: '₹100',
                openingHours: '9:00 AM - 5:00 PM',
                coords: [27.3167, 88.2500],
                activities: ['Skywalk', 'Photography', 'Statue Visit']
            }
        ];

        // Insert all data
        await Hotel.insertMany(hotels);
        await Restaurant.insertMany(restaurants);
        await Transportation.insertMany(transportation);
        await TravelPackage.insertMany(packages);
        await Attraction.insertMany(attractions);

        console.log('✅ Travel data seeded successfully');
        console.log(`   - ${hotels.length} hotels`);
        console.log(`   - ${restaurants.length} restaurants`);
        console.log(`   - ${transportation.length} transportation options`);
        console.log(`   - ${packages.length} travel packages`);
        console.log(`   - ${attractions.length} attractions`);

    } catch (error) {
        console.error('❌ Error seeding travel data:', error);
        throw error;
    }
}
