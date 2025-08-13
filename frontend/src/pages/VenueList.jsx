import React, { useEffect, useState } from 'react';
import axios from 'axios';
import VenueCard from '../components/VenueCard';

const VenueList = () => {
  const [venues, setVenues] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/venues')
      .then(res => setVenues(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Browse Futsal Venues</h2>
      <div>
        {venues.map(v => <VenueCard key={v.id} venue={v} />)}
      </div>
    </div>
  );
};

export default VenueList;
