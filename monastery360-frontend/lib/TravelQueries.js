import { gql } from '@apollo/client';

// Hotel Queries
export const GET_HOTELS = gql`
  query GetHotels($monasteryId: String) {
    hotels(monasteryId: $monasteryId) {
      id
      name
      location
      monasteryId
      distance
      rating
      price
      priceNumeric
      image
      images
      amenities
      description
      availability
      contactPhone
      contactEmail
      coords
    }
  }
`;

export const GET_HOTEL = gql`
  query GetHotel($id: ID!) {
    hotel(id: $id) {
      id
      name
      location
      monasteryId
      distance
      rating
      price
      priceNumeric
      image
      images
      amenities
      description
      availability
      contactPhone
      contactEmail
      address
      coords
    }
  }
`;

// Restaurant Queries
export const GET_RESTAURANTS = gql`
  query GetRestaurants($monasteryId: String) {
    restaurants(monasteryId: $monasteryId) {
      id
      name
      location
      monasteryId
      cuisine
      rating
      price
      priceRange
      image
      images
      specialties
      description
      openingHours
      contactPhone
      acceptsReservations
      coords
    }
  }
`;

// Transportation Queries
export const GET_TRANSPORTATION = gql`
  query GetTransportation($monasteryId: String) {
    transportation(monasteryId: $monasteryId) {
      id
      type
      name
      service
      monasteryId
      price
      priceNumeric
      icon
      description
      features
      availability
      capacity
      contactPhone
      contactEmail
    }
  }
`;

// Package Queries
export const GET_PACKAGES = gql`
  query GetPackages($monasteryId: String) {
    packages(monasteryId: $monasteryId) {
      id
      name
      duration
      durationDays
      price
      priceNumeric
      image
      images
      includes
      monasteries
      description
      itinerary {
        day
        title
        activities
      }
      availability
      maxGroupSize
      difficulty
      contactPhone
      contactEmail
    }
  }
`;

export const GET_PACKAGE = gql`
  query GetPackage($id: ID!) {
    package(id: $id) {
      id
      name
      duration
      durationDays
      price
      priceNumeric
      image
      images
      includes
      monasteries
      description
      itinerary {
        day
        title
        activities
      }
      availability
      maxGroupSize
      difficulty
      contactPhone
      contactEmail
    }
  }
`;

// Attraction Queries
export const GET_ATTRACTIONS = gql`
  query GetAttractions($monasteryId: String) {
    attractions(monasteryId: $monasteryId) {
      id
      name
      type
      monasteryId
      distance
      distanceKm
      image
      images
      description
      entryFee
      openingHours
      bestTimeToVisit
      coords
      activities
    }
  }
`;

// Booking Queries
export const GET_TRAVEL_BOOKING = gql`
  query GetTravelBooking($id: ID!) {
    travelBooking(id: $id) {
      id
      bookingType
      itemType
      itemId
      itemName
      monasteryId
      monasteryName
      userName
      userEmail
      userPhone
      date
      time
      fromDate
      toDate
      visitors
      specialRequests
      status
      confirmationCode
      totalAmount
      currency
      paymentStatus
      emailSent
      createdAt
      updatedAt
    }
  }
`;

export const GET_BOOKING_BY_CONFIRMATION = gql`
  query GetBookingByConfirmation($confirmationCode: String!) {
    travelBookingByConfirmation(confirmationCode: $confirmationCode) {
      id
      bookingType
      itemType
      itemId
      itemName
      monasteryId
      monasteryName
      userName
      userEmail
      userPhone
      date
      time
      fromDate
      toDate
      visitors
      specialRequests
      status
      confirmationCode
      totalAmount
      currency
      paymentStatus
      emailSent
      createdAt
      updatedAt
    }
  }
`;

export const GET_MY_BOOKINGS = gql`
  query GetMyBookings($userEmail: String!) {
    myTravelBookings(userEmail: $userEmail) {
      id
      bookingType
      itemName
      monasteryName
      date
      time
      fromDate
      toDate
      visitors
      status
      confirmationCode
      totalAmount
      createdAt
    }
  }
`;

// Booking Mutations
export const CREATE_TRAVEL_BOOKING = gql`
  mutation CreateTravelBooking($input: TravelBookingInput!) {
    createTravelBooking(input: $input) {
      id
      bookingType
      itemType
      itemId
      itemName
      monasteryId
      monasteryName
      userName
      userEmail
      userPhone
      date
      time
      fromDate
      toDate
      visitors
      specialRequests
      status
      confirmationCode
      totalAmount
      currency
      paymentStatus
      emailSent
      createdAt
    }
  }
`;

export const UPDATE_BOOKING_STATUS = gql`
  mutation UpdateBookingStatus($id: ID!, $status: String!) {
    updateBookingStatus(id: $id, status: $status) {
      id
      status
      confirmationCode
    }
  }
`;

export const CANCEL_BOOKING = gql`
  mutation CancelBooking($id: ID!) {
    cancelBooking(id: $id) {
      id
      status
      confirmationCode
    }
  }
`;
