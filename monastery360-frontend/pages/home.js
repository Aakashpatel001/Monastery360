import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import MonasteryGallery from '../components/MonasteryGallery';
import InteractiveMapSection from '../components/InteractiveMapSection';
import DigitalArchives from '../components/DigitalArchives';
import TravelIntegration from '../components/TravelIntegration';
import Modal360 from '../components/Modal360';
import CommunityForum from '../components/CommunityForum';
import Footer from '../components/Footer';
import AudioGuide from '../components/AudioGuide';
import CulturalCalendar from '../components/CulturalCalendar';
import AdditionalFeatures from '../components/AdditionalFeatures';
import HeritageLens from '../components/HeritageLens';
import FavouritesPanel from '../components/FavouritesPanel';
import { saveMonasteries, getMonasteries } from '../lib/OfflineManager';

// Base sample data
const BASE_MONASTERIES = [
  {
    id: 'rumtek',
    name: 'Rumtek Monastery',
    coords: [27.3306, 88.6138],
    thumbnail: '/images/rumtek-monastery.jpg',
    panorama: '/images/rumtek-monastery.jpg',
    description: 'The largest monastery in Sikkim, known for its golden stupa and sacred relics.',
    district: 'East',
    lineage: 'Kagyu'
  },
  {
    id: 'pemayangtse',
    name: 'Pemayangtse Monastery',
    coords: [27.3039, 88.2500],
    thumbnail: '/images/Pemayangtse Monastery.jpg',
    panorama: '/images/Pemayangtse Monastery.jpg',
    description: 'One of the oldest monasteries in Sikkim with stunning Himalayan views.',
    district: 'West',
    lineage: 'Nyingma'
  },
  {
    id: 'tashiding',
    name: 'Tashiding Monastery',
    coords: [27.3442, 88.2758],
    thumbnail: '/images/Tashiding Monastery.webp',
    panorama: '/images/Tashiding Monastery.webp',
    description: 'Sacred hilltop monastery believed to be the holiest in Sikkim.',
    district: 'West',
    lineage: 'Nyingma'
  },
];

// Real Monastery Data compiled from research
const REAL_MONASTERIES = [
  // West Sikkim
  { name: 'Pemayangtse Monastery', id: 'pemayangtse', district: 'West', lineage: 'Nyingma' },
  { name: 'Tashiding Monastery', id: 'tashiding', district: 'West', lineage: 'Nyingma' },
  { name: 'Dubdi Monastery', id: 'dubdi', district: 'West', lineage: 'Nyingma' },
  { name: 'Sanga Choeling Monastery', district: 'West', lineage: 'Nyingma' },
  { name: 'Rinchenpung Monastery', district: 'West', lineage: 'Nyingma' },
  { name: 'Silnon Monastery', district: 'West', lineage: 'Nyingma' },
  { name: 'Melli-Atsing Monastery', district: 'West', lineage: 'Nyingma' },
  { name: 'Lhuntse Monastery', district: 'West', lineage: 'Nyingma' },
  { name: 'Hungri Monastery', district: 'West', lineage: 'Nyingma' },

  // East Sikkim
  { name: 'Rumtek Monastery', id: 'rumtek', district: 'East', lineage: 'Kagyu' },
  { name: 'Enchey Monastery', id: 'enchey', district: 'East', lineage: 'Nyingma' },
  { name: 'Phodong Monastery', district: 'East', lineage: 'Kagyu' },
  { name: 'Ranka (Lingdum) Monastery', district: 'East', lineage: 'Kagyu' },
  { name: 'Old Rumtek Monastery', district: 'East', lineage: 'Kagyu' },
  { name: 'Kathog Dorjeden Monastery', district: 'East', lineage: 'Nyingma' },
  { name: 'Rinak Monastery', district: 'East', lineage: 'Nyingma' },
  { name: 'Pabyuk Monastery', district: 'East', lineage: 'Nyingma' },
  { name: 'Tsuklakhang Monastery', district: 'East', lineage: 'Nyingma' },
  { name: 'Gonjang Monastery', district: 'East', lineage: 'Nyingma' },
  { name: 'Takchi Monastery', district: 'East', lineage: 'Nyingma' },

  // North Sikkim
  { name: 'Phensang Monastery', district: 'North', lineage: 'Nyingma' },
  { name: 'Labrang Monastery', district: 'North', lineage: 'Nyingma' },
  { name: 'Lachung Monastery', district: 'North', lineage: 'Nyingma' },
  { name: 'Lachen Monastery', district: 'North', lineage: 'Nyingma' },
  { name: 'Tholung Monastery', district: 'North', lineage: 'Nyingma' },
  { name: 'Hee Gyathang Monastery', district: 'North', lineage: 'Nyingma' },
  { name: 'Ringhim Monastery', district: 'North', lineage: 'Nyingma' },

  // South Sikkim
  { name: 'Ralang Monastery', id: 'ralang', district: 'South', lineage: 'Kagyu' },
  { name: 'Namchi Monastery', district: 'South', lineage: 'Nyingma' },
  { name: 'Tendong Gumpa', district: 'South', lineage: 'Nyingma' },
  { name: 'Kewzing Monastery', district: 'South', lineage: 'Kagyu' },
  { name: 'Yangyang Monastery', district: 'South', lineage: 'Nyingma' },
  { name: 'Dalling Monastery', district: 'South', lineage: 'Nyingma' },
  { name: 'Bermiok Monastery', district: 'South', lineage: 'Kagyu' },
  { name: 'Bon Monastery', district: 'South', lineage: 'Bon' },
  { name: 'Doling Monastery', district: 'South', lineage: 'Nyingma' },
  { name: 'Ngadak Monastery', district: 'South', lineage: 'Nyingma' },
  { name: 'Serdup Choling Monastery', district: 'South', lineage: 'Kagyu' }
];

