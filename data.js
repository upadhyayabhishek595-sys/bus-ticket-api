// data.js

const buses = [
  { busId: "BUS101", from: "Delhi", to: "Jaipur", totalSeats: 40, price: 500 },
  { busId: "BUS102", from: "Delhi", to: "Jaipur", totalSeats: 30, price: 650 },
  { busId: "BUS103", from: "Delhi", to: "Agra", totalSeats: 35, price: 400 },
  { busId: "BUS104", from: "Mumbai", to: "Pune", totalSeats: 40, price: 300 },
  { busId: "BUS105", from: "Mumbai", to: "Surat", totalSeats: 45, price: 550 },
  { busId: "BUS106", from: "Bangalore", to: "Chennai", totalSeats: 38, price: 450 },
  { busId: "BUS107", from: "Bangalore", to: "Hyderabad", totalSeats: 42, price: 600 },
  { busId: "BUS108", from: "Kolkata", to: "Durgapur", totalSeats: 36, price: 350 },
  { busId: "BUS109", from: "Chennai", to: "Coimbatore", totalSeats: 40, price: 500 },
  { busId: "BUS110", from: "Pune", to: "Nagpur", totalSeats: 44, price: 700 }
];

const trips = [
  // Delhi → Jaipur
  { tripId: "TRIP101", busId: "BUS101", date: "2025-01-10", availableSeats: 12 },
  { tripId: "TRIP102", busId: "BUS102", date: "2025-01-10", availableSeats: 8 },
  { tripId: "TRIP103", busId: "BUS101", date: "2025-01-11", availableSeats: 15 },
  { tripId: "TRIP104", busId: "BUS102", date: "2025-01-11", availableSeats: 6 },

  // Delhi → Agra
  { tripId: "TRIP105", busId: "BUS103", date: "2025-01-10", availableSeats: 10 },
  { tripId: "TRIP106", busId: "BUS103", date: "2025-01-11", availableSeats: 20 },

  // Mumbai → Pune
  { tripId: "TRIP107", busId: "BUS104", date: "2025-01-10", availableSeats: 18 },
  { tripId: "TRIP108", busId: "BUS104", date: "2025-01-11", availableSeats: 25 },

  // Mumbai → Surat
  { tripId: "TRIP109", busId: "BUS105", date: "2025-01-10", availableSeats: 30 },
  { tripId: "TRIP110", busId: "BUS105", date: "2025-01-11", availableSeats: 22 },

  // Bangalore → Chennai
  { tripId: "TRIP111", busId: "BUS106", date: "2025-01-10", availableSeats: 14 },
  { tripId: "TRIP112", busId: "BUS106", date: "2025-01-11", availableSeats: 19 },

  // Bangalore → Hyderabad
  { tripId: "TRIP113", busId: "BUS107", date: "2025-01-10", availableSeats: 16 },
  { tripId: "TRIP114", busId: "BUS107", date: "2025-01-11", availableSeats: 21 },

  // Kolkata → Durgapur
  { tripId: "TRIP115", busId: "BUS108", date: "2025-01-10", availableSeats: 11 },
  { tripId: "TRIP116", busId: "BUS108", date: "2025-01-11", availableSeats: 9 },

  // Chennai → Coimbatore
  { tripId: "TRIP117", busId: "BUS109", date: "2025-01-10", availableSeats: 13 },
  { tripId: "TRIP118", busId: "BUS109", date: "2025-01-11", availableSeats: 17 },

  // Pune → Nagpur
  { tripId: "TRIP119", busId: "BUS110", date: "2025-01-10", availableSeats: 20 },
  { tripId: "TRIP120", busId: "BUS110", date: "2025-01-11", availableSeats: 18 },

  // Extra load (same routes, different dates)
  { tripId: "TRIP121", busId: "BUS101", date: "2025-01-12", availableSeats: 10 },
  { tripId: "TRIP122", busId: "BUS102", date: "2025-01-12", availableSeats: 7 },
  { tripId: "TRIP123", busId: "BUS104", date: "2025-01-12", availableSeats: 22 },
  { tripId: "TRIP124", busId: "BUS105", date: "2025-01-12", availableSeats: 19 },
  { tripId: "TRIP125", busId: "BUS106", date: "2025-01-12", availableSeats: 16 },
  { tripId: "TRIP126", busId: "BUS107", date: "2025-01-12", availableSeats: 14 },
  { tripId: "TRIP127", busId: "BUS108", date: "2025-01-12", availableSeats: 12 },
  { tripId: "TRIP128", busId: "BUS109", date: "2025-01-12", availableSeats: 15 },
  { tripId: "TRIP129", busId: "BUS110", date: "2025-01-12", availableSeats: 18 },
  { tripId: "TRIP130", busId: "BUS103", date: "2025-01-12", availableSeats: 20 }
];

const bookings = [];

module.exports = { buses, trips, bookings };
    res.json({ message: "Booking successful", bookingId: booking.bookingId });