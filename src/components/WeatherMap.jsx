// WeatherMap component: displays a map with weather overlay using OpenWeatherMap tile layer

import React from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const WeatherMap = ({ lat, lon, zoom = 8 }) => {
  if (!lat || !lon) return null;
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
  // OpenWeatherMap clouds layer
  const owmLayer = `https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=${apiKey}`;

  return (
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
      <div className="mb-2 font-semibold">Weather Map (Clouds Layer)</div>
      <MapContainer
        center={[lat, lon]}
        zoom={zoom}
        scrollWheelZoom={false}
        style={{ height: 300, width: '100%' }}
        className="z-10"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <TileLayer
          attribution="&copy; OpenWeatherMap"
          url={owmLayer}
        />
      </MapContainer>
    </div>
  );
};

export default WeatherMap;
