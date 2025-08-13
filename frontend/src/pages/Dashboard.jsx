// frontend/src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import Calendar from "react-calendar";
import axios from "axios";
import "react-calendar/dist/Calendar.css";
import "./Dashboard.css";
import Header from "../components/Header";
import BookingForm from "../components/BookingForm";
import VenueStatsChart from '../components/VenueStatsChart';


function Dashboard() {
  const [venues, setVenues] = useState([]);
  const [avail, setAvail] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [rescheduleId, setRescheduleId] = useState(null);
  const [venueAvailability, setVenueAvailability] = useState([]);

  // Load all necessary data once
  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [venuesRes, availabilityRes, bookingsRes] = await Promise.all([
          axios.get("http://localhost:5000/api/venues"),
          axios.get("http://localhost:5000/api/bookings/availability"),
          axios.get("http://localhost:5000/api/bookings")
        ]);
        setVenues(venuesRes.data);
        setAvail(availabilityRes.data);
        setBookings(bookingsRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
        alert("Failed to load data");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  // Load venue availability for selected date
  useEffect(() => {
    const date = selectedDate.toISOString().split("T")[0];
    axios
      .get(`http://localhost:5000/api/bookings/availability-by-venue?date=${date}`)
      .then((res) => setVenueAvailability(res.data))
      .catch((err) => console.error("Error fetching venue availability:", err));
  }, [selectedDate]);

  // Status for calendar coloring
  const statusByDate = (dateObj) => {
    const dt = dateObj.toISOString().split("T")[0];
    const totalForDay = avail
      .filter((a) => a.date === dt)
      .reduce((acc, cur) => acc + cur.booked_count, 0);
    const maxTotal = venues.reduce((sum, v) => sum + v.courts, 0);
    return totalForDay === 0
      ? "green"
      : totalForDay < maxTotal
      ? "lightred"
      : "darkred";
  };

  const tooltipForDate = (dateObj) => {
    const dt = dateObj.toISOString().split("T")[0];
    const booked = avail
      .filter((a) => a.date === dt)
      .reduce((acc, cur) => acc + cur.booked_count, 0);
    const max = venues.reduce((sum, v) => sum + v.courts, 0);
    return `Booked: ${booked} / ${max}`;
  };

  const tileClassName = ({ date, view }) => {
    if (view !== "month") return null;
    const cls = statusByDate(date);
    if (cls === "darkred") return "tile-full fully-booked-date";
    if (cls === "lightred") return "tile-partial partial-booked-date";
    return "tile-available available-date";
  };

  const tileDisabled = ({ date }) => statusByDate(date) === "darkred";

  const handleBookingSuccess = async () => {
    const res = await axios.get("http://localhost:5000/api/bookings");
    setBookings(res.data);

    const selected = selectedDate.toISOString().split("T")[0];
    const availRes = await axios.get(
      `http://localhost:5000/api/bookings/availability-by-venue?date=${selected}`
    );
    setVenueAvailability(availRes.data);
  };

  const handleCancel = async (id) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      await axios.delete(`http://localhost:5000/api/bookings/${id}`);
      alert("Booking canceled");
      handleBookingSuccess();
    }
  };

  const handleReschedule = async (e) => {
    e.preventDefault();
    const { date, slotTime } = Object.fromEntries(new FormData(e.target));
    await axios.put(`http://localhost:5000/api/bookings/${rescheduleId}`, {
      date,
      slotTime,
    });
    alert("Booking rescheduled!");
    setRescheduleId(null);
    handleBookingSuccess();
  };

  if (loading) return <div>Loading...</div>;

  return (
    <>
      <Header />
      <div className="dashboard-container">
        {/* Intro Section */}
        <div className="introduction-section">
          <h1>Welcome to the Futsal Booking and Management System</h1>
          <p>
            Our platform provides a seamless way to browse, book, and manage futsal court reservations in real-time.
            Whether you're a casual player or a venue manager, our system is designed to streamline your scheduling experience.
          </p>

          <div className="feature-grid">
            <div className="feature-card">
              <h3>🧑‍💻 User Management</h3>
              <p>Register or log in to access booking features and track your activity history.</p>
            </div>
            <div className="feature-card">
              <h3>📍 Venue Browsing</h3>
              <p>View all available futsal venues with detailed availability and court counts.</p>
            </div>
            <div className="feature-card">
              <h3>⚽ Real-Time Booking</h3>
              <p>Book your preferred time slots instantly and avoid scheduling conflicts.</p>
            </div>
            <div className="feature-card">
              <h3>🗓️ Calendar Integration</h3>
              <p>See court availability at a glance with our interactive calendar and availability indicators.</p>
            </div>
            <div className="feature-card">
              <h3>🔁 Rescheduling</h3>
              <p>Change your booking date or time if plans change — hassle-free rescheduling included.</p>
            </div>
            <div className="feature-card">
              <h3>📱 Responsive Design</h3>
              <p>Optimized for mobile, tablet, and desktop for easy booking on the go.</p>
            </div>
          </div>
        </div>

        {/* Calendar */}
        <h2>📅 Booking Calendar</h2>
        <Calendar
          value={selectedDate}
          onChange={setSelectedDate}
          tileClassName={tileClassName}
          tileDisabled={tileDisabled}
          tileContent={({ date, view }) =>
            view === "month" ? <abbr title={tooltipForDate(date)}> </abbr> : null
          }
        />

        {/* Booking Form */}
        <h3>📝 Make Booking</h3>
        <BookingForm
          selectedDate={selectedDate}
          venues={venues}
          onBookingSuccess={handleBookingSuccess}
        />

        <VenueStatsChart />

        {/* Booking History */}
        <h3>📁 Your Bookings</h3>
        <table className="calendar-table">
          <thead>
            <tr>
              <th>Venue</th>
              <th>Date</th>
              <th>Slot</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td>{venues.find((v) => v.id === b.venue_id)?.name || "Unknown"}</td>
                <td>{b.date}</td>
                <td>{b.slot_time}</td>
                <td>{b.status || "confirmed"}</td>
                <td>
                  <button onClick={() => handleCancel(b.id)}>Cancel</button>
                  <button onClick={() => setRescheduleId(b.id)}>Reschedule</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Reschedule Form */}
        {rescheduleId && (
          <form onSubmit={handleReschedule}>
            <h4>Reschedule Booking</h4>
            <input type="date" name="date" required />
            <select name="slotTime" required>
              <option value="">Select New Slot</option>
              <option value="08:00">08:00</option>
              <option value="09:00">09:00</option>
              <option value="10:00">10:00</option>
              {/* Add more slots as needed */}
            </select>
            <button type="submit">Reschedule</button>
          </form>
        )}
      </div>
    </>
  );
}

export default Dashboard;
