// AirQuality component: displays AQI and pollutants
import React from 'react';

const AQI_LEVELS = [
  'Good',
  'Fair',
  'Moderate',
  'Poor',
  'Very Poor',
];

const AirQuality = ({ aqiData }) => {
  if (!aqiData || !aqiData.list || aqiData.list.length === 0) return null;
  const aqi = aqiData.list[0].main.aqi;
  const components = aqiData.list[0].components;
  return (
    <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 my-4 rounded">
      <h3 className="font-bold mb-2">Air Quality Index</h3>
      <div className="text-lg font-semibold mb-1">{AQI_LEVELS[aqi - 1]} (AQI: {aqi})</div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        {Object.entries(components).map(([key, value]) => (
          <div key={key} className="flex justify-between">
            <span className="font-medium">{key.toUpperCase()}</span>
            <span>{value} μg/m³</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AirQuality;
