import React from 'react';

const InfoCard = ({ feature }) => {
  if (!feature) {
    return <div style={{ width: '25%', padding: '20px' }}>Click a marker or polygon to see details</div>;
  }

  return (
    <div style={{ width: '25%', padding: '20px', background: '#fafafa' }}>
      <h3>{feature.name}</h3>
      {feature.lat && feature.lng && (
        <p>Latitude: {feature.lat}<br />Longitude: {feature.lng}</p>
      )}
      {feature.coordinates && (
        <p>Polygon Points: {feature.coordinates[0].length}</p>
      )}
    </div>
  );
};

export default InfoCard;
