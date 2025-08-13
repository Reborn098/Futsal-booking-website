import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminPanel = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:5000/api/bookings', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setBookings(res.data))
    .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Admin Panel - Bookings</h2>
      <ul>
        {bookings.map(b => (
          <li key={b.id}>
            User #{b.user_id} booked court #{b.court_id} on {b.date} at {b.time}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminPanel;
