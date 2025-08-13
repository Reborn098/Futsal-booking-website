const express = require("express");
const router = express.Router();
const {
  getBookings,
  makeBooking,
  cancelBooking,
  rescheduleBooking,
  getAvailability,
  getAvailabilityByVenue,
  getVenueStats,
} = require("../controllers/bookingController");

// Routes
router.get("/", getBookings);
router.post("/", makeBooking);
router.delete("/:id", cancelBooking);
router.put("/:id", rescheduleBooking);
router.get("/availability", getAvailability);
router.get("/availability-by-venue", getAvailabilityByVenue);
router.get("/venue-stats", getVenueStats);

module.exports = router;
