import React from 'react';

const VenueCard = ({ venue }) => (
  <div style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem' }}>
    <h3>{venue.name}</h3>
    <p>Location: {venue.location}</p>
    <p>Courts: {venue.courts}</p>
  </div>
);

export default VenueCard;
