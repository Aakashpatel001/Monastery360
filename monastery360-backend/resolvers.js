import {
  monasteries as sampleMonasteries,
  events as sampleEvents,
  hotels as sampleHotels,
  restaurants as sampleRestaurants,
  transportation as sampleTransportation,
  packages as samplePackages,
  attractions as sampleAttractions
} from "./sampleData.js";
import { Hotel, Restaurant, Transportation, TravelPackage, Attraction, TravelBooking } from "./TravelModels.js";
import { v4 as uuidv4 } from "uuid";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();
const USE_MONGO = (process.env.USE_MONGO || "false").toLowerCase() === "true";

// Email configuration (using environment variables)
const createEmailTransporter = () => {
  // For development, use ethereal email or console logging
  if (!process.env.SMTP_HOST) {
    console.log('📧 Email notifications will be logged to console (no SMTP configured)');
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

// Send booking confirmation email
async function sendBookingConfirmationEmail(booking) {
  const transporter = createEmailTransporter();

  const emailContent = `
    <h2>Booking Confirmation - Monastery360</h2>
    <p>Dear ${booking.userName},</p>
    <p>Your booking has been confirmed!</p>
    
    <h3>Booking Details:</h3>
    <ul>
      <li><strong>Confirmation Code:</strong> ${booking.confirmationCode}</li>
      <li><strong>Type:</strong> ${booking.bookingType}</li>
      <li><strong>Item:</strong> ${booking.itemName || 'N/A'}</li>
      <li><strong>Monastery:</strong> ${booking.monasteryName || 'N/A'}</li>
      <li><strong>Date:</strong> ${booking.date || booking.fromDate || 'N/A'}</li>
      <li><strong>Time:</strong> ${booking.time || 'N/A'}</li>
      <li><strong>Visitors:</strong> ${booking.visitors || 1}</li>
    </ul>
    
    ${booking.specialRequests ? `<p><strong>Special Requests:</strong> ${booking.specialRequests}</p>` : ''}
    
    <p>Thank you for choosing Monastery360!</p>
    <p>For any queries, please contact us with your confirmation code.</p>
  `;

  if (!transporter) {
    console.log('📧 Booking Confirmation Email (Console):\n', emailContent);
    return true;
  }

  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER || 'noreply@monastery360.com',
      to: booking.userEmail,
      subject: `Booking Confirmation - ${booking.confirmationCode}`,
      html: emailContent,
    });
    console.log(`✅ Email sent to ${booking.userEmail}`);
    return true;
  } catch (error) {
    console.error('❌ Error sending email:', error);
    return false;
  }
}

