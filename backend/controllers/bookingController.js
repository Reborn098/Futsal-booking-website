const db = require('../db');
const formatDateLocal = (date) => {
  const offset = date.getTimezoneOffset(); // in minutes
  const localDate = new Date(date.getTime() - offset * 60000);
  return localDate.toISOString().split("T")[0]; // "YYYY-MM-DD"
};

// 📌 1. Make a booking
const makeBooking = async (req, res) => {
  const { venueId, date, slotTime, paymentMethod, paymentStatus } = req.body;

  try {
    console.log("📥 Booking Request:", { venueId, date, slotTime, paymentMethod, paymentStatus });

    const [existingBooking] = await db.query(
      'SELECT * FROM bookings WHERE venue_id = ? AND date = ? AND slot_time = ?',
      [venueId, date, slotTime]
    );

    if (existingBooking.length > 0) {
      console.log("❌ Slot already booked");
      return res.status(400).json({ success: false, message: 'Slot already booked' });
    }

    await db.query(
      'INSERT INTO bookings (venue_id, date, slot_time, payment_method, payment_status, created_at) VALUES (?, ?, ?, ?, ?, NOW())',
      [venueId, date, slotTime, paymentMethod, paymentStatus]
    );

    console.log("✅ Booking inserted successfully");
    return res.json({ success: true });
  } catch (err) {
    console.error('❌ Booking failed:', err);
    res.status(500).json({ success: false, message: 'Server error or slot may already be booked' });
  }
};

// 📌 2. Get all bookings
const getBookings = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT b.*, v.name AS venue_name
      FROM bookings b
      JOIN venues v ON b.venue_id = v.id
      ORDER BY b.date DESC, b.slot_time
    `);
    res.json(rows);
  } catch (err) {
    console.error('Error fetching bookings:', err);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};

// 📌 3. Cancel a booking
const cancelBooking = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM bookings WHERE id = ?', [id]);
    res.json({ success: true });
  } catch (err) {
    console.error('Error cancelling booking:', err);
    res.status(500).json({ error: 'Failed to cancel booking' });
  }
};

// 📌 4. Reschedule a booking
const rescheduleBooking = async (req, res) => {
  const { id } = req.params;
  const { newDate, newSlotTime } = req.body;

  try {
    // Check if the new slot is already booked
    const [existing] = await db.query(
      'SELECT * FROM bookings WHERE venue_id = (SELECT venue_id FROM bookings WHERE id = ?) AND date = ? AND slot_time = ?',
      [id, newDate, newSlotTime]
    );

    if (existing.length > 0) {
      return res.status(400).json({ success: false, message: 'New slot already booked' });
    }

    await db.query(
      'UPDATE bookings SET date = ?, slot_time = ? WHERE id = ?',
      [newDate, newSlotTime, id]
    );

    res.json({ success: true });
  } catch (err) {
    console.error('Error rescheduling booking:', err);
    res.status(500).json({ error: 'Failed to reschedule booking' });
  }
};

// 📌 5. Get availability for all venues (date-based booking status)
const getAvailability = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT venue_id, date, COUNT(*) AS booked_count
      FROM bookings
      GROUP BY venue_id, date
    `);
    res.json(rows);
  } catch (err) {
    console.error('Error fetching availability:', err);
    res.status(500).json({ error: 'Failed to fetch availability' });
  }
};

// 📌 6. Get booked slots for a venue and date
const getAvailabilityByVenue = async (req, res) => {
  const { venueId, date } = req.query;

  if (!venueId || !date) {
    return res.status(400).json({ error: 'Missing venueId or date' });
  }

  try {
    const [rows] = await db.query(
      'SELECT slot_time FROM bookings WHERE venue_id = ? AND date = ?',
      [venueId, date]
    );

    const bookedSlots = rows.map(row => row.slot_time);
    res.json({ bookedSlots });
  } catch (err) {
    console.error('Error fetching booked slots:', err);
    res.status(500).json({ error: 'Failed to fetch booked slots' });
  }
};

// 📌 7. Get booking stats for all venues
const getVenueStats = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT v.name AS venue_name, COUNT(b.id) AS total_bookings
      FROM bookings b
      JOIN venues v ON b.venue_id = v.id
      GROUP BY b.venue_id
    `);

    const stats = rows.map(row => ({
      venue: row.venue_name,
      bookings: row.total_bookings
    }));

    res.json(stats);
  } catch (err) {
    console.error('Error fetching venue stats:', err);
    res.status(500).json({ error: 'Failed to fetch venue stats' });
  }
};

module.exports = {
  makeBooking,
  getBookings,
  cancelBooking,
  rescheduleBooking,
  getAvailability,
  getAvailabilityByVenue,
  getVenueStats
};
