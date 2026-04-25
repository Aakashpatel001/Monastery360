import mongoose from "mongoose";
import dotenv from "dotenv";
import { Monastery } from "./Monastery.js";

dotenv.config();

const MONASTERY_PREFIXES = [
    'Tashi', 'Pema', 'Sanga', 'Dechen', 'Kagyu', 'Lhundrup', 'Samten', 'Choling',
    'Dubdi', 'Ranka', 'Enchey', 'Phodong', 'Ralang', 'Kartok', 'Lingdum',
    'Sanga', 'Ngadak', 'Sinon', 'Dalling', 'Yangyang', 'Kewzing', 'Ravangla'
];

const MONASTERY_SUFFIXES = [
    'Gompa', 'Monastery', 'Ling', 'Choling', 'Phodrang', 'Institute', 'Centre'
];

const DESCRIPTIONS = [
    'An ancient spiritual center known for its peaceful meditation halls.',
    'Nestled in the mountains, offering breathtaking views of Kanchenjunga.',
    'Famous for its annual mask dance festival and ancient manuscripts.',
    'A center for higher Buddhist studies and traditional art.',
    'Home to a large community of monks and a golden stupa.',
    'Known for its intricate murals and historical significance.',
    'A sacred pilgrimage site for Buddhists across the Himalayas.',
    'Preserves the ancient traditions of the Nyingma lineage.',
    'A modern architectural marvel fusing traditional style with new techniques.'
];

const BASE_IMAGES = [
    '/images/rumtek-monastery.jpg',
    '/images/Pemayangtse Monastery.jpg',
    '/images/Tashiding Monastery.webp'
];

const DISTRICT_COORDS = {
    'East': [27.3, 88.6],
    'West': [27.2, 88.2],
    'North': [27.5, 88.5],
    'South': [27.1, 88.4]
};

const generateMonasteries = (count) => {
    const districts = ['East', 'West', 'North', 'South'];
    const lineages = ['Nyingma', 'Kagyu', 'Sakya', 'Gelug'];
    const data = [];

    console.log(`Generating ${count} unique monasteries...`);

    for (let i = 0; i < count; i++) {
        const prefix = MONASTERY_PREFIXES[Math.floor(Math.random() * MONASTERY_PREFIXES.length)];
        const suffix = MONASTERY_SUFFIXES[Math.floor(Math.random() * MONASTERY_SUFFIXES.length)];
        const district = districts[Math.floor(Math.random() * districts.length)];
        const lineage = lineages[Math.floor(Math.random() * lineages.length)];
        const desc = DESCRIPTIONS[Math.floor(Math.random() * DESCRIPTIONS.length)];

        // Generate coord based on district + random jitter
        const [baseLat, baseLng] = DISTRICT_COORDS[district];
        const lat = baseLat + (Math.random() - 0.5) * 0.3;
        const lng = baseLng + (Math.random() - 0.5) * 0.3;

        // Pick a random image
        const baseImg = BASE_IMAGES[i % BASE_IMAGES.length];

        data.push({
            name: `${prefix} ${suffix} ${i + 1}`,
            description: desc,
            district: district,
            lineage: lineage,
            location: {
                type: 'Point',
                coordinates: [lng, lat] // GeoJSON is [lng, lat]
            },
            thumbnail: baseImg,
            panorama: baseImg,
            founded: 1700 + Math.floor(Math.random() * 300),
            features: ['Prayer Wheels', 'Golden Stupa', 'Meditation Hall']
        });
    }
    return data;
};

const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('🔌 Connected to MongoDB');

        // Clear existing? Optional. Let's keep safe and just append or check.
        // For now, let's assume we want to clear to have a clean slate of 200
        await Monastery.deleteMany({});
        console.log('🧹 Cleared existing monasteries');

        const monasteries = generateMonasteries(200);
        await Monastery.insertMany(monasteries);

        console.log(`✅ Successfully seeded ${monasteries.length} monasteries!`);
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding data:', error);
        process.exit(1);
    }
};

seed();
