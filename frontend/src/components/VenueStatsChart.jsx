import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import axios from 'axios';

const VenueStatsChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/bookings/venue-stats')
      .then((res) => setData(res.data))
      .catch((err) => console.error('Error fetching venue stats:', err));
  }, []);

  return (
    <div style={{ marginTop: '2rem', background: '#f9f9f9', padding: '20px', borderRadius: '12px' }}>
      <h2 style={{ textAlign: 'center' }}>Venue Booking Comparison</h2>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Legend />
          <Bar dataKey="bookings" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default VenueStatsChart;
