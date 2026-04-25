import { gql } from "graphql-tag";

const typeDefs = gql`
  type Monastery {
    id: ID!
    name: String!
    description: String
    coords: [Float!]!
    thumbnail: String
    panorama: String
  }

  type ArchiveItem {
    id: ID!
    title: String
    description: String
    filePath: String
    translations: JSON
  }

  scalar JSON

  type Event {
    id: ID!
    title: String!
    date: String
    description: String
  }

  type Booking {
    id: ID!
    monasteryId: ID!
    userName: String!
    fromDate: String
    toDate: String
  }

  # Travel-related types
  type Hotel {
    id: ID!
    name: String!
    location: String!
    monasteryId: String
    distance: String
    rating: Float
    price: String
    priceNumeric: Float
    image: String
    images: [String]
    amenities: [String]
    description: String
    availability: Boolean
    contactPhone: String
    contactEmail: String
    address: String
    coords: [Float]
  }

  type Restaurant {
    id: ID!
    name: String!
    location: String!
    monasteryId: String
    cuisine: String
    rating: Float
    price: String
    priceRange: String
    image: String
    images: [String]
    specialties: [String]
    description: String
    openingHours: String
    contactPhone: String
    acceptsReservations: Boolean
    coords: [Float]
  }

  type Transportation {
    id: ID!
    type: String!
    name: String!
    service: String
    monasteryId: String
    price: String
    priceNumeric: Float
    icon: String
    description: String
    features: [String]
    availability: Boolean
    capacity: Int
    contactPhone: String
    contactEmail: String
  }

  type Itinerary {
    day: Int
    title: String
    activities: [String]
  }

  type TravelPackage {
    id: ID!
    name: String!
    duration: String
    durationDays: Int
    price: String
    priceNumeric: Float
    image: String
    images: [String]
    includes: [String]
    monasteries: [String]
    description: String
    itinerary: [Itinerary]
    availability: Boolean
    maxGroupSize: Int
    difficulty: String
    contactPhone: String
    contactEmail: String
  }

  type Attraction {
    id: ID!
    name: String!
    type: String
    monasteryId: String
    distance: String
    distanceKm: Float
    image: String
    images: [String]
    description: String
    entryFee: String
    openingHours: String
    bestTimeToVisit: String
    coords: [Float]
    activities: [String]
  }

  type TravelBooking {
    id: ID!
    bookingType: String!
    itemType: String
    itemId: ID
    itemName: String
    monasteryId: String
    monasteryName: String
    userName: String!
    userEmail: String!
    userPhone: String!
    date: String
    time: String
    fromDate: String
    toDate: String
    visitors: Int
    specialRequests: String
    status: String
    confirmationCode: String
    totalAmount: Float
    currency: String
    paymentStatus: String
    paymentId: String
    emailSent: Boolean
    emailSentAt: String
    notes: String
    createdAt: String
    updatedAt: String
  }

  # Input types for mutations
  input TravelBookingInput {
    bookingType: String!
    itemType: String
    itemId: ID
    itemName: String
    monasteryId: String
    monasteryName: String
    userName: String!
    userEmail: String!
    userPhone: String!
    date: String
    time: String
    fromDate: String
    toDate: String
    visitors: Int
    specialRequests: String
  }

  type Query {
    monasteries: [Monastery!]!
    monastery(id: ID!): Monastery
    events: [Event!]!
    
    # Travel queries
    hotels(monasteryId: String): [Hotel!]!
    hotel(id: ID!): Hotel
    restaurants(monasteryId: String): [Restaurant!]!
    restaurant(id: ID!): Restaurant
    transportation(monasteryId: String): [Transportation!]!
    packages(monasteryId: String): [TravelPackage!]!
    package(id: ID!): TravelPackage
    attractions(monasteryId: String): [Attraction!]!
    attraction(id: ID!): Attraction
    
    # Booking queries
    travelBooking(id: ID!): TravelBooking
    travelBookingByConfirmation(confirmationCode: String!): TravelBooking
    myTravelBookings(userEmail: String!): [TravelBooking!]!
  }

  type Mutation {
    bookVisit(monasteryId: ID!, userName: String!, fromDate: String, toDate: String): Booking
    
    # Travel booking mutations
    createTravelBooking(input: TravelBookingInput!): TravelBooking
    updateBookingStatus(id: ID!, status: String!): TravelBooking
    cancelBooking(id: ID!): TravelBooking
  }
`;

export default typeDefs;
