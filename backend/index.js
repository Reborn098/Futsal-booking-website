

const express = require("express");
const cors = require("cors");
const bodyParser = require('body-parser');
const bcrypt = require("bcrypt");

const db = require('./db'); // ✅ Import db connection
const authRoutes = require('./routes/auth');
const bookingRoutes = require("./routes/bookings");
const venueRoutes = require('./routes/venues');
const bookingsRoutes = require('./routes/bookings');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

app.use('/api', authRoutes);
app.use("/api/venues", venueRoutes);
app.use("/api/venues", require("./routes/venues"));
app.use("/api/bookings", bookingRoutes);
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/bookings', bookingsRoutes);

app.get("/", (req, res) => {
  res.send("Futsal Booking API is running");
});

// ✅ Secure login route using bcrypt and promise DB
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);

    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // You can replace this with real JWT token later
    res.json({ success: true, message: "Login successful!", role: user.role, token: "dummy-token" });

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
