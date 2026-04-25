export const monasteries = [
  {
    id: "rumtek",
    name: "Rumtek Monastery",
    description: "Historic monastery with murals.",
    coords: [88.6304, 27.1425],
    thumbnail: "/samples/rumtek-thumb.jpg",
    panorama: "/samples/rumtek-360.jpg",
  },
  {
    id: "tashiding",
    name: "Tashiding Monastery",
    description: "Cliff-top monastery with views.",
    coords: [88.349, 27.330],
    thumbnail: "/samples/tashiding-thumb.jpg",
    panorama: "/samples/tashiding-360.jpg",
  },
];

export const events = [
  { id: "e1", title: "Losar Festival", date: "2025-02-09", description: "Tibetan new year celebration" },
  { id: "e2", title: "Butter Lamp Ceremony", date: "2025-09-15", description: "Evening ritual with butter lamps" }
];
// Sample Travel Data
export const hotels = [
  {
    id: "h1",
    name: "Sikkim Retreat",
    location: "Gangtok",
    monasteryId: "rumtek",
    distance: "2 km from Rumtek",
    rating: 4.5,
    price: "₹3,500",
    priceNumeric: 3500,
    image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/497334444.jpg?k=b4eef03683f12d832960686940df524b02555543c8ce33ce4ce456740c06173d&o=&hp=1",
    images: ["https://cf.bstatic.com/xdata/images/hotel/max1024x768/497334444.jpg?k=b4eef03683f12d832960686940df524b02555543c8ce33ce4ce456740c06173d&o=&hp=1"],
    amenities: ["WiFi", "Breakfast", "Mountain View"],
    description: "A peaceful retreat offering stunning views of the Himalayas.",
    availability: true,
    contactPhone: "+91 98765 43210",
    contactEmail: "info@sikkimretreat.com",
    address: "Gangtok, Sikkim",
    coords: [88.6138, 27.3314],
  },
  {
    id: "h2",
    name: "Cloud 9 Hotel",
    location: "Pelling",
    monasteryId: "pemayangtse",
    distance: "1 km from Pemayangtse",
    rating: 4.2,
    price: "₹2,800",
    priceNumeric: 2800,
    image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/334237585.jpg?k=5b5722a559e25442111d88a18359550302b4878a87383a45c345119097725916&o=&hp=1",
    images: ["https://cf.bstatic.com/xdata/images/hotel/max1024x768/334237585.jpg?k=5b5722a559e25442111d88a18359550302b4878a87383a45c345119097725916&o=&hp=1"],
    amenities: ["Heater", "Restaurant", "Parking"],
    description: "Comfortable stay near the historic monastery.",
    availability: true,
    contactPhone: "+91 98765 12345",
    contactEmail: "stay@cloud9hotel.com",
    address: "Pelling, Sikkim",
    coords: [88.2329, 27.3060],
  }
];

export const restaurants = [
  {
    id: "r1",
    name: "Himalayan Delights",
    location: "Gangtok",
    monasteryId: "rumtek",
    cuisine: "Tibetan & Sikkimese",
    rating: 4.7,
    price: "₹₹",
    priceRange: "₹500 - ₹1000",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/4f/22/92/cafe-live-loud.jpg?w=600&h=400&s=1",
    images: ["https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/4f/22/92/cafe-live-loud.jpg?w=600&h=400&s=1"],
    specialties: ["Momo", "Thukpa"],
    description: "Authentic local flavors in a cozy setting.",
    openingHours: "10:00 AM - 10:00 PM",
    contactPhone: "+91 99999 88888",
    acceptsReservations: true,
    coords: [88.6138, 27.3314],
  },
  {
    id: "r2",
    name: "Lotus Cafe",
    location: "Pelling",
    monasteryId: "pemayangtse",
    cuisine: "Vegetarian",
    rating: 4.5,
    price: "₹₹",
    priceRange: "₹300 - ₹800",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/37/eb/8c/lotus-bakery.jpg?w=600&h=400&s=1",
    images: ["https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/37/eb/8c/lotus-bakery.jpg?w=600&h=400&s=1"],
    specialties: ["Butter Tea", "Khapse"],
    description: "Quiet cafe serving traditional snacks.",
    openingHours: "8:00 AM - 8:00 PM",
    contactPhone: "+91 77777 66666",
    acceptsReservations: false,
    coords: [88.2329, 27.3060],
  }
];

export const transportation = [
  {
    id: "t1",
    type: "Taxi",
    name: "Local Taxi Stand",
    service: "Drop to Rumtek",
    monasteryId: "rumtek",
    price: "₹500",
    priceNumeric: 500,
    icon: "fa-taxi",
    description: "Reliable local taxi service.",
    features: ["4 Seater", "AC available"],
    availability: true,
    capacity: 4,
    contactPhone: "+91 55555 44444",
    contactEmail: null,
  },
  {
    id: "t2",
    type: "Bus",
    name: "SNT Bus",
    service: "Gangtok to Pelling",
    monasteryId: "pemayangtse",
    price: "₹200",
    priceNumeric: 200,
    icon: "fa-bus",
    description: "Government bus service.",
    features: ["Regular departures", "Affordable"],
    availability: true,
    capacity: 40,
    contactPhone: "03592 222222",
    contactEmail: null,
  }
];

export const packages = [
  {
    id: "p1",
    name: "Spiritual Sikkim Tour",
    duration: "3 Days / 2 Nights",
    durationDays: 3,
    price: "₹12,000",
    priceNumeric: 12000,
    image: "https://www.esikkimtourism.in/wp-content/uploads/2018/10/climate-bnnr.jpg",
    images: ["https://www.esikkimtourism.in/wp-content/uploads/2018/10/climate-bnnr.jpg"],
    includes: ["Hotel", "Meals", "Transport"],
    monasteries: ["rumtek", "pemayangtse"],
    description: "A comprehensive tour of major monasteries.",
    itinerary: [
      { day: 1, title: "Arrival", activities: ["Pickup from airport", "Check-in"] },
      { day: 2, title: "Monastery Visit", activities: ["Rumtek Monastery", "Meditation session"] },
      { day: 3, title: "Departure", activities: ["Souvenir shopping", "Drop to airport"] }
    ],
    availability: true,
    maxGroupSize: 10,
    difficulty: "Easy",
    contactPhone: "+91 12345 67890",
    contactEmail: "tours@spiritualsikkim.com",
  }
];

export const attractions = [
  {
    id: "a1",
    name: "Ban Jhakri Falls",
    type: "Nature",
    monasteryId: "rumtek",
    distance: "5 km from Rumtek",
    distanceKm: 5,
    image: "https://www.wambul.com/wp-content/uploads/2021/05/Ban-Jhakri-Falls-768x512.jpg",
    images: ["https://www.wambul.com/wp-content/uploads/2021/05/Ban-Jhakri-Falls-768x512.jpg"],
    description: "A beautiful waterfall and energy park.",
    entryFee: "₹50",
    openingHours: "8:00 AM - 6:00 PM",
    bestTimeToVisit: "All year",
    coords: [88.6200, 27.3400],
    activities: ["Sightseeing", "Photography"],
  }
];
