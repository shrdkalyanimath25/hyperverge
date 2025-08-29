const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, "data.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Load or initialize DB
let db = { seats: [], history: [] };
if (fs.existsSync(DATA_FILE)) {
  try {
    db = JSON.parse(fs.readFileSync(DATA_FILE));
  } catch (e) {
    console.error("Failed to read data.json, reinitializing.");
  }
}

if (!db.seats || db.seats.length !== 40) {
  db.seats = Array.from({ length: 40 }, (_, i) => ({
    number: i + 1,
    booked: false,
    name: null,
    age: null,
    gender: null,
    email: null,
    phone: null,
    time: null,
  }));
  db.history = [];
  fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2));
}

function saveDB() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2));
}

// ---------------- APIs ---------------- //

// GET seats + stats
app.get("/api/seats", (req, res) => {
  const seats = db.seats;
  const total = seats.length;
  const booked = seats.filter((s) => s.booked).length;
  const available = total - booked;
  res.json({ seats, total, booked, available });
});

// GET full booking history (admin)
app.get("/api/history", (req, res) => {
  res.json(db.history.slice().reverse());
});

// GET user's booking history by phone
app.get("/api/my-bookings/:phone", (req, res) => {
  const phone = req.params.phone;
  if (!phone) return res.status(400).json({ success: false, error: "Phone required" });

  const userBookings = db.seats
    .filter(seat => seat.booked && seat.phone === phone)
    .map(seat => ({
      seatNumber: seat.number,
      name: seat.name,
      age: seat.age,
      gender: seat.gender,
      email: seat.email,
      phone: seat.phone,
      time: seat.time,
    }));

  res.json(userBookings);
});

// POST /api/book
app.post("/api/book", (req, res) => {
  const { seatNumber, name, age, gender, email, phone } = req.body;
  const num = parseInt(seatNumber, 10);

  if (!num || !name || !phone) {
    return res.status(400).json({ success: false, error: "seatNumber, name and phone required" });
  }

  const seat = db.seats.find((s) => s.number === num);
  if (!seat) return res.status(400).json({ success: false, error: "Invalid seat number" });
  if (seat.booked) return res.status(400).json({ success: false, error: "Seat already booked" });

  seat.booked = true;
  seat.name = name;
  seat.age = age || null;
  seat.gender = gender || null;
  seat.email = email || null;
  seat.phone = phone;
  seat.time = new Date().toISOString();

  db.history.push({
    seatNumber: num,
    name,
    age: age || null,
    gender: gender || null,
    email: email || null,
    phone,
    action: "booked",
    time: seat.time,
  });

  saveDB();
  res.json({ success: true });
});

// POST /api/cancel (admin)
app.post("/api/cancel", (req, res) => {
  const { seatNumber } = req.body;
  const num = parseInt(seatNumber, 10);

  if (!num) return res.status(400).json({ success: false, error: "seatNumber required" });

  const seat = db.seats.find((s) => s.number === num);
  if (!seat) return res.status(400).json({ success: false, error: "Invalid seat number" });
  if (!seat.booked) return res.status(400).json({ success: false, error: "Seat not booked" });

  seat.booked = false;
  seat.name = null;
  seat.age = null;
  seat.gender = null;
  seat.email = null;
  seat.phone = null;
  seat.time = null;

  db.history.push({
    seatNumber: num,
    action: "cancelled",
    time: new Date().toISOString(),
  });

  saveDB();
  res.json({ success: true });
});

// POST /api/my-cancel (user can cancel only own booking)
app.post("/api/my-cancel", (req, res) => {
  const { seatNumber, phone } = req.body;
  const num = parseInt(seatNumber, 10);
  if (!num || !phone) return res.status(400).json({ success: false, error: "seatNumber and phone required" });

  const seat = db.seats.find(s => s.number === num);
  if (!seat) return res.status(400).json({ success: false, error: "Invalid seat number" });
  if (!seat.booked) return res.status(400).json({ success: false, error: "Seat not booked" });
  if (seat.phone !== phone) return res.status(403).json({ success: false, error: "Cannot cancel this seat" });

  seat.booked = false;
  seat.name = null;
  seat.age = null;
  seat.gender = null;
  seat.email = null;
  seat.phone = null;
  seat.time = null;

  db.history.push({
    seatNumber: num,
    action: "cancelled",
    time: new Date().toISOString(),
  });

  saveDB();
  res.json({ success: true });
});

// Admin login
app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body;
  const ADMIN_USER = "admin";
  const ADMIN_PASS = "admin123";

  if (username === ADMIN_USER && password === ADMIN_PASS) {
    return res.json({ success: true });
  } else {
    return res.json({ success: false, error: "Invalid credentials" });
  }
});

// Admin reset - clears bookings and history
app.post("/api/admin/reset", (req, res) => {
  db.seats.forEach((s) => {
    s.booked = false;
    s.name = null;
    s.age = null;
    s.gender = null;
    s.email = null;
    s.phone = null;
    s.time = null;
  });

  db.history = [];
  saveDB();
  res.json({ success: true });
});

// fallback to index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`🚍 Server running at http://localhost:${PORT}`);
});
