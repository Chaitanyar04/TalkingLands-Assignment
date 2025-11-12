import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polygon } from 'react-leaflet';
import data from '../data/spatialData.json';
// import L from 'leaflet';
import InfoCard from './InfoCard';

const MapComponent = () => {
  const [selectedFeature, setSelectedFeature] = useState(null);

  return (
    <div style={{ display: 'flex' }}>
      <MapContainer center={[38.8951, -77.0364]} zoom={5} style={{ height: '90vh', width: '75%' }}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {data.points.map(point => (
          <Marker
            key={point.id}
            position={[point.lat, point.lng]}
            eventHandlers={{
              click: () => setSelectedFeature(point)
            }}
          >
            <Popup>{point.name}</Popup>
          </Marker>
        ))}

        {data.polygons.map(poly => (
          <Polygon
            key={poly.id}
            positions={poly.coordinates}
            color="orange"
            eventHandlers={{
              click: () => setSelectedFeature(poly)
            }}
          />
        ))}
      </MapContainer>

      <InfoCard feature={selectedFeature} />
    </div>
  );
};

export default MapComponent;