// Fallback for generating extra to reach 200+ if real list runs out
const MONASTERY_PREFIXES = [
  'Tashi', 'Pema', 'Sanga', 'Dechen', 'Kagyu', 'Lhundrup', 'Samten', 'Choling',
  'Dubdi', 'Ranka', 'Enchey', 'Phodong', 'Ralang', 'Kartok', 'Lingdum'
];
const MONASTERY_SUFFIXES = ['Gompa', 'Monastery', 'Ling', 'Centre'];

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

const DISTRICT_COORDS = {
  'East': [27.3, 88.6],
  'West': [27.2, 88.2],
  'North': [27.5, 88.5],
  'South': [27.1, 88.4]
};

const generateDummyMonasteries = (count) => {
  const data = [];

  // 1. Add Real Monasteries First
  REAL_MONASTERIES.forEach((real, index) => {
    // Check if this real monastery is one of our BASE ones (to keep original images working)
    const baseMatch = BASE_MONASTERIES.find(b => b.name === real.name);

    // Dynamic Image Path (Default)
    let imagePath = `/images/monasteries/${real.name.toLowerCase().replace(/ /g, '-').replace(/[()]/g, '')}.jpg`;

    // If it's a base monastery, use the original image we know exists
    if (baseMatch) {
      imagePath = baseMatch.thumbnail;
    }

    const [baseLat, baseLng] = DISTRICT_COORDS[real.district];

    // Slight fuzz to not stack perfectly on center
    // BUT if it's a base monastery, keep its exact coords for accuracy
    let lat = baseLat + (Math.random() - 0.5) * 0.15;
    let lng = baseLng + (Math.random() - 0.5) * 0.15;

    if (baseMatch) {
      lat = baseMatch.coords[0];
      lng = baseMatch.coords[1];
    }

    data.push({
      id: real.id || (baseMatch ? baseMatch.id : `real-monastery-${index}`),
      name: real.name,
      coords: [lat, lng],
      thumbnail: imagePath,
      panorama: imagePath,
      description: baseMatch ? baseMatch.description : `A historic ${real.lineage} monastery located in ${real.district} Sikkim.`,
      district: real.district,
      lineage: real.lineage
    });
  });

  // 2. Fill the rest with procedural names to reach target count (e.g. 200)
  const remainingCount = count - data.length;
  const districts = ['East', 'West', 'North', 'South'];
  const lineages = ['Nyingma', 'Kagyu', 'Sakya', 'Gelug'];

  for (let i = 0; i < remainingCount; i++) {
    const prefix = MONASTERY_PREFIXES[Math.floor(Math.random() * MONASTERY_PREFIXES.length)];
    const suffix = MONASTERY_SUFFIXES[Math.floor(Math.random() * MONASTERY_SUFFIXES.length)];
    const district = districts[Math.floor(Math.random() * districts.length)];
    const lineage = lineages[Math.floor(Math.random() * lineages.length)];

    const [baseLat, baseLng] = DISTRICT_COORDS[district];
    const lat = baseLat + (Math.random() - 0.5) * 0.3;
    const lng = baseLng + (Math.random() - 0.5) * 0.3;

    const baseImg = BASE_MONASTERIES[i % BASE_MONASTERIES.length].thumbnail;

    data.push({
      id: `gen-monastery-${i}`,
      name: `${prefix} ${suffix} ${i + 1}`,
      coords: [lat, lng],
      thumbnail: baseImg,
      panorama: baseImg,
      description: 'A beautiful monastery in the Himalayan mountains.',
      district: district,
      lineage: lineage
    });
  }
  return data;
};

