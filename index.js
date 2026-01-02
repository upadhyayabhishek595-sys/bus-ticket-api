const express = require("express");
const bodyParser = require("body-parser");
const { buses, trips, bookings } = require("./data");

const app = express();

/**
 * Twilio sends application/x-www-form-urlencoded
 */
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

/**
 * Health check
 */
app.get("/", (req, res) => {
  res.send("✅ Bus Ticket Booking API running");
});

/**
 * ===============================
 * WHATSAPP WEBHOOK
 * ===============================
 */
const userState = {}; // POC only (memory-based)

app.post("/whatsapp/webhook", (req, res) => {
  console.log("🔥🔥🔥 WEBHOOK HIT 🔥🔥🔥");
  console.log("BODY:", req.body);

  const from = req.body.From; // whatsapp:+91xxxx
  const message = req.body.Body?.trim();

  if (!from || !message) {
    res.type("text/xml");
    return res.send(`<Response><Message>Invalid request</Message></Response>`);
  }

  if (!userState[from]) userState[from] = { step: "ASK_FROM" };

  let reply = "";

  switch (userState[from].step) {
    case "ASK_FROM":
      reply = "🚍 Welcome to Bus Booking\nFrom kaha se jana hai?";
      userState[from].step = "ASK_TO";
      break;

    case "ASK_TO":
      userState[from].from = message;
      reply = "To kaha jana hai?";
      userState[from].step = "ASK_DATE";
      break;

    case "ASK_DATE":
      userState[from].to = message;
      reply = "Date batao (YYYY-MM-DD)";
      userState[from].step = "SHOW_BUSES";
      break;

    case "SHOW_BUSES":
      userState[from].date = message;

      const availableTrips = trips
        .filter(t => t.date === userState[from].date)
        .map(t => {
          const bus = buses.find(b => b.busId === t.busId);
          if (
            bus &&
            bus.from.toLowerCase() === userState[from].from.toLowerCase() &&
            bus.to.toLowerCase() === userState[from].to.toLowerCase()
          ) {
            return `🚌 ${t.tripId} | ₹${bus.price} | Seats: ${t.availableSeats}`;
          }
        })
        .filter(Boolean);

      if (availableTrips.length === 0) {
        reply = "❌ No buses found";
        delete userState[from];
      } else {
        reply =
          "Available buses:\n" +
          availableTrips.join("\n") +
          "\n\nTrip ID bhejo book karne ke liye";
        userState[from].step = "BOOK";
      }
      break;

    case "BOOK":
      const trip = trips.find(t => t.tripId === message);

      if (!trip || trip.availableSeats <= 0) {
        reply = "❌ Invalid Trip ID ya seats full";
        break;
      }

      trip.availableSeats -= 1;

      const bookingId = "BOOK" + Date.now();

      bookings.push({
        bookingId,
        tripId: trip.tripId,
        userPhone: from,
        bookingDate: new Date().toISOString()
      });

      reply = `🎫 Booking Confirmed!\nBooking ID: ${bookingId}`;
      delete userState[from];
      break;

    default:
      reply = "Type hi to start booking";
      userState[from] = { step: "ASK_FROM" };
  }

  res.type("text/xml");
  res.send(`<Response><Message>${reply}</Message></Response>`);
});

/**
 * ===============================
 * REST APIs
 * ===============================
 */
app.get("/api/buses", (req, res) => {
  const { from, to, date } = req.query;

  if (!from || !to || !date) {
    return res.status(400).json({ error: "from, to and date are required" });
  }

  const result = trips
    .filter(t => t.date === date)
    .map(t => {
      const bus = buses.find(b => b.busId === t.busId);
      if (
        bus &&
        bus.from.toLowerCase() === from.toLowerCase() &&
        bus.to.toLowerCase() === to.toLowerCase()
      ) {
        return {
          tripId: t.tripId,
          route: `${bus.from} → ${bus.to}`,
          price: bus.price,
          availableSeats: t.availableSeats
        };
      }
    })
    .filter(Boolean);

  res.json(result);
});

app.post("/api/book", (req, res) => {
  const { tripId, userPhone } = req.body;

  if (!tripId || !userPhone) {
    return res.status(400).json({ error: "tripId and userPhone required" });
  }

  const trip = trips.find(t => t.tripId === tripId);

  if (!trip || trip.availableSeats <= 0) {
    return res.status(409).json({ error: "No seats available" });
  }

  trip.availableSeats -= 1;

  const booking = {
    bookingId: "BOOK" + Date.now(),
    tripId,
    userPhone,
    bookingDate: new Date().toISOString()
  };

  bookings.push(booking);

  res.status(201).json({ message: "Booking confirmed", booking });
});

/**
 * ===============================
 * SERVER LISTEN
 * ===============================
 */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("🔥 Server running on port", PORT);
});
