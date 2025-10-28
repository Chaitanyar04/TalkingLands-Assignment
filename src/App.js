import React from 'react';
import MapComponent from './components/MapContainer';

const App = () => {
  return (
    <div>
      <h2 style={{ textAlign: 'center', margin: '10px' }}>TalkingLands Spatial Map</h2>
      <MapComponent />
    </div>
  );
};

export default App;