export default function Monastery360Page() {
  const [monasteries, setMonasteries] = useState(BASE_MONASTERIES);
  const [selected, setSelected] = useState(BASE_MONASTERIES[0]);
  const [show360, setShow360] = useState(false);
  const [showHeritageLens, setShowHeritageLens] = useState(false);
  const [planVisitMonastery, setPlanVisitMonastery] = useState(null);
  const [isOffline, setIsOffline] = useState(false);
  const [showFavourites, setShowFavourites] = useState(false);

  useEffect(() => {
    // Initial Data Load & Offline Logic
    const loadData = async () => {
      try {
        if (navigator.onLine) {
          // SIMULATION: In a real app, fetch from API here.
          // For demo, we generate 200+ local items to prove scalability.
          const allData = generateDummyMonasteries(200);
          setMonasteries(allData);
          setSelected(allData[0]);

          // Cache for offline use
          await saveMonasteries(allData);
          setIsOffline(false);
        } else {
          // Offline: Load from IndexedDB
          console.log('App is offline, loading from DB...');
          const cachedData = await getMonasteries();
          if (cachedData && cachedData.length > 0) {
            setMonasteries(cachedData);
            setSelected(cachedData[0]);
            setIsOffline(true);
          }
        }
      } catch (error) {
        console.error('Data load error:', error);
      }
    };

    loadData();

    // Listen for connectivity changes
    const handleOnline = () => { setIsOffline(false); loadData(); };
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Handle shareable URL params: ?monastery=id&view=vr
    const params = new URLSearchParams(window.location.search);
    const monasteryParam = params.get('monastery');
    const viewParam = params.get('view');
    if (monasteryParam) {
      const allData = generateDummyMonasteries(200);
      const target = allData.find(m => m.id === monasteryParam);
      if (target) {
        setSelected(target);
        if (viewParam === 'vr') setShow360(true);
        setTimeout(() => {
          document.getElementById('monasteries')?.scrollIntoView({ behavior: 'smooth' });
        }, 800);
      }
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleOpen360 = (monastery) => {
    setSelected(monastery);
    setShow360(true);
  };

  const handleOpenHeritageLens = (monastery) => {
    setSelected(monastery);
    setShowHeritageLens(true);
  };

  const handlePlanVisit = (monastery) => {
    setPlanVisitMonastery(monastery);
    document.getElementById('travel-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Head>
        <title>Monastery360 - Sacred Monasteries of Sikkim</title>
        <meta name="description" content="Explore Sikkim's sacred monasteries in 360° VR" />
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </Head>

      <div className="min-h-screen bg-[var(--light)] text-gray-800 font-sans">
        <Navbar />

        {isOffline && (
          <div className="bg-yellow-500 text-white text-center py-2 px-4 shadow-md sticky top-[60px] z-50">
            <i className="fas fa-wifi-slash mr-2"></i>
            You are currently offline. Viewing cached content.
          </div>
        )}

        <Hero />

        <Features
          monasteries={monasteries.slice(0, 3)} // Show just a few in features
          selected={selected}
          onSelectMonastery={setSelected}
        />

        <MonasteryGallery
          monasteries={monasteries}
          onOpen360={handleOpen360}
          onOpenHeritageLens={handleOpenHeritageLens}
          onPlanVisit={handlePlanVisit}
        />

        <InteractiveMapSection
          monasteries={monasteries}
          selected={selected}
          onSelectMonastery={setSelected}
          onOpen360={handleOpen360}
        />

        <DigitalArchives />

        <TravelIntegration monastery={planVisitMonastery || selected} />

        <CulturalCalendar />

        <AdditionalFeatures />

        <CommunityForum />

        <Footer />

        {/* Floating Favourites Button */}
        <button
          onClick={() => setShowFavourites(true)}
          className="fixed bottom-6 right-6 z-[1000] w-14 h-14 rounded-full bg-gradient-to-br from-[#8b0000] to-[#c0392b] text-white shadow-2xl hover:scale-110 transition-all duration-200 flex items-center justify-center"
          title="View Favourites"
          id="favourites-btn"
        >
          <i className="fas fa-heart text-xl"></i>
        </button>

        {/* Favourites Panel */}
        <FavouritesPanel isOpen={showFavourites} onClose={() => setShowFavourites(false)} />

        {/* Modals */}
        {show360 && (
          <Modal360
            isOpen={show360}
            onClose={() => setShow360(false)}
            monastery={selected}
          />
        )}

        {showHeritageLens && (
          <HeritageLens
            monastery={selected}
            onClose={() => setShowHeritageLens(false)}
            monasteryName={selected?.name} // Pass name safely
          />
        )}
      </div>
    </>
  );
}