const resolvers = {
  JSON: {
    __serialize(value) { return value; },
    __parseValue(value) { return value; },
    __parseLiteral(ast) { return null; },
  },

  Query: {
    // Existing monastery queries
    monasteries: async () => {
      return sampleMonasteries;
    },
    monastery: async (_, { id }) => {
      return sampleMonasteries.find(m => m.id === id);
    },
    events: async () => sampleEvents,

    // Travel queries
    hotels: async (_, { monasteryId }) => {
      if (!USE_MONGO) {
        const data = sampleHotels || [];
        if (monasteryId) return data.filter(h => h.monasteryId === monasteryId);
        return data;
      }
      const query = monasteryId ? { monasteryId } : {};
      return await Hotel.find(query).sort({ rating: -1 });
    },
    hotel: async (_, { id }) => {
      if (!USE_MONGO) return sampleHotels.find(h => h.id === id);
      return await Hotel.findById(id);
    },

    restaurants: async (_, { monasteryId }) => {
      if (!USE_MONGO) {
        const data = sampleRestaurants || [];
        if (monasteryId) return data.filter(r => r.monasteryId === monasteryId);
        return data;
      }
      const query = monasteryId ? { monasteryId } : {};
      return await Restaurant.find(query).sort({ rating: -1 });
    },
    restaurant: async (_, { id }) => {
      if (!USE_MONGO) return sampleRestaurants.find(r => r.id === id);
      return await Restaurant.findById(id);
    },

    transportation: async (_, { monasteryId }) => {
      if (!USE_MONGO) {
        const data = sampleTransportation || [];
        if (monasteryId) return data.filter(t => t.monasteryId === monasteryId);
        return data;
      }
      const query = monasteryId ? { monasteryId } : {};
      return await Transportation.find(query).sort({ priceNumeric: 1 });
    },

    packages: async (_, { monasteryId }) => {
      if (!USE_MONGO) {
        const data = samplePackages || [];
        if (monasteryId) return data.filter(p => p.monasteries.includes(monasteryId));
        return data;
      }
      const query = monasteryId
        ? { monasteries: { $in: [monasteryId] } }
        : {};
      return await TravelPackage.find(query).sort({ priceNumeric: 1 });
    },
    package: async (_, { id }) => {
      if (!USE_MONGO) return samplePackages.find(p => p.id === id);
      return await TravelPackage.findById(id);
    },

    attractions: async (_, { monasteryId }) => {
      if (!USE_MONGO) {
        const data = sampleAttractions || [];
        if (monasteryId) return data.filter(a => a.monasteryId === monasteryId);
        return data;
      }
      const query = monasteryId ? { monasteryId } : {};
      return await Attraction.find(query).sort({ distanceKm: 1 });
    },
    attraction: async (_, { id }) => {
      if (!USE_MONGO) return sampleAttractions.find(a => a.id === id);
      return await Attraction.findById(id);
    },

    // Booking queries (mock for no-mongo)
    travelBooking: async (_, { id }) => {
      if (!USE_MONGO) return null;
      return await TravelBooking.findById(id);
    },
    travelBookingByConfirmation: async (_, { confirmationCode }) => {
      if (!USE_MONGO) return null;
      return await TravelBooking.findOne({ confirmationCode });
    },
    myTravelBookings: async (_, { userEmail }) => {
      if (!USE_MONGO) return [];
      return await TravelBooking.find({ userEmail }).sort({ createdAt: -1 });
    },
  },

  Mutation: {
    // Existing monastery booking
    bookVisit: async (_, { monasteryId, userName, fromDate, toDate }) => {
      return {
        id: uuidv4(),
        monasteryId,
        userName,
        fromDate: fromDate || null,
        toDate: toDate || null,
      };
    },

    // Travel booking mutations
    createTravelBooking: async (_, { input }) => {
      try {
        // Create new booking
        const booking = new TravelBooking({
          ...input,
          status: 'confirmed',
          paymentStatus: 'pending',
        });

        await booking.save();

        // Send confirmation email
        const emailSent = await sendBookingConfirmationEmail(booking);

        if (emailSent) {
          booking.emailSent = true;
          booking.emailSentAt = new Date();
          await booking.save();
        }

        console.log(`✅ Booking created: ${booking.confirmationCode}`);
        return booking;
      } catch (error) {
        console.error('❌ Error creating booking:', error);
        throw new Error('Failed to create booking');
      }
    },

    updateBookingStatus: async (_, { id, status }) => {
      try {
        const booking = await TravelBooking.findByIdAndUpdate(
          id,
          { status },
          { new: true }
        );

        if (!booking) {
          throw new Error('Booking not found');
        }

        console.log(`✅ Booking ${booking.confirmationCode} status updated to ${status}`);
        return booking;
      } catch (error) {
        console.error('❌ Error updating booking:', error);
        throw new Error('Failed to update booking status');
      }
    },

    cancelBooking: async (_, { id }) => {
      try {
        const booking = await TravelBooking.findByIdAndUpdate(
          id,
          { status: 'cancelled' },
          { new: true }
        );

        if (!booking) {
          throw new Error('Booking not found');
        }

        console.log(`✅ Booking ${booking.confirmationCode} cancelled`);

        // Optionally send cancellation email
        // await sendCancellationEmail(booking);

        return booking;
      } catch (error) {
        console.error('❌ Error cancelling booking:', error);
        throw new Error('Failed to cancel booking');
      }
    },
  }
};

export default resolvers;
