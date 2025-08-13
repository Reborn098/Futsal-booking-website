import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './BookingForm.css';

const BookingForm = ({ selectedDate }) => {
  const [venueId, setVenueId] = useState('');
  const [slotTime, setSlotTime] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [paymentStatus, setPaymentStatus] = useState('Paid');
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState('');
  const [bookedSlots, setBookedSlots] = useState([]);

  const venues = [
    { id: 1, name: 'Futsal Arena' },
    { id: 2, name: 'Goal Center' },
    { id: 3, name: 'Kickoff Zone' },
    { id: 4, name: 'City Turf' },
    { id: 5, name: 'Valley Sports' },
    { id: 6, name: 'Metro Futsal' },
    { id: 7, name: 'Himalaya Ground' },
    { id: 8, name: 'Everest Sports Complex' }
  ];

  const allSlots = [
    "06:00:00",
    "07:00:00",
    "08:00:00",
    "17:00:00",
    "18:00:00"
  ];

  const slotLabels = {
    "06:00:00": "6:00 AM - 7:00 AM",
    "07:00:00": "7:00 AM - 8:00 AM",
    "08:00:00": "8:00 AM - 9:00 AM",
    "17:00:00": "5:00 PM - 6:00 PM",
    "18:00:00": "6:00 PM - 7:00 PM"
  };

  // ✅ Correct date formatting for local timezone (Nepal, etc.)
  const formatDateLocal = (date) => {
    const offset = date.getTimezoneOffset(); // in minutes
    const localDate = new Date(date.getTime() - offset * 60000);
    return localDate.toISOString().split("T")[0]; // "YYYY-MM-DD"
  };

  const formattedDate = formatDateLocal(new Date(selectedDate));

  useEffect(() => {
    if (venueId && selectedDate) {
      axios.get(`http://localhost:5000/api/bookings/booked-slots?venueId=${venueId}&date=${formattedDate}`)
        .then((res) => {
          const slots = res.data.bookedSlots || [];
          setBookedSlots(slots);
        })
        .catch((err) => console.error("Error fetching booked slots:", err));
    } else {
      setBookedSlots([]);
    }
  }, [venueId, selectedDate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:5000/api/bookings', {
        venueId: Number(venueId),
        date: formattedDate,
        slotTime,
        paymentMethod,
        paymentStatus
      });

      if (res.data.success) {
        setMessage('✅ Booking Successful!');
        setMessageType('success');
        setVenueId('');
        setSlotTime('');
        setPaymentMethod('Cash');
        setPaymentStatus('Paid');
        setBookedSlots([]);
      } else {
        setMessage('❌ Booking failed.');
        setMessageType('error');
      }
    } catch (err) {
      console.error('Booking error:', err);
      setMessage('❌ Booking failed. Server error or slot may already be booked.');
      setMessageType('error');
    }

    setTimeout(() => setMessage(null), 4000);
  };

  const availableSlots = allSlots.filter(slot => !bookedSlots.includes(slot));

  return (
    <div className="booking-form">
      <h2>Make a Booking</h2>
      <form onSubmit={handleSubmit}>
        <label>Venue:</label>
        <select value={venueId} onChange={(e) => setVenueId(Number(e.target.value))} required>
          <option value="">-- Select Venue --</option>
          {venues.map((venue) => (
            <option key={venue.id} value={venue.id}>{venue.name}</option>
          ))}
        </select>

        <label>Selected Date:</label>
        <input type="text" value={formattedDate} readOnly />

        <label>Time Slot:</label>
        <select value={slotTime} onChange={(e) => setSlotTime(e.target.value)} required>
          <option value="">-- Select Time Slot --</option>
          {availableSlots.length === 0 ? (
            <option disabled>No available slots</option>
          ) : (
            availableSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slotLabels[slot]}
              </option>
            ))
          )}
        </select>

        <label>Payment Method:</label>
        <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} required>
          <option value="Cash">Cash</option>
          <option value="eSewa">eSewa</option>
          <option value="Khalti">Khalti</option>
          <option value="Fonepay">Fonepay</option>
        </select>

        <button type="submit">Book Now</button>
      </form>

      {message && (
        <div className={`booking-message ${messageType}`}>
          {message}
        </div>
      )}
    </div>
  );
};

export default BookingForm;
